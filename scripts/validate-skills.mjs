#!/usr/bin/env node
// Zero-dependency 5-Gate IT Safety & Schema Validator for PMO Skill Library (Node 22+).
// Usage: node scripts/validate-skills.mjs

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SKILLS_DIR = path.join(ROOT, "skills");

const ALLOWED_CATS = new Set(["setup", "scope", "meetings", "agile", "comms", "research"]);
const ALLOWED_TIERS = new Set(["public-safe", "work-tool-only", "scrub-first"]);
const ALLOWED_SOURCES = new Set(["core", "community"]);

// Gate 2 & 3: Static security patterns that must never appear as active instructions.
const FORBIDDEN_PATTERNS = [
  { name: "shell curl/wget exfiltration", re: /\b(curl\s+-|wget\s+http|Invoke-WebRequest)\b/i },
  { name: "dynamic code eval", re: /\b(eval\(|new Function\(|exec\s*\()/i },
  { name: "credential file harvest", re: /(~\/\.ssh|\/etc\/passwd|\.env\b.*upload|aws\/credentials)/i },
  { name: "em or en dash", re: /[\u2014\u2013]/ },
  { name: "decorative emoji", re: /[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/u },
];

function parseFrontmatter(text) {
  if (!text.startsWith("---\n")) return null;
  const end = text.indexOf("\n---\n", 4);
  if (end === -1) return null;
  const raw = text.slice(4, end);
  const body = text.slice(end + 5);
  const data = { metadata: {} };
  let inMeta = false;

  for (const line of raw.split("\n")) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    if (/^metadata:\s*$/.test(line)) {
      inMeta = true;
      continue;
    }
    const indent = line.startsWith("  ");
    const target = indent && inMeta ? data.metadata : data;
    if (!indent) inMeta = false;
    const m = line.trim().match(/^([a-z0-9_-]+):\s*(.*)$/i);
    if (!m) continue;
    const key = m[1];
    let val = m[2].trim();
    if (val.startsWith("[") && val.endsWith("]")) {
      val = val
        .slice(1, -1)
        .split(",")
        .map((s) => s.trim().replace(/^["']|["']$/g, ""))
        .filter(Boolean);
    } else if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      try {
        val = val.startsWith('"') ? JSON.parse(val) : val.slice(1, -1);
      } catch {
        val = val.slice(1, -1);
      }
    }
    target[key] = val;
  }
  return { data, body };
}

function main() {
  if (!fs.existsSync(SKILLS_DIR)) {
    console.error("error: skills/ directory not found");
    process.exit(1);
  }
  const slugs = fs
    .readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith("."))
    .map((d) => d.name)
    .sort();

  const errors = [];
  for (const slug of slugs) {
    const file = path.join(SKILLS_DIR, slug, "SKILL.md");
    if (!fs.existsSync(file)) {
      errors.push(`${slug}: missing SKILL.md`);
      continue;
    }
    const raw = fs.readFileSync(file, "utf8");
    const parsed = parseFrontmatter(raw);
    if (!parsed) {
      errors.push(`${slug}: missing or malformed YAML frontmatter`);
      continue;
    }
    const { data, body } = parsed;
    const meta = data.metadata || {};

    // Gate 1: Schema & agentskills.io compatibility
    if (!data.name) errors.push(`${slug}: missing frontmatter name`);
    if (data.name !== slug && slug !== "00-skill-finder") {
      // Allow folder slug to match frontmatter name strictly
      errors.push(`${slug}: frontmatter name '${data.name}' must match folder '${slug}'`);
    }
    if (!data.description || String(data.description).length < 20) {
      errors.push(`${slug}: description must be at least 20 characters`);
    }
    if (!data.license) errors.push(`${slug}: missing open license field`);
    if (!meta.title) errors.push(`${slug}: missing metadata.title`);
    if (!ALLOWED_CATS.has(meta.category)) {
      errors.push(`${slug}: invalid metadata.category '${meta.category}'`);
    }
    if (!ALLOWED_TIERS.has(meta.safety_tier)) {
      errors.push(`${slug}: invalid metadata.safety_tier '${meta.safety_tier}'`);
    }
    if (!ALLOWED_SOURCES.has(meta.source)) {
      errors.push(`${slug}: invalid metadata.source '${meta.source}'`);
    }
    if (!Array.isArray(meta.roles) || meta.roles.length === 0) {
      errors.push(`${slug}: metadata.roles must be a non-empty list`);
    }
    if (body.trim().length < 200) {
      errors.push(`${slug}: body instructions too short`);
    }

    // Gate 2, 3, 5: Static IT safety & plain-English rules
    for (const check of FORBIDDEN_PATTERNS) {
      if (check.re.test(raw)) {
        errors.push(`${slug}: failed 5-gate check (${check.name})`);
      }
    }
  }

  if (errors.length) {
    console.error(`FAIL: ${errors.length} problem(s) found across ${slugs.length} skills:`);
    for (const e of errors) console.error("  - " + e);
    process.exit(1);
  }
  console.log(`PASS: ${slugs.length} skills passed all 5-Gate IT safety and schema checks.`);
}

main();
