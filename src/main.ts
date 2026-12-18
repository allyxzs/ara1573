// main.ts — CLI of ARA 1573 Quilombola Rights Notebook.
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { analyze, chartSvg, demoItems, AraError } from "./core.ts";
import type { Summary } from "./core.ts";
import { serve, PORT } from "./servidor.ts";

export const VERSION = "1.0.0";
const TITLES: Record<string, string> = {
  en: "ARA 1573 — Quilombola Rights Notebook (demo, 2026-12-18)",
  pt: "ARA 1573 — Caderno de Direitos Quilombolas (demo, 2026-12-18)",
  es: "ARA 1573 — Cuaderno de Derechos Quilombolas (demo, 2026-12-18)",
};

function show(s: Summary, lang: string): void {
  console.log(TITLES[lang] ?? TITLES.en);
  for (const it of s.items)
    console.log("- " + it.name + " · " + it.kind + " · level " + it.level + "/5 · " + it.status + " · evidence " + it.evidence);
  console.log(s.count + " records · readiness " + s.readiness_pct + "% · urgent open " + s.urgent_count + " · avg level " + s.avg_level);
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  const li = rest.indexOf("--lang");
  const lang = li >= 0 ? rest[li + 1] : "en";
  try {
    if (cmd === "--version" || cmd === "version") console.log("ara1573 " + VERSION);
    else if (cmd === undefined || cmd === "demo") show(analyze({ items: demoItems() }), lang);
    else if (cmd === "notebook") {
      const file = rest.find((x) => !x.startsWith("--") && x !== lang);
      if (!file) throw new AraError("usage: ara1573 notebook exemplo/records.json");
      show(analyze(JSON.parse(readFileSync(file, "utf-8"))), lang);
    } else if (cmd === "grafico") {
      const file = rest.find((x) => !x.startsWith("--"));
      if (file) { writeFileSync(file, chartSvg(demoItems())); console.log("wrote " + file); }
      else process.stdout.write(chartSvg(demoItems()));
    } else if (cmd === "serve") serve(PORT);
    else { console.error("commands: demo | notebook <file.json> | grafico [out.svg] | serve | --version [--lang en|pt|es]"); return 2; }
    return 0;
  } catch (e) {
    console.error("error: " + (e instanceof Error ? e.message : String(e)));
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
