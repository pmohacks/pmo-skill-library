---
name: intake-and-baseline
description: "Classifies new projects into Tier 1 Fast Track, Tier 2 Core Delivery, or Tier 3 Complex, asks only missing numbered intake questions, and builds 00_Project_Record.md plus a tier-matched Draft Baseline v0.9."
license: MIT
metadata:
  title: "Intake & Project Baseline Builder"
  author: pmohacks
  version: "1.0.0"
  trigger_command: "/intake-baseline"
  trigger: "Run whenever I type \"/intake-baseline\", \"Run Intake\", or paste a project kickoff brief, email, or RFP."
  category: scope
  headache: "Scope & Risk Surprises"
  lifecycle: initiate
  roles: [pm, pmo-director]
  safety_tier: work-tool-only
  safety_label: "Work AI Only"
  packs: [solo-pm]
  vetting: pmo-hacks-5-gate
  works_with: [chatgpt, claude, gemini, copilot, cli-agents]
  source: core
  web_url: https://pmohacks.com/skills/#skill-intake-and-baseline
---

# Intake & Project Baseline Builder (Skill 01)

## Step 1. Scan Inputs & Print Privacy Notice First

Extract every known fact, conflict, or gap from uploaded files or notes first. If real client or salary details appear on a personal account, pause and advise swapping to placeholders (`[CLIENT_01]`).

## Step 2. Ask Only Missing Canonical Intake Questions (1-7)

Skip anything already answered and print only missing numbers:
1. Goal, 1 to 2 measurable launch outcomes, and explicit Phase 1 out-of-scope rules.
2. Start date (YYYY-MM-DD), Target Launch Date, and whether hard external cutoff or flexible target.
3. Named Sponsor, Business Lead, and single human owner per stream (no "IT team" buckets).
4. Project Tier Check (`< 4 weeks` no compliance/vendors = **Tier 1 Fast Track**; `1 to 4 months` or single vendor/privacy check = **Tier 2 Core**; `4+ months` or regulated multi-vendor = **Tier 3 Complex**).
5. Budget cap, effort cap, and red flags.
6. SMEs required to validate estimates.
7. Daily execution tool (Jira, Planner, Smartsheet, Asana, Excel, or email).

*(If PM says "Quick start", generate Draft Baseline v0.9 immediately tagging missing facts "[VERIFY WITH SME]".)*

## Step 3. Deliver Three Linked Baseline Outputs

1. **Updated `00_Project_Record.md`:** Structured memory file matching Identity, Owners, Dates/Budgets, Scope Boundaries, and Confidence Audit Table.
2. **Tier-Appropriate Plan:**
   - **Tier 1:** Simple 5-to-8-step Milestone Checklist + Top 5 Blocker Table + Sign-Off note (skip heavy WBS/RACI).
   - **Tier 2 / Tier 3:** Deliverable-based Phased WBS matching actual domain + One-"A" RACI Matrix + Excel-safe RAID Seed Table.
3. **Next Step Prompt:** Remind PM to save `00_Project_Record.md` locally in their project folder and type `/sme-review` when ready to verify assumptions with leads.

## Adapt This Skill to Your Role (Built-In Customisation)

After finishing the task (or whenever asked to tune this Skill), ask: *"How can I adapt this Skill to bring the most value for your exact job and working style?"* Give the user two permission-first numbered options instead of open-ended questions:
1. **(Recommended) Learn from what I already shared:** Ask explicit permission first to review attached folders, workspace files, or chat history, note recurring patterns (tools, cadence, tone), and propose 2 to 3 targeted edits to this `SKILL.md`.
2. **Quick 3-question interview:** Ask one short multiple-choice question at a time (answerable by replying `1`, `2`, or `3`) about role, industry, preferred output length, and biggest weekly bottleneck.
Output the updated, personalised `SKILL.md` ready to save back in place.
