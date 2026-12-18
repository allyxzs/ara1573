// core.ts — ARA 1573 Quilombola Rights Notebook: records, readiness, urgency, next steps.
export type Item = { name: string; kind: string; level: number; status: string; evidence: number };
export type Step = { name: string; action: string };
export type Summary = {
  agent: string; date: string; count: number; readiness_pct: number;
  urgent_count: number; urgent: string[]; evidence_gaps: string[];
  avg_level: number; by_kind: Record<string, number>; by_status: Record<string, number>;
  items: Item[]; next_steps: Step[];
};

export const KINDS = new Set(["title", "recognition", "culture", "infrastructure", "memory"]);
export const BUCKETS: Record<string, string> = { recognized: "done", in_process: "progress", pending: "open" };

export class AraError extends Error {}

function action(it: Item): string {
  const bucket = BUCKETS[it.status];
  if (bucket === "done") return "keep_record";
  if (it.level >= 4 && it.evidence === 0) return "collect_evidence";
  if (it.level >= 4) return "escalate";
  if (it.evidence === 0) return "collect_evidence";
  return bucket === "progress" ? "follow_up" : "start";
}

export function analyze(input: unknown): Summary {
  const items = (input as { items?: Item[] })?.items;
  if (!Array.isArray(items) || items.length === 0) throw new AraError("no items");
  for (const it of items) {
    if (!it.name) throw new AraError("item without name");
    if (!KINDS.has(it.kind)) throw new AraError("unknown kind: " + it.kind);
    if (!(it.status in BUCKETS)) throw new AraError("unknown status: " + it.status);
    if (!Number.isInteger(it.level) || it.level < 1 || it.level > 5) throw new AraError("level must be 1-5");
    if (!Number.isInteger(it.evidence) || it.evidence < 0) throw new AraError("negative evidence");
  }
  const ordered = [...items].sort((x, y) => y.level - x.level || x.name.localeCompare(y.name));
  const done = items.filter((i) => BUCKETS[i.status] === "done").length;
  const prog = items.filter((i) => BUCKETS[i.status] === "progress").length;
  const urgent = ordered.filter((i) => i.level >= 4 && BUCKETS[i.status] !== "done").map((i) => i.name);
  const by = (key: "kind" | "status"): Record<string, number> => {
    const out: Record<string, number> = {};
    for (const i of ordered) out[i[key]] = (out[i[key]] ?? 0) + 1;
    return Object.fromEntries(Object.entries(out).sort());
  };
  return {
    agent: "ara1573", date: "2026-12-18", count: items.length,
    readiness_pct: Math.round(((done + 0.5 * prog) / items.length) * 100),
    urgent_count: urgent.length, urgent,
    evidence_gaps: ordered.filter((i) => i.evidence === 0 && BUCKETS[i.status] !== "done").map((i) => i.name),
    avg_level: Math.round((items.reduce((s, i) => s + i.level, 0) / items.length) * 100) / 100,
    by_kind: by("kind"), by_status: by("status"), items: ordered,
    next_steps: ordered.filter((i) => BUCKETS[i.status] !== "done").map((i) => ({ name: i.name, action: action(i) })),
  };
}

export function demoItems(): Item[] {
  return [
  {
    "name": "Collective title application",
    "kind": "title",
    "level": 5,
    "status": "in_process",
    "evidence": 6
  },
  {
    "name": "Community self-recognition record",
    "kind": "recognition",
    "level": 4,
    "status": "recognized",
    "evidence": 3
  },
  {
    "name": "Traditional festival safeguarding",
    "kind": "culture",
    "level": 3,
    "status": "in_process",
    "evidence": 2
  },
  {
    "name": "Water supply request",
    "kind": "infrastructure",
    "level": 4,
    "status": "pending",
    "evidence": 1
  },
  {
    "name": "Elders oral-history archive",
    "kind": "memory",
    "level": 3,
    "status": "in_process",
    "evidence": 0
  },
  {
    "name": "Boundary survey documents",
    "kind": "title",
    "level": 5,
    "status": "pending",
    "evidence": 2
  }
];
}

export function chartSvg(items: Item[]): string {
  const s = analyze({ items });
  const lines = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 460" role="img" aria-label="ARA 1573 level by record">',
    '<rect width="880" height="460" fill="#0a0f16"/>',
    '<text x="40" y="46" font-family="monospace" font-size="23" font-weight="700" fill="#f4f7fb">ARA 1573 — Quilombola Rights Notebook (level 1-5)</text>',
  ];
  s.items.forEach((it, i) => {
    const y = 80 + i * 56;
    const w = (it.level / 5) * 430;
    lines.push('<text x="40" y="' + (y + 22) + '" font-family="monospace" font-size="14" fill="#c9d6e8">' + it.name.slice(0, 34) + "</text>");
    lines.push('<rect x="360" y="' + y + '" width="' + w.toFixed(1) + '" height="32" rx="9" fill="#a3e635"/>');
    lines.push('<text x="' + (372 + w).toFixed(1) + '" y="' + (y + 22) + '" font-family="monospace" font-size="15" font-weight="700" fill="#ffffff">' + it.level + "/5</text>");
  });
  lines.push('<text x="40" y="440" font-family="monospace" font-size="14" fill="#fbbf24">readiness ' + s.readiness_pct + "% · urgent open " + s.urgent_count + ' · fictional demo 2026-12-18</text>');
  lines.push("</svg>");
  return lines.join("\n") + "\n";
}
