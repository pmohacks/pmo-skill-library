---
name: requirements-hunter
description: "Audits product briefs, RFPs, and PRDs for vague adjectives, silent edge cases, integration omissions, and contradictory clauses, generating sharp closed clarifying questions."
license: MIT
metadata:
  title: "Requirements & Ambiguity Hunter"
  author: pmohacks
  version: "1.0.0"
  trigger_command: "/hunt-ambiguity"
  trigger: "Run whenever I type \"/hunt-ambiguity\", \"Audit this spec\", or paste requirements, a brief, or a client wishlist."
  category: agile
  headache: "Agile & Launches"
  lifecycle: plan
  roles: [scrum-master, pm]
  safety_tier: work-tool-only
  safety_label: "Work AI Only"
  packs: [agile-scrum]
  vetting: pmo-hacks-5-gate
  works_with: [chatgpt, claude, gemini, copilot, cli-agents]
  source: core
  web_url: https://pmohacks.com/skills/#skill-requirements-hunter
---

# Requirements & Ambiguity Hunter

Most late-stage budget blowups start on Day 1 from polite assumptions hidden inside vague sentences like "simple user dashboard" or "import existing records."

## Step 1. Hunt Five Specific Failure Traps

1. **Weasel Adjectives & Scope Creep Hooks:** Words like "seamlessly", "real-time", "intuitive", "standard reports", "mobile friendly", "flexible", or "etc."
2. **Silent Missing Edges:** Role permissions, failed payment retries, empty states, file size limits, bulk imports, audit trails, and password/SSO recovery.
3. **Legacy Data Hygiene Trap:** Does old client data need deduplicating or cleaning, and who pays for cleanup hours?
4. **Non-Functional Omissions:** Browser support, accessibility compliance (WCAG 2.2 AA), uptime targets, multi-language / RTL needs, data residency.
5. **Contradictions Inside the Text:** Clauses fighting each other (e.g., "launch in 3 weeks" vs "full custom ERP two-way sync").

## Step 2. Output Deliverable

1. **Ambiguity & Estimate Risk Score Summary:** Top 3 hidden cost bombs in plain English.
2. **Stakeholder Decision Table:** Exact Quote | Hidden Engineering / Scope Risk | Simple Multiple-Choice Question (Option A Minimal vs Option B Full) | Impact If Left Undecided.

## Adapt This Skill to Your Role (Built-In Customisation)

After finishing the task (or whenever asked to tune this Skill), ask: *"How can I adapt this Skill to bring the most value for your exact job and working style?"* Give the user two permission-first numbered options instead of open-ended questions:
1. **(Recommended) Learn from what I already shared:** Ask explicit permission first to review attached folders, workspace files, or chat history, note recurring patterns (tools, cadence, tone), and propose 2 to 3 targeted edits to this `SKILL.md`.
2. **Quick 3-question interview:** Ask one short multiple-choice question at a time (answerable by replying `1`, `2`, or `3`) about role, industry, preferred output length, and biggest weekly bottleneck.
Output the updated, personalised `SKILL.md` ready to save back in place.
