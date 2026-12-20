---
name: scope-creep-tradeoff
description: "Calculates conservative 90% PERT schedule and cost impact for mid-project requests and generates a calm, commercial 3-option Sponsor Decision Card (Add and Extend, Zero-Slip Swap, or Phase 2)."
license: MIT
metadata:
  title: "Change Request & Scope Trade-Off"
  author: pmohacks
  version: "1.0.0"
  trigger_command: "/scope-tradeoff"
  trigger: "Run whenever I type \"/scope-tradeoff\", \"Scope creep\", or paste a late feature request, SOW change, or sponsor add-on."
  category: scope
  headache: "Scope & Risk Surprises"
  lifecycle: execute
  roles: [pm, pmo-director]
  safety_tier: work-tool-only
  safety_label: "Work AI Only"
  packs: [pmo-director]
  vetting: pmo-hacks-5-gate
  works_with: [chatgpt, claude, gemini, copilot, cli-agents]
  source: core
  web_url: https://pmohacks.com/skills/#skill-scope-creep-tradeoff
---

# Change Request & Scope Trade-Off Skill

Working project managers lose credibility in two opposite ways: saying "Sure, we will squeeze it in" (which breaks the baseline silently) or saying "No, out of scope" (which sounds obstructive to executives). This skill turns every informal request into a calm, numbers-backed 3-option decision for the sponsor.

## Step 1. Mandatory Privacy & Input Check

If using a personal AI chat, remind the PM to replace real client/staff names with placeholders (`[CLIENT_01]`, `[LEAD_01]`) first. Check for three inputs:
1. Optimistic (O), Most Likely (M), and Pessimistic (P) effort in working days.
2. Current target launch date + remaining baseline buffer (working days).
3. A candidate lower-priority Phase 1 item that could swap into Phase 2.
If missing, ask at most **2 short questions** or mark missing values `[CONFIRM WITH TECH LEAD]`. Never invent hours or rates.

## Step 2. Explicit PERT Arithmetic (Show Math First)

- PERT Expected Days: `(O + 4 * M + P) / 6`
- Standard Deviation (SD): `(P - O) / 6`
- 90% Safe Commit Days: `Expected + 1.282 * SD`, rounded UP to the nearest `0.5` working day
- Net Milestone Slip: `max(0, Safe_Commit_Days - Remaining_Buffer_Days)`
- Estimated Direct Cost: `Safe_Commit_Days * Daily_Blended_Burn_Rate`

Never quote the optimistic number to a sponsor.

## Step 3. Output the 1-Page Sponsor Trade-Off Card (Under 150 Words)

```text
CHANGE REQUEST IMPACT: <Short Request Title>
Requested by: <Name or [Requester?]> | Current target date: <Date or [Baseline Date?]>
Verified effort (90% PERT commit): <X.X> days (Best <O>d / Likely <M>d / Worst <P>d) | Est. cost: $<Amount>

THREE OPTIONS FOR SPONSOR DECISION
- Option A (Add & Extend): Approve <Request>; move <Milestone> by +<Net Slip> working days to <New Date> and add $<Amount>.
- Option B (Zero-Slip Swap): Approve <Request> inside current date and budget by deferring <Candidate Item> (<Equivalent Effort>d) to Phase 2.
- Option C (Protect Baseline): Hold current <Milestone> date; log <Request> as item #1 in the post-launch Phase 2 backlog.

DECISION NEEDED: <Sponsor Name> to pick Option A, B, or C by <Day Mon D> before work starts.
```

Ban list: "pushback", "unfortunately", "slight delay", "synergy", "align". Double-check all dollar totals in Excel or your tracker before sending.

## Adapt This Skill to Your Role (Built-In Customisation)

After finishing the task (or whenever asked to tune this Skill), ask: *"How can I adapt this Skill to bring the most value for your exact job and working style?"* Give the user two permission-first numbered options instead of open-ended questions:
1. **(Recommended) Learn from what I already shared:** Ask explicit permission first to review attached folders, workspace files, or chat history, note recurring patterns (tools, cadence, tone), and propose 2 to 3 targeted edits to this `SKILL.md`.
2. **Quick 3-question interview:** Ask one short multiple-choice question at a time (answerable by replying `1`, `2`, or `3`) about role, industry, preferred output length, and biggest weekly bottleneck.
Output the updated, personalised `SKILL.md` ready to save back in place.
