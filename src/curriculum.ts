import { topics } from "./data";

export const phases = [
  {
    title: "AI fundamentals",
    description:
      "Follow a decision from input to output and see what changes when a machine learns from examples.",
    ids: [0, 8, 1],
  },
  {
    title: "Data and training",
    description:
      "Prepare a dataset, step through a neural network and train a model by changing its weights.",
    ids: [13, 2, 10, 14],
  },
  {
    title: "Vision and language",
    description:
      "Find objects in an image, measure sentiment and turn words into numbers.",
    ids: [6, 7, 9],
  },
  {
    title: "Generative AI and LLMs",
    description:
      "Trace attention, sample the next word and discover how a chatbot learns to follow instructions.",
    ids: [3, 4, 11, 12, 15],
  },
  {
    title: "Building AI applications",
    description:
      "Ground a chatbot in your notes, give an agent tools and test a system before launch.",
    ids: [16, 5, 17],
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
  id < 8 ? topics[id][1] : labs[id - 8];
export const lessonLink = (id: number) =>
  id < 8
    ? "#lesson/" + id + "/map"
    : "http://localhost:5173/learn?lesson=" + (id - 8);
export const phaseOf = (id: number) =>
  phases.findIndex((p) => p.ids.includes(id));
export const number = (n: number) => String(n + 1).padStart(2, "0");
export function progress(done: number[]) {
  try {
    const labs = JSON.parse(localStorage.getItem("aiverse.learn.v1") || "[]");
    return sequence.filter((id) =>
      id < 8 ? done.includes(id) : Array.isArray(labs) && labs.includes(id - 8),
    );
  } catch {
    return done;
  }
}
export const library = [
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
