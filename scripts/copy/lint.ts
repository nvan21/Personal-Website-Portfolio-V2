// Gates for site copy. Run: node scripts/copy/lint.ts [--json] [--baseline]
// Checks every prose string in src/data/portfolio.ts for numbers missing from
// facts.md, AI-sounding patterns, phrases repeated across fields, and growth
// past the word counts saved in baseline.json.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import * as portfolio from "../../src/data/portfolio.ts";

const here = (f: string) => fileURLToPath(new URL(f, import.meta.url));
const args = new Set(process.argv.slice(2));

type Field = { path: string; text: string };
type Hit = { path: string; rule: string; detail: string };

// Keys whose values are data, not prose.
const SKIP_KEYS = new Set([
  "href", "cv", "email", "github", "linkedin", "id", "figure", "kind", "date",
  "period", "caseId", "area", "methods", "items", "alumniOf", "affiliation",
  "name", "roles", "key", "label", "place", "unit", "role", "org", "school",
  "values", "ticks", "value", "cases",
]);

function collect(value: unknown, path: string, out: Field[]) {
  if (typeof value === "string") {
    out.push({ path, text: value.replace(/<[^>]+>/g, "") });
  } else if (Array.isArray(value)) {
    value.forEach((v, i) => collect(v, `${path}[${i}]`, out));
  } else if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) {
      if (SKIP_KEYS.has(k)) continue;
      collect(v, path ? `${path}.${k}` : k, out);
    }
  }
}

const fields: Field[] = [];
for (const [name, value] of Object.entries(portfolio)) {
  if (name === "figureCopy") {
    // Only the alt text is prose; the rest are figure labels.
    for (const [fig, copy] of Object.entries(value as Record<string, { alt: string }>))
      fields.push({ path: `figureCopy.${fig}.alt`, text: copy.alt });
  } else if (!["toolkit", "caseParts", "caseLinkLabel"].includes(name)) {
    collect(value, name, fields);
  }
}

const hits: Hit[] = [];
const hit = (path: string, rule: string, detail: string) => hits.push({ path, rule, detail });

// 1. Fact lock: every number must appear in facts.md.
const numbers = (s: string) =>
  (s.match(/\d[\d,.]*/g) ?? []).map((n) => n.replace(/,/g, "").replace(/\.$/, ""));
const allowed = new Set(numbers(readFileSync(here("./facts.md"), "utf8")));
for (const f of fields)
  for (const n of numbers(f.text))
    if (!allowed.has(n)) hit(f.path, "fact-lock", `"${n}" is not in facts.md`);

// 2. AI-sounding patterns. Each is a habit the copy has already shown.
const PATTERNS: [RegExp, string][] = [
  [/\b(is|are|was|were) what\b/i, '"X is what made Y": say the thing directly'],
  [/,? instead of\b|\brather than\b/i, '"X instead of Y" contrast'],
  [/\bnot (just|only|merely)\b|\bnot [^,.]{1,30}, but\b/i, '"not X but Y" contrast'],
  [/—/, "em dash"],
  [/\bhonest\b|\bturns? [^.]{1,40} into\b|\bsomething you can\b/i, "stock phrasing"],
  [/\bfrom the \w+ to the \w+ to the \w+/i, '"from the X to the Y to the Z" triplet'],
  [
    /\b(seamless|leverag\w*|robust|crucial|pivotal|journey|passion\w*|delve|showcas\w*|cutting-edge|unlock\w*|landscape|testament|realm|empower\w*|elevat\w*)\b/i,
    "AI-favored word",
  ],
];
for (const f of fields)
  for (const [re, why] of PATTERNS) {
    const m = f.text.match(re);
    if (m) hit(f.path, "pattern", `${why}: "${m[0]}"`);
  }

// Parallel triplets: three or more clauses in a row that start or end with
// the same word ("measured it, shipped across it, designs for it").
for (const f of fields)
  for (const sentence of f.text.split(/(?<=[.!?])\s+/)) {
    const parts = sentence.split(/,\s*(?:and\s+)?|\s+and\s+/).map((p) => p.trim().toLowerCase().replace(/[.!?]$/, "").split(/\s+/));
    for (const pick of [(w: string[]) => w[0], (w: string[]) => w[w.length - 1]]) {
      let run = 1;
      for (let i = 1; i < parts.length; i++) {
        run = pick(parts[i]) === pick(parts[i - 1]) && parts[i].length > 1 ? run + 1 : 1;
        if (run === 3) hit(f.path, "pattern", `parallel triplet on "${pick(parts[i])}": "${sentence}"`);
      }
    }
  }

// 3. Repetition: the same five-word phrase in two fields.
const words = (s: string) => s.toLowerCase().replace(/[^a-z0-9'’ -]/g, " ").split(/\s+/).filter(Boolean);
const seen = new Map<string, string>();
for (const f of fields) {
  const w = words(f.text);
  const mine = new Set<string>();
  for (let i = 0; i + 5 <= w.length; i++) mine.add(w.slice(i, i + 5).join(" "));
  // Report each pair of fields once, with the phrases they share.
  const shared = new Map<string, string[]>();
  for (const g of mine) {
    const first = seen.get(g);
    if (first && first !== f.path) shared.set(first, [...(shared.get(first) ?? []), g]);
    else seen.set(g, f.path);
  }
  for (const [other, grams] of shared)
    hit(f.path, "repeat", `${grams.length} shared phrases with ${other}, e.g. "${grams[0]}"`);
}

// 4. Length budget: no field may grow past its baseline word count.
const baselinePath = here("./baseline.json");
const counts = Object.fromEntries(fields.map((f) => [f.path, words(f.text).length]));
if (args.has("--baseline")) {
  writeFileSync(baselinePath, JSON.stringify(counts, null, 2) + "\n");
  console.log(`Saved word counts for ${fields.length} fields.`);
} else if (existsSync(baselinePath)) {
  const base: Record<string, number> = JSON.parse(readFileSync(baselinePath, "utf8"));
  for (const [path, n] of Object.entries(counts))
    if (base[path] !== undefined && n > base[path])
      hit(path, "length", `${n} words, baseline ${base[path]}`);
}

const total = Object.values(counts).reduce((a, b) => a + b, 0);
if (args.has("--json")) {
  console.log(JSON.stringify({ words: total, hits }, null, 2));
} else {
  for (const h of hits) console.log(`${h.rule.padEnd(9)} ${h.path}\n          ${h.detail}`);
  console.log(`\n${hits.length} problems · ${fields.length} fields · ${total} words`);
}
process.exitCode = hits.length ? 1 : 0;
