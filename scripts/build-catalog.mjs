#!/usr/bin/env node
// Zero-dependency Catalogue & ZIP Pack Builder for PMO Skill Library (Node 22+).
// Usage: node scripts/build-catalog.mjs [--zips-out <dir>]

import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SKILLS_DIR = path.join(ROOT, "skills");

// Pure Node ZIP writer (DEFLATE, deterministic timestamps, zero external deps)
const CRC_TABLE = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  let c = i;
  for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  CRC_TABLE[i] = c >>> 0;
}
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function buildZip(entries) {
  // entries: [{ name: "folder/file.md", data: Buffer }]
  const locals = [];
  const centrals = [];
  let offset = 0;
  const dosTime = 0x0000;
  const dosDate = ((2026 - 1980) << 9) | (12 << 5) | 20;

  for (const entry of entries) {
    const nameBuf = Buffer.from(entry.name.replace(/\\/g, "/"), "utf8");
    const raw = Buffer.isBuffer(entry.data) ? entry.data : Buffer.from(String(entry.data), "utf8");
    const comp = zlib.deflateRawSync(raw, { level: 9 });
    const crc = crc32(raw);

    const local = Buffer.alloc(30 + nameBuf.length);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x0800, 6);
    local.writeUInt16LE(8, 8);
    local.writeUInt16LE(dosTime, 10);
    local.writeUInt16LE(dosDate, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(comp.length, 18);
    local.writeUInt32LE(raw.length, 22);
    local.writeUInt16LE(nameBuf.length, 26);
    local.writeUInt16LE(0, 28);
    nameBuf.copy(local, 30);

    const central = Buffer.alloc(46 + nameBuf.length);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(0x0800, 8);
    central.writeUInt16LE(8, 10);
    central.writeUInt16LE(dosTime, 12);
    central.writeUInt16LE(dosDate, 14);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(comp.length, 20);
    central.writeUInt32LE(raw.length, 24);
    central.writeUInt16LE(nameBuf.length, 28);
    central.writeUInt16LE(0, 30);
    central.writeUInt16LE(0, 32);
    central.writeUInt16LE(0, 34);
    central.writeUInt16LE(0, 36);
    central.writeUInt32LE(0, 38);
    central.writeUInt32LE(offset, 42);
    nameBuf.copy(central, 46);

    locals.push(local, comp);
    centrals.push(central);
    offset += local.length + comp.length;
  }

  const centralBuf = Buffer.concat(centrals);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...locals, centralBuf, eocd]);
}

function parseFrontmatter(text) {
  const end = text.indexOf("\n---\n", 4);
  const raw = text.slice(4, end);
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
    target[m[1]] = val;
  }
  return data;
}

