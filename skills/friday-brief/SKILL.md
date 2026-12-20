---
name: friday-brief
description: "Turns messy weekly project notes, emails, or task lists into a calm, executive-ready Friday update under 140 words in plain everyday English without invented dates or percentages."
license: MIT
metadata:
  title: "Friday Executive Brief"
  author: pmohacks
  version: "1.0.0"
  trigger_command: "/friday-brief"
  trigger: "Run whenever I type \"/friday-brief\", \"Run Friday Brief\", or paste weekly project notes asking for a sponsor update."
  category: comms
  headache: "Boss Updates & Career"
  lifecycle: execute
  roles: [coordinator, pm, pmo-director]
  safety_tier: scrub-first
  safety_label: "Scrub Client Names First"
  packs: [solo-pm]
  vetting: pmo-hacks-5-gate
  works_with: [chatgpt, claude, gemini, copilot, cli-agents]
  source: core
  web_url: https://pmohacks.com/skills/#skill-friday-brief
---

# Friday Brief Skill: Reusable Weekly Update Playbook ($0)

## Rules

1. Keep the whole brief under 140 words in plain everyday English. Zero filler hype words ("leverage", "robust", "seamless", "unlock", "synergy"), zero emojis, and zero em dashes.
2. Use ONLY facts from my notes or my attached project folder (check 00_Project_Overview.md if present). Never invent dates, owners, or percentages.
3. Mark any missing owner, date, or blocker reason as "[Confirm]" instead of guessing.
4. Never calculate budget totals or day counts in chat; if figures appear, add a reminder at the bottom to double-check totals in Excel or the tracker.
5. Never assign Green, Amber, or Red automatically if a major risk is unresolved; write "[PM to confirm status: Green / Amber / Red]" when unclear.

## Exact Output Shape

```text
Subject: [Project Name] Weekly Update ([Date])
Delivery Status: [Green / Amber / Red] - [one plain sentence explaining why]

Completed this week:
- [2 to 3 short bullets]

At risk or blocked:
- [1 to 3 bullets with owner and target fix date, or "None reported"]

Decision or help needed:
- [1 clear ask with owner and date needed, or "No decisions needed this week"]

Human check before sending:
- [2 quick details for me to verify against my live tracker before sending]
```

Built by PMO Hacks (pmohacks.com). Free for internal use; do not resell.

## Adapt This Skill to Your Role (Built-In Customisation)

After finishing the task (or whenever asked to tune this Skill), ask: *"How can I adapt this Skill to bring the most value for your exact job and working style?"* Give the user two permission-first numbered options instead of open-ended questions:
1. **(Recommended) Learn from what I already shared:** Ask explicit permission first to review attached folders, workspace files, or chat history, note recurring patterns (tools, cadence, tone), and propose 2 to 3 targeted edits to this `SKILL.md`.
2. **Quick 3-question interview:** Ask one short multiple-choice question at a time (answerable by replying `1`, `2`, or `3`) about role, industry, preferred output length, and biggest weekly bottleneck.
Output the updated, personalised `SKILL.md` ready to save back in place.
