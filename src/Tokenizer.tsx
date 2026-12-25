import { useEffect, useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { encode, decode } from "gpt-tokenizer/encoding/cl100k_base";
import ranks from "gpt-tokenizer/bpeRanks/cl100k_base";

const initial = { encode, decode, ranks };
type Codec = typeof initial;
async function loadCodec(
  api: Promise<Pick<Codec, "encode" | "decode">>,
  vocabulary: Promise<{ default: Codec["ranks"] }>,
): Promise<Codec> {
  const [{ encode, decode }, { default: ranks }] = await Promise.all([
    api,
    vocabulary,
  ]);
  return { encode, decode, ranks };
}

export const models = [
  { name: "GPT-4", encoding: "cl100k_base", load: async () => initial },
  {
    name: "GPT-4o",
    encoding: "o200k_base",
    load: () =>
      loadCodec(
        import("gpt-tokenizer/encoding/o200k_base"),
        import("gpt-tokenizer/bpeRanks/o200k_base"),
      ),
  },
  {
    name: "text-davinci-003",
    encoding: "p50k_base",
    load: () =>
      loadCodec(
        import("gpt-tokenizer/encoding/p50k_base"),
        import("gpt-tokenizer/bpeRanks/p50k_base"),
      ),
  },
  {
    name: "GPT-2",
    encoding: "r50k_base",
    load: () =>
      loadCodec(
        import("gpt-tokenizer/encoding/gpt2"),
        import("gpt-tokenizer/bpeRanks/r50k_base"),
      ),
  },
];

const examples = {
  English: "Learning AI is easier with examples.",
  Code: "def double(x):\n    return x * 2",
  Languages: "Hello, world! こんにちは世界 🌍",
  Spaces: "tea tea  tea\ntea",
};

function display(id: number, ranks: Codec["ranks"]) {
  const piece = ranks[id];
  return typeof piece === "string"
    ? piece.replaceAll(" ", "·").replaceAll("\n", "↵").replaceAll("\t", "⇥")
    : piece.map((b) => "0x" + b.toString(16).padStart(2, "0")).join(" ");
}

export default function Tokenizer() {
  const [input, setInput] = useState(examples.English);
  const [budget, setBudget] = useState(256);
  const [model, setModel] = useState(models[0]);
  const [codec, setCodec] = useState<Codec | null>(initial);
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    if (model === models[0]) return;
    let active = true;
    model.load().then(
      (value) => {
        if (active) setCodec(value);
      },
      () => {
        if (active) setFailed(true);
      },
    );
    return () => {
      active = false;
    };
  }, [model, retry]);
  const ids = useMemo(
    () => codec?.encode(input, { disallowedSpecial: new Set() }) ?? [],
    [input, codec],
  );
  const remaining = budget - ids.length;
  return (
    <article className="tokenLab">
      <div className="eyebrow">AI playground · {model.encoding}</div>
      <h2>Tokenizer lab</h2>
      <p>
        Switch models to compare token counts and IDs for the same text. Try the
        Languages example to see how the splits change.
      </p>
      <label className="modelPicker">
        Model
        <select
          value={model.encoding}
          onChange={(e) => {
            const next = models[e.target.selectedIndex];
            setModel(next);
            setFailed(false);
            setCodec(next === models[0] ? initial : null);
          }}
        >
          {models.map((m) => (
            <option value={m.encoding} key={m.encoding}>
              {m.name} · {m.encoding}
            </option>
          ))}
        </select>
      </label>
      <div className="samples">
        {Object.entries(examples).map(([name, value]) => (
          <button
            key={name}
            aria-pressed={input === value}
            onClick={() => setInput(value)}
          >
            {name}
          </button>
        ))}
        <button onClick={() => setInput("")}>Clear</button>
      </div>
      <textarea
        aria-label="Text to tokenize"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        maxLength={4096}
        placeholder="Type or paste text here…"
      />
      <small>
        Processed in this browser · {input.length.toLocaleString()} / 4,096
        UTF-16 units
      </small>
      {failed ? (
        <p role="alert">
          Couldn’t load {model.name}.{" "}
          <button
            onClick={() => {
              setFailed(false);
              setRetry((n) => n + 1);
            }}
          >
            Retry
          </button>
        </p>
      ) : !codec ? (
        <p role="status">Loading {model.name} tokenizer…</p>
      ) : (
        <div className="panel">
          <div className="row">
            <h3 aria-live="polite">
              {ids.length.toLocaleString()}{" "}
              {ids.length === 1 ? "token" : "tokens"}
            </h3>
            <select
              aria-label="Practice budget in tokens"
              value={budget}
              onChange={(e) => setBudget(+e.target.value)}
            >
              {[256, 1024, 4096, 8192].map((n) => (
                <option key={n} value={n}>
                  {n.toLocaleString()} budget
                </option>
              ))}
            </select>
          </div>
          <progress aria-label="Context used" max={budget} value={ids.length} />
          <small>
            {remaining < 0
              ? -remaining + " tokens over budget"
              : remaining.toLocaleString() +
                " tokens left for instructions and a reply"}
          </small>
          <div className="pieces">
            {ids.length
              ? ids.map((id, i) => (
                  <span className={"tone" + (i % 4)} key={i}>
                    <b>{display(id, codec.ranks)}</b>
                    <small>{id}</small>
                  </span>
                ))
              : "Enter text to see token IDs."}
          </div>
          <small>
            Each tile shows a piece and its ID. A dot (·) marks a space, ↵ a
            line break and ⇥ a tab. Hex bytes such as 0xf0 can form part of a
            character.
          </small>
          {ids.length > 0 && (
            <details className="fold">
              <summary>Decode the IDs</summary>
              <pre>{codec.decode(ids)}</pre>
            </details>
          )}
        </div>
      )}
      <p>
        Counts cover only the text above. The context budget is for practice.
        Chat formatting and model limits vary.
      </p>
      <a href="#lesson/18/map">
        How tokenization works <ArrowRight size={16} />
      </a>
    </article>
  );
}
