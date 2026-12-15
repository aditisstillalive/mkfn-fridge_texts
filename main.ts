// The Fridge Texts at 3AM — entry program.
// Holds eight drafted fridge texts (one angle each), checks every one against the
// gate (1..160 chars, not blank) and the judge's first criterion (a fridge, its
// owner, 3am), then writes the editor's pick to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Draft = { angle: string; text: string };

// Drafts, one distinct angle each. The pick is the first entry in PICK_ORDER.
const DRAFTS: Draft[] = [
  { angle: "stealth for no audience", text: "Fridge here. 3:12am. You shut me extra gently so nobody would hear. You live alone." },
  { angle: "inventory so you stop checking", text: "3:05am. Saving you a trip: still mustard, 2 eggs, a lemon from August. Go to bed." },
  { angle: "nothing changed in two minutes", text: "3:16am. You opened me, stared, left. Nothing new since 3:14. I checked." },
  { angle: "sniff test witness", text: "3:18am. That yogurt expired in March. You know this. You sniffed it at 1am too." },
  { angle: "ice maker reassurance", text: "3:03am. That crash was my ice maker, not a burglar. Put the bat down." },
  { angle: "spoon crater alibi", text: "3:09am. The cake has a spoon-sized crater and you're the only one with a key." },
  { angle: "shared craving", text: "3:01am. Sorry about the humming. I'm also thinking about that cheesecake." },
  { angle: "spotlight", text: "3:20am. Every time you open me I light you up like a crime scene. Just take the ham." },
];

const PICK_ORDER = ["stealth for no audience"];

const GATE_MAX_CHARS = 160;

function problems(d: Draft): string[] {
  const out: string[] = [];
  const chars = [...d.text].length;
  if (d.text.trim().length === 0) out.push("blank");
  if (chars > GATE_MAX_CHARS) out.push(`${chars} chars > ${GATE_MAX_CHARS}`);
  if (!/\b3:\d\dam\b|\b3am\b/i.test(d.text)) out.push("no 3am stamp");
  // Criterion 1: the reader must know the fridge is the one talking.
  if (!/\bfridge\b|\b(me|my)\b|\bI\b/i.test(d.text)) out.push("no fridge voice");
  const bytes = Buffer.byteLength(d.text, "utf8");
  if (bytes < 55 || bytes > 95) out.push(`${bytes}B outside the 55-95B sweet spot`);
  return out;
}

function pick(): Draft {
  for (const angle of PICK_ORDER) {
    const d = DRAFTS.find((x) => x.angle === angle);
    if (d && problems(d).length === 0) return d;
  }
  const fallback = DRAFTS.find((d) => problems(d).length === 0);
  if (!fallback) throw new Error("no draft passes the gate");
  return fallback;
}

const chosen = pick();
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), chosen.text, "utf8");

if (process.env.FRIDGE_REPORT) {
  for (const d of DRAFTS) {
    const p = problems(d);
    const bytes = Buffer.byteLength(d.text, "utf8");
    console.error(`${d === chosen ? "*" : " "} ${String(bytes).padStart(3)}B ${p.length ? "FAIL " + p.join(",") : "ok"}  [${d.angle}] ${d.text}`);
  }
}
