import { topics } from "./data";

export const phases = [
  {
    title: "AI fundamentals",
    description:
      "Follow a decision from input to output and see what changes when a machine learns from examples.",
    ids: [0, 8, 1, 20, 29],
  },
  {
    title: "Data and training",
    description:
      "Prepare a dataset, step through a neural network and train a model by changing its weights.",
    ids: [13, 19, 2, 10, 14, 21, 22],
  },
  {
    title: "Vision and language",
    description:
      "Split text into tokens, search by meaning and connect images with language.",
    ids: [6, 7, 18, 9, 23, 26],
  },
  {
    title: "Generative AI and LLMs",
    description:
      "Trace attention, sample the next word and discover how a chatbot learns to follow instructions.",
    ids: [3, 25, 4, 11, 24, 12, 15, 28],
  },
  {
    title: "Building AI applications",
    description:
      "Design prompts, connect tools, evaluate errors and monitor a deployed model.",
    ids: [27, 16, 5, 17, 30, 31, 33, 32],
  },
];
const labs = [
  "How does a machine learn?",
  "How does text become numbers?",
  "What happens inside a layer?",
  "Which meaning of “bank” fits?",
  "How does ChatGPT write a sentence?",
  "What makes a useful dataset?",
  "Can you teach a model to double?",
  "How does a model learn to follow instructions?",
  "How can a chatbot use your notes?",
  "How do you know it works?",
];
export const sequence = phases.flatMap((p) => p.ids);
export const lessonTitle = (id: number) =>
  topics[id] ? topics[id][1] : labs[id - 8];
export const lessonLink = (id: number) =>
  topics[id]
    ? "#lesson/" + id + "/map"
    : "http://localhost:5173/learn?lesson=" + (id - 8);
export const phaseOf = (id: number) =>
  phases.findIndex((p) => p.ids.includes(id));
export const number = (n: number) => String(n + 1).padStart(2, "0");
export function progress(done: number[]) {
  try {
    const labs = JSON.parse(localStorage.getItem("aiverse.learn.v1") || "[]");
    return sequence.filter((id) =>
      topics[id]
        ? done.includes(id)
        : Array.isArray(labs) && labs.includes(id - 8),
    );
  } catch {
    return sequence.filter((id) => topics[id] && done.includes(id));
  }
}
export const library = [
  [
    "Career roadmaps",
    "Choose an AI role and build a portfolio project.",
    "roadmaps",
  ],
  [
    "Tokenizer lab",
    "Inspect text pieces, token IDs and context usage.",
    "tokenizer",
  ],
  [
    "Interactive playground",
    "Change the temperature of a language model.",
    "playground",
  ],
  ["AI glossary", "Look up the terms used in the curriculum.", "glossary"],
  [
    "Learning paths",
    "Follow a shorter sequence for a specific skill.",
    "learning-paths",
  ],
  [
    "Lesson catalog",
    "Filter short lessons by level and completion.",
    "courses",
  ],
  ["Resources", "Find tutorials, documentation and tools.", "resources"],
  ["Bookmarks", "Return to your saved lessons.", "dashboard"],
];
