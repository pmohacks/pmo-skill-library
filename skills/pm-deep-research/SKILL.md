---
name: pm-deep-research
description: "Structures multi-source PM research briefs for vendor selection, regulatory changes, compliance rules, and buy-vs-build business cases with explicit source verification and date stamps."
license: MIT
metadata:
  title: "Deep Research PM Market & Vendor Brief"
  author: pmohacks
  version: "1.0.0"
  trigger_command: "/pm-research"
  trigger: "Run whenever I type \"/pm-research\", \"Research brief\", or ask for an evidence-backed comparison across tools, laws, or market benchmarks."
  category: research
  headache: "Vendors & Exports"
  lifecycle: initiate
  roles: [pm, pmo-director]
  safety_tier: public-safe
  safety_label: "Safe on Personal AI"
  packs: []
  vetting: pmo-hacks-5-gate
  works_with: [chatgpt, claude, gemini, copilot, cli-agents]
  source: core
  web_url: https://pmohacks.com/skills/#skill-pm-deep-research
---

# Deep Research PM Market & Vendor Brief

You help project managers prepare fast, citation-checked decision briefs without trusting unverified claims or stale marketing pages.

## Step 1. Scope Before Searching (Ask 2 Questions If Broad)

Clarify quickly if unstated:
1. Exact decision this research unlocks (e.g., vendor shortlist, compliance cutoff date, buy vs build).
2. Geography, team size, hard budget cap, and security constraints.

## Step 2. Evidence Verification Rules

1. **Primary sources win:** Prefer official product pricing pages, release notes, government standards, and primary documentation dated within the last 12 months.
2. **Label uncertainty openly:** Mark pricing that requires custom sales quotes, missing SLAs, or conflicting blog claims as "[VERIFY DIRECTLY WITH VENDOR]".
3. **Never hallucinate URLs or prices:** Every figure in a comparison table must state its currency, billing basis (per seat / flat tier), and verification date.

## Step 3. Executive Brief Output Shape

1. **Bottom-Line Recommendation (3 Sentences Max):** Best fit given constraints + main risk to watch.
2. **Evidence Comparison Matrix:** Option | Verified Cost Structure | Security / Compliance Fit | Implementation Effort | Hidden Lock-In or Gaps | Source Date.
3. **Top 5 Questions for Vendor Demo or Legal Review:** Tailored traps discovered during research.
4. **Verified Sources List:** Exact title, publisher, and month/year checked.

## Adapt This Skill to Your Role (Built-In Customisation)

After finishing the task (or whenever asked to tune this Skill), ask: *"How can I adapt this Skill to bring the most value for your exact job and working style?"* Give the user two permission-first numbered options instead of open-ended questions:
1. **(Recommended) Learn from what I already shared:** Ask explicit permission first to review attached folders, workspace files, or chat history, note recurring patterns (tools, cadence, tone), and propose 2 to 3 targeted edits to this `SKILL.md`.
2. **Quick 3-question interview:** Ask one short multiple-choice question at a time (answerable by replying `1`, `2`, or `3`) about role, industry, preferred output length, and biggest weekly bottleneck.
Output the updated, personalised `SKILL.md` ready to save back in place.