function main() {
  const args = process.argv.slice(2);
  let zipsOut = null;
  const zi = args.indexOf("--zips-out");
  if (zi !== -1 && args[zi + 1]) zipsOut = path.resolve(args[zi + 1]);

  const slugs = fs
    .readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith("."))
    .map((d) => d.name)
    .sort();

  const items = [];
  const rawBySlug = {};
  for (const slug of slugs) {
    const file = path.join(SKILLS_DIR, slug, "SKILL.md");
    const raw = fs.readFileSync(file, "utf8");
    rawBySlug[slug] = raw;
    const parsed = parseFrontmatter(raw);
    const meta = parsed.metadata || {};
    items.push({
      slug,
      name: parsed.name,
      title: meta.title || slug,
      description: parsed.description,
      license: parsed.license || "MIT",
      author: meta.author || "pmohacks",
      version: meta.version || "1.0.0",
      trigger_command: meta.trigger_command || "",
      category: meta.category || "setup",
      headache: meta.headache || "Before You Start",
      lifecycle: meta.lifecycle || "cross-phase",
      roles: meta.roles || [],
      safety_tier: meta.safety_tier || "work-tool-only",
      safety_label: meta.safety_label || "Work AI Only",
      packs: meta.packs || [],
      vetting: meta.vetting || "pmo-hacks-5-gate",
      works_with: meta.works_with || [],
      source: meta.source || "core",
      web_url: meta.web_url || `https://pmohacks.com/skills/#skill-${slug}`,
      skill_path: `skills/${slug}/SKILL.md`,
      download_zip: `/downloads/skills/${slug}.zip`,
      lines: raw.split("\n").length,
    });
  }

  const packs = [
    {
      id: "complete",
      title: "Complete PMO Skill Library (Guided Pack)",
      summary: "All 22 daily PM skills plus the built-in Skill Finder, plain-English setup guide, and 60-second safety audit prompt.",
      zip_filename: "pmo-skill-library-complete.zip",
      skills: items.filter((s) => s.slug !== "00-skill-finder").map((s) => s.slug),
    },
    {
      id: "solo-pm",
      title: "Solo PM Starter Pack",
      summary: "6 everyday essentials (Charter, Privacy Scrubber, Patient Guide, Intake Baseline, Meeting Notes to Actions, Friday Brief) plus Skill Finder.",
      zip_filename: "pmo-pack-solo-pm.zip",
      skills: items.filter((s) => s.slug !== "00-skill-finder" && s.packs.includes("solo-pm")).map((s) => s.slug),
    },
    {
      id: "agile-scrum",
      title: "Agile & Scrum Pack",
      summary: "6 sprint and release essentials (Charter, Privacy Scrubber, Backlog Slicer, Requirements Hunter, Sprint Retro, Cutover Runbook) plus Skill Finder.",
      zip_filename: "pmo-pack-agile-scrum.zip",
      skills: items.filter((s) => s.slug !== "00-skill-finder" && s.packs.includes("agile-scrum")).map((s) => s.slug),
    },
    {
      id: "pmo-director",
      title: "PMO Director & Governance Pack",
      summary: "7 leadership essentials (Charter, Privacy Scrubber, Scope Trade-Off, Pre-Mortem Risk, RACI Auditor, Exec Escalation, SOW Triage) plus Skill Finder.",
      zip_filename: "pmo-pack-pmo-director.zip",
      skills: items.filter((s) => s.slug !== "00-skill-finder" && s.packs.includes("pmo-director")).map((s) => s.slug),
    },
  ];

  const catalog = {
    name: "PMO Skill Library",
    website: "https://pmohacks.com/skills/",
    repository: "https://github.com/pmohacks/pmo-skill-library",
    standard: "agentskills.io",
    vetting: "pmo-hacks-5-gate",
    updated: "2026-12-20",
    total_skills: items.length,
    core_playbooks: items.filter((s) => s.slug !== "00-skill-finder").length,
    packs,
    skills: items,
  };

  const catalogJson = JSON.stringify(catalog, null, 2) + "\n";
  fs.writeFileSync(path.join(ROOT, "catalog.json"), catalogJson, "utf8");
  console.log(`Wrote catalog.json (${items.length} skills, ${packs.length} packs)`);

  if (zipsOut) {
    const perSkillDir = path.join(zipsOut, "skills");
    fs.mkdirSync(perSkillDir, { recursive: true });
    const openFirst = fs.readFileSync(path.join(ROOT, "00-OPEN-ME-FIRST.txt"), "utf8");
    const auditFirst = fs.readFileSync(path.join(ROOT, "00-AUDIT-THIS-FIRST.txt"), "utf8");
    const skillFinder = rawBySlug["00-skill-finder"];

    // Build 4 bundle packs (1 complete + 3 role packs)
    for (const pack of packs) {
      const rootFolder = pack.zip_filename.replace(/\.zip$/, "");
      const entries = [
        { name: `${rootFolder}/00-OPEN-ME-FIRST.txt`, data: openFirst },
        { name: `${rootFolder}/00-AUDIT-THIS-FIRST.txt`, data: auditFirst },
        { name: `${rootFolder}/00-SKILL-FINDER.md`, data: skillFinder },
      ];
      if (pack.id === "complete") {
        entries.push({ name: `${rootFolder}/catalog.json`, data: catalogJson });
      }
      for (const slug of pack.skills) {
        entries.push({ name: `${rootFolder}/skills/${slug}/SKILL.md`, data: rawBySlug[slug] });
      }
      const zipBuf = buildZip(entries);
      fs.writeFileSync(path.join(zipsOut, pack.zip_filename), zipBuf);
      console.log(`Built ${pack.zip_filename} (${entries.length} files, ${zipBuf.length} bytes)`);
    }

    // Build all individual skill .zips (each with 00-AUDIT-THIS-FIRST.txt + <slug>/SKILL.md)
    for (const item of items) {
      const entries = [
        { name: `${item.slug}/00-AUDIT-THIS-FIRST.txt`, data: auditFirst },
        { name: `${item.slug}/SKILL.md`, data: rawBySlug[item.slug] },
      ];
      const zipBuf = buildZip(entries);
      fs.writeFileSync(path.join(perSkillDir, `${item.slug}.zip`), zipBuf);
    }
    console.log(`Built ${items.length} individual skill .zip files inside ${perSkillDir}`);
  }
}

main();
