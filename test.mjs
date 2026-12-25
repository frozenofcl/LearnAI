import assert from "node:assert/strict";
import { createServer } from "vite";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
const server = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});
try {
  const { topics, paths } = await server.ssrLoadModule("/src/data.ts");
  const { sequence, lessonLink, lessonTitle, progress } =
    await server.ssrLoadModule("/src/curriculum.ts");
  const { Curriculum, Reading } = await server.ssrLoadModule("/src/Map.tsx");
  const { default: Tokenizer, models } =
    await server.ssrLoadModule("/src/Tokenizer.tsx");
  const render = (component, props) =>
    renderToStaticMarkup(createElement(component, props));
  const { Roadmaps, careers, CareerProgress } =
    await server.ssrLoadModule("/src/Roadmaps.tsx");
  const props = { completed: [], lessons: [], update: () => {} };
  const index = render(Roadmaps, props);
  assert.equal(new Set(careers.map((c) => c.id)).size, 8);
  for (const c of careers) {
    const url = "#roadmaps/" + c.id;
    assert.ok(index.includes(url));
    const completed = [c.id + "/0"];
    const detail = render(Roadmaps, { ...props, slug: c.id, completed });
    assert.ok(detail.includes("1 of 4 milestones complete"));
    assert.ok(render(CareerProgress, { completed }).includes(url));
    for (const [, , id] of c.stages) {
      assert.ok(topics[id]);
      assert.ok(detail.includes(lessonLink(id)));
    }
  }
  assert.equal(sequence.length, new Set(sequence).size);
  const map = render(Curriculum, { done: [] });
  const prep = render(Reading, { page: "interview-prep" });
  for (const id of sequence) {
    assert.ok(lessonTitle(id));
    assert.ok(map.includes(lessonLink(id)));
    if (id >= 8 && id <= 17)
      assert.equal(
        lessonLink(id),
        "http://localhost:5173/learn?lesson=" + (id - 8),
      );
    else {
      assert.equal(lessonLink(id), "#lesson/" + id + "/map");
      assert.ok(prep.includes(lessonLink(id)));
      assert.ok(topics[id][5 + topics[id][7]]);
    }
  }
  for (const id of paths.flatMap((p) => p.ids)) assert.ok(topics[id]);
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: { getItem: () => "[0,9]" },
  });
  assert.deepEqual(progress([0, 18, 33]), [0, 8, 18, 17, 33]);
  assert.match(render(Tokenizer), /Learning AI is easier/);
  const expected = {
    cl100k_base: 9,
    o200k_base: 6,
    p50k_base: 15,
    r50k_base: 17,
  };
  assert.equal(models.length, 4);
  for (const model of models) {
    assert.ok(render(Tokenizer).includes(model.name));
    const { encode, decode, ranks } = await model.load();
    assert.equal(
      encode("    こんにちは世界 🌍").length,
      expected[model.encoding],
    );
    for (const text of [
      "",
      "🤖",
      "你好 world!",
      "a  b\n\t",
      "<|endoftext|>",
      "const x = 42;",
    ]) {
      const ids = encode(text, { disallowedSpecial: new Set() });
      assert.equal(decode(ids), text);
      assert.equal(
        Buffer.concat(ids.map((id) => Buffer.from(ranks[id]))).toString(),
        text,
      );
    }
  }
  console.log(
    "Passed roadmaps, curriculum, paths, progress, rendering and tokenizer checks.",
  );
} finally {
  await server.close();
}
