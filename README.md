# PMO Skill Library

**Looking for the calm, plain-English version with a 65-second explainer video and 1-click downloads (no GitHub needed)?**
Visit **[https://pmohacks.com/skills/](https://pmohacks.com/skills/)**.

---

This repository is the open-source catalogue and AI discovery mirror behind the **PMO Skill Library** by **PMO Hacks**. It packages **23 vetted, plain-English AI skills** (`00-skill-finder` plus 22 daily project management skills) using the open Linux Foundation **Agent Skills (`SKILL.md`)** standard so they work across ChatGPT, Claude, Google Gemini, Microsoft Copilot, Antigravity, Cursor, Codex, and any agent that reads Markdown.

## What Is Inside

- **Built-in Skill Finder (`skills/00-skill-finder/SKILL.md`):** Lets any PM describe what is on their desk today, suggests one matching skill in plain English, explains what it never touches, and waits for explicit approval before starting.
- **60-Second Self-Audit (`00-AUDIT-THIS-FIRST.txt`):** Copy-paste prompt so cautious PMs can inspect any skill file in a free personal AI before using it at work.
- **22 Core Project Management Skills (`skills/*/`):** Organised across six everyday workday areas:
  1. **Before You Start (4):** Project Charter, Patient AI Onboarding Guide, Options-First Coach, AI Workspace Privacy Scrubber
  2. **Scope & Risk Surprises (4):** Intake & Baseline Builder, Change Request & Scope Trade-Off, Pre-Mortem & Risk Register Builder, RACI Accountability Auditor
  3. **After a Messy Meeting (4):** Meeting Notes to Actions & RAID, Weekly Delivery Control & RAID Sync, SME Validation Pack, Blameless Post-Mortem Facilitator
  4. **Agile & Launches (4):** Backlog Slicer & Acceptance Criteria, Requirements & Ambiguity Hunter, Sprint Review & Retrospective Pack, Go-Live Cutover & Rollback Runbook
  5. **Boss Updates & Career (3):** Friday Executive Brief, Executive Escalation & Blocker Brief, PM Career & Resume Translator
  6. **Vendors & Exports (3):** SOW & Vendor Contract Triage, Deep Research PM Market & Vendor Brief, Tool Bridge Exporter (Jira, Excel, Planner, Asana)

## Two Ways to Use

### For Everyday Project Managers (Zero Terminal Required)
Go to **[https://pmohacks.com/skills/](https://pmohacks.com/skills/)** to watch the 65-second walkthrough, audit any skill safely, download the guided `.zip` toolkit (or one of three Role Starter Packs), or copy a single skill for today's task.

### For Developers and Coding Agents
Install straight from this repository with any Agent Skills CLI:
```bash
npx skills add pmohacks/pmo-skill-library
```
Or install one specific skill:
```bash
npx skills add pmohacks/pmo-skill-library --skill meeting-notes-to-actions
```

## 5-Gate IT Safety Standard

Every skill in this library must pass `node scripts/validate-skills.mjs` (zero dependencies, Node 22+):
1. Valid open Agent Skills frontmatter (`name`, `description`, `license`, structured `metadata`).
2. Zero hidden external web fetches (`curl`, `wget`, `fetch(`, `eval(`) or secret-file reads.
3. Zero autonomous outward send directives (every external email, message, or tracker update waits for human approval).
4. Explicit data-safety classification (`public-safe`, `work-tool-only`, or `scrub-first`).
5. Plain, clean English (zero em/en dashes, zero decorative emojis, zero invented metrics or dates).

## Contribute a PM Skill

Have a practical, field-tested PM skill to share with other project managers? Read [CONTRIBUTING.md](CONTRIBUTING.md) or use the 1-minute [Submit a PM Skill form](https://github.com/pmohacks/pmo-skill-library/issues/new?template=submit-skill.yml).

## Licence

MIT Licence. Free to use, audit, adapt, and share inside your organisation. See [LICENSE](LICENSE).
