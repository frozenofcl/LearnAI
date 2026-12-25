import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Search,
  Brain,
  Database,
  ScanEye,
  Sparkles,
  Bot,
} from "lucide-react";
import {
  phases,
  number,
  lessonTitle,
  lessonLink,
  sequence,
  phaseOf,
  library,
} from "./curriculum";
import { topics } from "./data";
const symbols = [Brain, Database, ScanEye, Sparkles, Bot];
export function Overview({ done }: { done: number[] }) {
  return (
    <section>
      <div className="eyebrow">The curriculum</div>
      <div className="heading">
        <h2>AI, step by step</h2>
        <a href="#topics">
          All {sequence.length} lessons <ArrowRight size={17} />
        </a>
      </div>
      <div className="phaseList">
        {phases.map((p, i) => {
          const Icon = symbols[i],
            count = p.ids.filter((id) => done.includes(id)).length;
          return (
            <a
              key={i}
              href={"#phase/" + i}
              className={"phaseRow tone" + (i % 4)}
            >
              <span className="serial">{number(i)}</span>
              <span className="symbol">
                <Icon />
              </span>
              <div>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
              </div>
              <small>
                {count
                  ? count + " / " + p.ids.length + " complete"
                  : p.ids.length + " lessons"}
              </small>
              <ArrowUpRight />
            </a>
          );
        })}
      </div>
    </section>
  );
}
export function Curriculum({
  done,
  selected,
}: {
  done: number[];
  selected?: number;
}) {
  const [q, set] = useState("");
  const visible = phases
    .map((p, i) => ({
      ...p,
      i,
      ids: p.ids.filter((id) =>
        [
          p.title,
          lessonTitle(id),
          topics[id]?.[0],
          topics[id]?.[2],
          !topics[id] ? "interactive" : "",
        ]
          .join(" ")
          .toLowerCase()
          .includes(q.toLowerCase().trim()),
      ),
    }))
    .filter(
      (p) => p.ids.length && (selected === undefined || p.i === selected),
    );
  return (
    <section className="map">
      <div className="eyebrow">
        {done.length} of {sequence.length} completed
      </div>
      <h2>AI curriculum</h2>
      <div className="chips">
        <a aria-current={selected === undefined} href="#topics">
          All phases
        </a>
        {phases.map((p, i) => (
          <a aria-current={selected === i} href={"#phase/" + i} key={i}>
            {number(i)} · {p.title}
          </a>
        ))}
      </div>
      <div className="filters">
        <label>
          <Search size={18} />
          <input
            type="search"
            aria-label="Search lessons"
            value={q}
            onChange={(e) => set(e.target.value)}
            placeholder="Search by topic or lesson"
          />
        </label>
      </div>
      {visible.map((p) => (
        <div className="chapter" key={p.i}>
          <div>
            <span className="eyebrow">Phase {number(p.i)}</span>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
          </div>
          <div>
            {p.ids.map((id) => (
              <a className="unit" href={lessonLink(id)} key={id}>
                <span>
                  {done.includes(id) ? (
                    <CheckCircle2 size={18} />
                  ) : (
                    number(sequence.indexOf(id))
                  )}
                </span>
                {lessonTitle(id)}
                {!topics[id] && <small>Interactive</small>}
                <ArrowRight size={17} />
              </a>
            ))}
          </div>
        </div>
      ))}
      {!visible.length && (
        <p>No matching lessons. Try a different keyword or phase.</p>
      )}
      {selected !== undefined && phases[selected + 1] && (
        <a className="btn" href={"#phase/" + (selected + 1)}>
          Next phase <ArrowRight />
        </a>
      )}
    </section>
  );
}
export function Library() {
  return (
    <section>
      <div className="eyebrow">Library</div>
      <div className="heading">
        <h2>Tools and references</h2>
      </div>
      <div className="trio">
        {library.map(([title, text, to]) => (
          <a className="panel" href={"#" + to} key={to}>
            <ArrowUpRight />
            <h3>{title}</h3>
            <p>{text}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
const dives = [
  [
    "Why a spam filter can score 99% and still fail",
    "A mail service receives 990 ordinary emails and 10 spam messages. A filter calls every message legitimate. It gets 990 decisions right, yet every spam message reaches the inbox.",
    "Measure recall by dividing detected spam by total spam. Here that’s 0 out of 10. Also check precision, the fraction of messages flagged as spam that actually are spam. If a new filter catches 8 spam messages and flags 2 legitimate ones, both measures are 80%.",
    "Which error would cost your users more, a missed promotion or a lost job offer?",
    1,
  ],
  [
    "Why a chatbot cites the wrong document",
    "A support bot retrieves a policy from last year and accurately quotes an expired refund window. The generator followed its instructions. The search step supplied the wrong evidence.",
    "Record the retrieved passages before generating a reply. Filter by product and effective date, then check whether the current policy appears in the top results. If it does, compare the answer to that passage separately.",
    "Test the same question with two policy versions. Can the assistant identify the active version?",
    16,
  ],
  [
    "When a camera learns the background",
    "Every photo of a mug in a training set shows a wooden desk. Every bottle sits on a white shelf. The classifier can succeed by learning the surface alone.",
    "Photograph each object on both surfaces. Keep entire photo sessions out of training to avoid near duplicates in the test set. Compare accuracy by background to see whether the model still takes shortcuts.",
    "Try an empty scene. What should the application do if neither object is present?",
    6,
  ],
] as const;
const terms = [
  [
    "Attention",
    "A mechanism that weights information from other tokens when building a representation.",
    11,
  ],
  [
    "Embedding",
    "A list of numbers representing an item such as a word or image.",
    9,
  ],
  [
    "Inference",
    "Using a trained model to generate a prediction or response.",
    8,
  ],
  [
    "Loss",
    "A numerical measure of prediction error used to guide training.",
    14,
  ],
  [
    "Retrieval",
    "Finding relevant information to give a model before it answers.",
    16,
  ],
  [
    "Temperature",
    "A setting that changes how concentrated next-token probabilities are.",
    3,
  ],
  [
    "Test set",
    "Examples held back from training and tuning to assess a model.",
    1,
  ],
  ["Token", "A unit of text processed by a language model.", 18],
  ["Tokenizer", "A tool that maps text to a sequence of vocabulary IDs.", 18],
  [
    "Byte pair encoding (BPE)",
    "A method that learns to merge frequent neighboring pairs into longer tokens.",
    18,
  ],
  ["Context window", "The token capacity available to a model at once.", 4],
  [
    "Data leakage",
    "Information from outside the intended training inputs that gives a misleading advantage.",
    19,
  ],
  ["Clustering", "Grouping examples by a similarity measure.", 20],
  [
    "Gradient",
    "A vector of partial derivatives that describes how a function changes locally.",
    21,
  ],
  ["Learning rate", "A setting that scales the optimizer’s update step.", 21],
  [
    "Overfitting",
    "Learning details of training examples that hurt performance on new ones.",
    22,
  ],
  [
    "Cosine similarity",
    "The cosine of the angle between two nonzero vectors.",
    23,
  ],
  [
    "Transformer",
    "A neural network architecture that uses attention to share information across positions.",
    24,
  ],
  [
    "Diffusion",
    "A generative approach that learns to reverse a gradual noising process.",
    25,
  ],
  [
    "Multimodal model",
    "A model that works with multiple forms of data, such as text and images.",
    26,
  ],
  [
    "Prompt",
    "The instructions and context provided to a generative model.",
    27,
  ],
  [
    "Fine-tuning",
    "Additional training that adapts an existing model to a task.",
    28,
  ],
  [
    "Policy",
    "A rule or distribution for choosing actions from observations.",
    29,
  ],
  ["Precision", "The fraction of positive predictions that are correct.", 30],
  ["Recall", "The fraction of actual positives detected.", 30],
  [
    "Data drift",
    "A change in the distribution of incoming data over time.",
    32,
  ],
  [
    "Quantization",
    "Representing values with a smaller set of possible levels.",
    33,
  ],
] as const;
export function Reading({ page, id }: { page: string; id: number }) {
  const [query, setQuery] = useState("");
  if (page === "deep-dives")
    return (
      <section>
        <div className="eyebrow">Deep dives</div>
        <div className="heading">
          <h2>AI in practice</h2>
        </div>
        <div className="trio">
          {dives.map(([title, , , , lesson], i) => (
            <a className="panel" href={"#case/" + i} key={i}>
              <small>{phases[phaseOf(lesson)].title}</small>
              <h3>{title}</h3>Read case study <ArrowUpRight size={16} />
            </a>
          ))}
        </div>
      </section>
    );
  if (page === "case" && dives[id]) {
    const [title, a, b, q, lesson] = dives[id];
    return (
      <article>
        <a href="#deep-dives">← Deep dives</a>
        <h2>{title}</h2>
        <p>{a}</p>
        <p>{b}</p>
        <div className="panel">{q}</div>
        <a className="btn" href={lessonLink(lesson)}>
          Related lesson <ArrowRight />
        </a>
      </article>
    );
  }
  const glossary = page === "glossary";
  const rows = glossary
    ? [...terms].sort(([a], [b]) => a.localeCompare(b))
    : sequence
        .filter((i) => topics[i])
        .map(
          (i) =>
            [
              topics[i][4],
              topics[i][5 + topics[i][7]] + ". " + topics[i][3],
              i,
            ] as const,
        );
  const matches = rows.filter(([title, desc]) =>
    (title + " " + desc).toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <article>
      <div className="eyebrow">{glossary ? "Library" : "Practice"}</div>
      <h2>{glossary ? "AI glossary" : "Interview prep"}</h2>
      <p>
        {glossary
          ? "Select a term to see its definition and lesson."
          : "Answer out loud, then open each question to compare your reasoning."}
      </p>
      <div className="filters">
        <label>
          <Search size={18} />
          <input
            aria-label="Search entries"
            type="search"
            placeholder={glossary ? "Search the glossary" : "Search questions"}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>
      {!matches.length && <p>No matching entries.</p>}
      {matches.map(([title, desc, lesson]) => (
        <details className="fold" key={title}>
          <summary>{title}</summary>
          <p>{desc}</p>
          <a href={lessonLink(lesson)}>
            Review lesson <ArrowRight size={16} />
          </a>
        </details>
      ))}
    </article>
  );
}
export function FAQ() {
  return (
    <section>
      <div className="eyebrow">Getting started</div>
      <div className="heading">
        <h2>Common questions</h2>
      </div>
      {[
        [
          "Where should I start?",
          "Begin with AI fundamentals. The first three lessons introduce decisions, predictions and learning from examples. No programming experience is required.",
        ],
        [
          "Do I need an account?",
          "You can study without signing up. Progress is saved in this browser on this site. Clearing site data removes it.",
        ],
        [
          "How do I practice?",
          "Choose an interactive lesson to experiment with a model, answer a quiz or follow a project checklist. Ask Vox for a hint when you get stuck.",
        ],
      ].map(([q, a]) => (
        <details className="fold" key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </section>
  );
}
