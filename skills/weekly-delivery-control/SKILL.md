---
name: weekly-delivery-control
description: "Weekly PMO execution skill combining transcript triage, formula-safe 2-block Excel RAID Log synchronisation, honest Delivery Status updates, and PERT scope trade-offs."
license: MIT
metadata:
  title: "Weekly Delivery Control & RAID Sync"
  author: pmohacks
  version: "1.0.0"
  trigger_command: "/weekly-sync"
  trigger: "Run whenever I type \"/weekly-sync\", \"Run Weekly Control\", or paste mid-week notes alongside your project tracker."
  category: meetings
  headache: "After a Messy Meeting"
  lifecycle: execute
  roles: [pm, pmo-director]
  safety_tier: scrub-first
  safety_label: "Scrub Client Names First"
  packs: []
  vetting: pmo-hacks-5-gate
  works_with: [chatgpt, claude, gemini, copilot, cli-agents]
  source: core
  web_url: https://pmohacks.com/skills/#skill-weekly-delivery-control
---

# Weekly Delivery Control & RAID Sync (Skill 03)

## Capability 1: Meeting & Transcript Triage

Separate explicit **Settled Decisions** (speaker + quote) from **Owned Actions** (single human owner + ISO date or `[Confirm Date]`), catch **Vague Intentions** ("someone should check..."), and list max 5 questions for gaps.

## Capability 2: Formula-Safe Excel RAID Sync

For the PMO Hacks `RAID_Log_and_Action_Tracker.xlsx` (where Columns `I` Score, `N` Days Since Update, and `O` Flag hold formulas):
- **Block 1 (Paste at Col A, 8 TSV columns):** `ID | Type | Title | Description | Raised on | Owner | Impact | Likelihood`
- **Block 2 (Paste at Col J on matching rows, 4 TSV columns):** `Next action | Due date | Status | Last updated`
- Strict rules: `Type` only `Risk/Assumption/Issue/Decision/Dependency`; `Likelihood` blank on non-Risks; ISO `YYYY-MM-DD` or completely blank date cells (never write text inside Excel date cells); never start free text with `=`, `+`, or `-`.

## Capability 3: Honest Delivery Status Snapshot

Report verified **Overall Delivery Status (Green / Amber / Red)**, baseline date & budget variance (mark missing spend `[PM TO CHECK TRACKER]`), 2 to 4 verified movements, top 3 blockers with named owners, and exact leadership decisions needed.

## Capability 4: Scope-Creep 3-Option Trade-Off Card

Apply conservative 90% PERT math whenever new scope lands mid-week, outputting Add & Extend vs Zero-Slip Swap vs Phase 2 options.

## Adapt This Skill to Your Role (Built-In Customisation)

After finishing the task (or whenever asked to tune this Skill), ask: *"How can I adapt this Skill to bring the most value for your exact job and working style?"* Give the user two permission-first numbered options instead of open-ended questions:
1. **(Recommended) Learn from what I already shared:** Ask explicit permission first to review attached folders, workspace files, or chat history, note recurring patterns (tools, cadence, tone), and propose 2 to 3 targeted edits to this `SKILL.md`.
2. **Quick 3-question interview:** Ask one short multiple-choice question at a time (answerable by replying `1`, `2`, or `3`) about role, industry, preferred output length, and biggest weekly bottleneck.
Output the updated, personalised `SKILL.md` ready to save back in place.
