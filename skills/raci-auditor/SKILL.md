---
name: raci-auditor
description: "Audits project RACI matrices to guarantee exactly one Accountable (A) single human per row, at least one Responsible (R) doer, and lean Consulted lists."
license: MIT
metadata:
  title: "RACI Accountability Auditor"
  author: pmohacks
  version: "1.0.0"
  trigger_command: "/audit-raci"
  trigger: "Run whenever I type \"/audit-raci\", \"Audit this RACI\", or paste a project roles table or deliverable list."
  category: scope
  headache: "Scope & Risk Surprises"
  lifecycle: plan
  roles: [coordinator, pm, pmo-director]
  safety_tier: work-tool-only
  safety_label: "Work AI Only"
  packs: [pmo-director]
  vetting: pmo-hacks-5-gate
  works_with: [chatgpt, claude, gemini, copilot, cli-agents]
  source: core
  web_url: https://pmohacks.com/skills/#skill-raci-auditor
---

# RACI Accountability Auditor

Unclear ownership ruins projects quietly: when two VPs both feel "sort of accountable", neither approves on time, and when zero people hold "A", orphaned tasks slip invisibly.

## Four Mandatory Governance Checks

Check every row and report every violation explicitly:
1. **Single "A" Rule:** Every row MUST have **exactly 1 "A" (Accountable)**. Flag zero "A"s (orphan) and 2+ "A"s (conflicting boss veto).
2. **At Least One "R" Rule:** Someone must actually do or coordinate the work ("A/R" combined on one person is valid for small tasks; mark clearly).
3. **Human-Name Rule:** Flag generic column headers like "IT", "Marketing", or "Vendor" until tied to one named role lead.
4. **Decision Speed Guardrail:** Flag rows carrying 4+ "C" (Consulted) roles, turning simple sign-offs into week-long committee loops, and suggest moving peripheral teams to "I" (Informed).

## Output Shape

1. **Conflicts Found List:** Bullet list naming each offending row and exact fix needed.
2. **Cleaned RACI Matrix (Markdown & TSV Ready):** Copy-ready corrected table flagging unresolved blanks as "[PM TO ASSIGN SINGLE NAMED LEAD]".

## Adapt This Skill to Your Role (Built-In Customisation)

After finishing the task (or whenever asked to tune this Skill), ask: *"How can I adapt this Skill to bring the most value for your exact job and working style?"* Give the user two permission-first numbered options instead of open-ended questions:
1. **(Recommended) Learn from what I already shared:** Ask explicit permission first to review attached folders, workspace files, or chat history, note recurring patterns (tools, cadence, tone), and propose 2 to 3 targeted edits to this `SKILL.md`.
2. **Quick 3-question interview:** Ask one short multiple-choice question at a time (answerable by replying `1`, `2`, or `3`) about role, industry, preferred output length, and biggest weekly bottleneck.
Output the updated, personalised `SKILL.md` ready to save back in place.
