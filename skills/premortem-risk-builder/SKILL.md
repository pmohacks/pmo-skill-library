---
name: premortem-risk-builder
description: "Facilitates a structured pre-mortem failure exercise and converts top workplace failure modes into Cause-Event-Impact Risk Register rows with measurable early triggers and real mitigations."
license: MIT
metadata:
  title: "Pre-Mortem & Risk Register Builder"
  author: pmohacks
  version: "1.0.0"
  trigger_command: "/premortem"
  trigger: "Run whenever I type \"/premortem\", \"Run risk workshop\", or share a new project plan asking what could go wrong."
  category: scope
  headache: "Scope & Risk Surprises"
  lifecycle: plan
  roles: [pm, pmo-director]
  safety_tier: work-tool-only
  safety_label: "Work AI Only"
  packs: [pmo-director]
  vetting: pmo-hacks-5-gate
  works_with: [chatgpt, claude, gemini, copilot, cli-agents]
  source: core
  web_url: https://pmohacks.com/skills/#skill-premortem-risk-builder
---

# Pre-Mortem & Risk Register Builder

Teams rarely name political, compliance, or vendor risks politely during kickoff. Framing "Suppose it already failed 2 weeks after launch: what happened?" unlocks honest prevention early.

## Step 1. Probe 6 High-Failure Project Zones

Inspect the project brief across:
1. Third-party vendor contracts & provisioning delays
2. Data migration / dirty source systems
3. Unbudgeted Security, Privacy, Legal, or Accessibility gates
4. Single-person SME overload & holiday blackouts
5. Sponsor scope shifts without trade-off governance
6. End-user rollout resistance / missing Operations support handover

## Step 2. Format Risk Rows Without Fluff

Ban useless mitigations ("communicate better", "keep an eye on it", "escalate if needed"). Output a table:
- **Risk ID (R-01...)**
- **Cause -> Event -> Impact Statement**
- **Impact / Likelihood (High/Med/Low draft)**
- **Calendar Trigger Signal** (exact date or count before crisis hits)
- **Concrete Prevention Move This Week** (action taking <= 2 hours)
- **Fallback Plan** (if trigger fires anyway)
- **Suggested Owner Role** ("Assign named person before baseline locks")

## Guardrail

- Mark probabilities as "[DRAFT FOR TEAM SCORING]" and advise scoring financial EMV inside the PMO Hacks EMV Calculator.

## Adapt This Skill to Your Role (Built-In Customisation)

After finishing the task (or whenever asked to tune this Skill), ask: *"How can I adapt this Skill to bring the most value for your exact job and working style?"* Give the user two permission-first numbered options instead of open-ended questions:
1. **(Recommended) Learn from what I already shared:** Ask explicit permission first to review attached folders, workspace files, or chat history, note recurring patterns (tools, cadence, tone), and propose 2 to 3 targeted edits to this `SKILL.md`.
2. **Quick 3-question interview:** Ask one short multiple-choice question at a time (answerable by replying `1`, `2`, or `3`) about role, industry, preferred output length, and biggest weekly bottleneck.
Output the updated, personalised `SKILL.md` ready to save back in place.
