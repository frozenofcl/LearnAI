import { readFile, writeFile, mkdir, copyFile, access } from "node:fs/promises";
import { resolve } from "node:path";
const root = resolve(process.argv[2] || "../aiverse");
await access(resolve(root, "src/components/Learn.tsx"));
await mkdir(resolve(root, "src/academy"), { recursive: true });
await mkdir(resolve(root, "academy"), { recursive: true });
for (const file of [
  "main.tsx",
  "Tokenizer.tsx",
  "Map.tsx",
  "Roadmaps.tsx",
  "curriculum.ts",
  "Tutor.tsx",
  "tutor.css",
  "style.css",
  "data.ts",
]) {
  const body = await readFile("src/" + file, "utf8");
  await writeFile(
    resolve(root, "src/academy", file),
    body
      .replaceAll("/logo.jpg", "/academy-logo.jpg")
      .replaceAll("http://localhost:5173/learn", "/learn"),
  );
}
await copyFile("public/logo.jpg", resolve(root, "public/academy-logo.jpg"));
const html = await readFile("index.html", "utf8");
await writeFile(
  resolve(root, "academy/index.html"),
  html
    .replace("/src/main.tsx", "/src/academy/main.tsx")
    .replace("/logo.jpg", "/academy-logo.jpg"),
);
