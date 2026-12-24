import { useState } from "react";
import { Sparkles, Send } from "lucide-react";
import "./tutor.css";
type Message = { role: "assistant" | "user"; content: string };
export default function Tutor({ context }: { context: string }) {
  const [history, update] = useState<Message[]>([]);
  const [question, edit] = useState("");
  const [busy, wait] = useState(false);
  const [error, warn] = useState("");
  async function ask() {
    const text = question.trim();
    if (!text || busy) return;
    wait(true);
    warn("");
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "academy",
          messages: [
            ...history.slice(-4),
            {
              role: "user",
              content:
                "Lesson material:\n" +
                context.slice(0, 2400) +
                "\n\nQuestion: " +
                text,
            },
          ],
        }),
        signal: AbortSignal.timeout(30000),
      });
      if (response.status === 429) {
        warn("Please wait a moment before asking again.");
        return;
      }
      if (response.status === 503) {
        warn(
          "The tutor is not configured yet. You can still complete this lesson.",
        );
        return;
      }
      if (!response.ok) throw Error();
      const result = await response.json();
      if (
        !result.content ||
        !["openai/gpt-oss-20b", "gpt-6-luna"].includes(result.modelUsed)
      )
        throw Error();
      update([
        ...history,
        { role: "user", content: text },
        { role: "assistant", content: result.content },
      ]);
      edit("");
    } catch {
      warn("Vox could not connect to the tutor service. Please try again.");
    } finally {
      wait(false);
    }
  }
  return (
    <details className="vox-tutor">
      <summary>
        <Sparkles size={18} /> Ask Vox about this lesson
      </summary>
      <small>
        Your question and lesson context go to the configured AI provider (Groq
        or OpenAI) when you ask.
      </small>
      <div aria-live="polite">
        {history.map((m, i) => (
          <div key={i}>
            <strong>{m.role === "user" ? "You" : "Vox"}</strong> {m.content}
          </div>
        ))}
        {busy && "Thinking…"}
        {error}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask();
        }}
      >
        <input
          placeholder="Can you give me an example?"
          aria-label="Question for Vox"
          maxLength={900}
          disabled={busy}
          value={question}
          onChange={(e) => edit(e.target.value)}
        />
        <button disabled={busy || !question.trim()} aria-label="Ask Vox">
          <Send size={18} />
        </button>
      </form>
    </details>
  );
}
