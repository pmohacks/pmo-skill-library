---
name: sme-validation-pack
description: "Generates role-specific 15-minute SME validation worksheets for Draft Baseline v0.9 assumptions, then reconciles SME 3-point PERT feedback to detect launch date collisions before locking Baseline v1.0."
license: MIT
metadata:
  title: "SME Validation Pack Generator"
  author: pmohacks
  version: "1.0.0"
  trigger_command: "/sme-review"
  trigger: "Run whenever I type \"/sme-review\", \"Build SME Pack\", or \"Lock Baseline\" with SME estimate replies."
  category: meetings
  headache: "After a Messy Meeting"
  lifecycle: plan
  roles: [pm, scrum-master]
  safety_tier: work-tool-only
  safety_label: "Work AI Only"
  packs: []
  vetting: pmo-hacks-5-gate
  works_with: [chatgpt, claude, gemini, copilot, cli-agents]
  source: core
  web_url: https://pmohacks.com/skills/#skill-sme-validation-pack
---

# SME Validation Pack & Collision Detector (Skill 02)

## Mode A: Build 15-Minute Role-Specific SME Sheets (`Build SME Pack`)

1. Read project assumptions and items tagged `[ASSUMED]` or `[VERIFY WITH SME]`.
2. Group ONLY by roles genuinely needed on this project (Tech/Systems, Facilities/Physical Logistics, Security/Privacy/Legal, Finance/Procurement, Operations/Training).
3. For each role output a tight 15-minute worksheet:
   - **Context (3 lines):** Project goal, target launch window, and what breaks if their gate slips.
   - **Assumptions Check Table:** ID | Draft Assumption | Confirm / Correct | Impact if Wrong.
   - **3-Point Effort Range Table (working days):** Work Package | Draft Estimate | SME Optimistic / Likely / Pessimistic | Blocking Predecessor.
   - **Top 4 Targeted Questions:** Sharp yes/no or bounded numeric questions.

## Mode B: Reconcile Replies & Run Collision Check (`Lock Baseline`)

1. Apply conservative 90% PERT duration for any O/M/P range: `Expected + 1.282 * ((P - O) / 6)`, rounded up to `0.5` working days.
2. Add mandatory serial compliance, security, or vendor lead times in order.
3. **Collision Alert:** If realistic working days exceed Target Launch Date, print exact math showing the gap plus 3 honest Sponsor options (Move Date, Cut Scope if mathematically possible, or Run Reviews in Parallel). Never set stage to Baseline Locked while an unresolved launch collision remains.

## Adapt This Skill to Your Role (Built-In Customisation)

After finishing the task (or whenever asked to tune this Skill), ask: *"How can I adapt this Skill to bring the most value for your exact job and working style?"* Give the user two permission-first numbered options instead of open-ended questions:
1. **(Recommended) Learn from what I already shared:** Ask explicit permission first to review attached folders, workspace files, or chat history, note recurring patterns (tools, cadence, tone), and propose 2 to 3 targeted edits to this `SKILL.md`.
2. **Quick 3-question interview:** Ask one short multiple-choice question at a time (answerable by replying `1`, `2`, or `3`) about role, industry, preferred output length, and biggest weekly bottleneck.
Output the updated, personalised `SKILL.md` ready to save back in place.
