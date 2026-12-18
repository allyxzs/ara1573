import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { analyze, chartSvg, demoItems } from "../src/core.ts";
import { PAGE } from "../src/pagina.ts";
import { createAppServer } from "../src/servidor.ts";

test("demo summary", () => {
  const s = analyze({ items: demoItems() });
  assert.equal(s.count, 6);
  assert.equal(s.readiness_pct, 42);
  assert.equal(s.urgent_count, 3);
  assert.equal(s.avg_level, 4.0);
  assert.ok(s.next_steps.length > 0);
});

test("items sorted by level desc", () => {
  const s = analyze({ items: demoItems() });
  const levels = s.items.map((i) => i.level);
  assert.deepEqual(levels, [...levels].sort((x, y) => y - x));
});

test("errors", () => {
  assert.throws(() => analyze({ items: [] }));
  assert.throws(() => analyze({ items: [{ ...demoItems()[0], kind: "unknown_kind" }] }));
  assert.throws(() => analyze({ items: [{ ...demoItems()[0], level: 9 }] }));
  assert.throws(() => analyze({ items: [{ ...demoItems()[0], status: "nope" }] }));
});

test("chart deterministic", () => {
  assert.equal(chartSvg(demoItems()), chartSvg(demoItems()));
  assert.match(chartSvg(demoItems()), /ARA 1573/);
});

test("trilingual page", () => {
  for (const needle of ['"en":', '"pt":', '"es":', "localStorage", "ara1573-lang", 'data-lang="en"', 'data-lang="pt"', 'data-lang="es"'])
    assert.ok(PAGE.includes(needle), needle);
  for (const key of ["title", "subtitle", "hero", "indicators", "nextsteps", "run", "limits"]) {
    const count = PAGE.split('"' + key + '":').length - 1;
    assert.equal(count, 3, key);
  }
});

test("readmes link each other and demo.gif", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const txt = readFileSync(new URL("../" + f, import.meta.url), "utf-8");
    for (const link of ["README.pt-BR.md", "README.es.md", "assets/demo.gif"]) assert.ok(txt.includes(link), f + " " + link);
  }
});

test("example file", () => {
  const data = JSON.parse(readFileSync(new URL("../exemplo/records.json", import.meta.url), "utf-8"));
  assert.equal(analyze(data).count, 6);
});

test("health endpoint", async () => {
  const server = createAppServer();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  try {
    const addr = server.address() as { port: number };
    const r = await fetch("http://127.0.0.1:" + addr.port + "/api/health");
    const body = (await r.json()) as { ok: boolean; porta: number };
    assert.equal(body.ok, true);
    assert.equal(body.porta, 15730);
  } finally {
    server.close();
  }
});
