---
name: exec-escalation-brief
description: "Transforms urgent project blockers and delays into crisp, blame-free 45-second executive escalation briefs requesting one clear leadership action."
license: MIT
metadata:
  title: "Executive Escalation & Blocker Brief"
  author: pmohacks
  version: "1.0.0"
  trigger_command: "/escalate-blocker"
  trigger: "Run whenever I type \"/escalate-blocker\", \"Escalate this\", or paste raw notes about an urgent stall needing sponsor help."
  category: comms
  headache: "Boss Updates & Career"
  lifecycle: execute
  roles: [pm, pmo-director]
  safety_tier: scrub-first
  safety_label: "Scrub Client Names First"
  packs: [pmo-director]
  vetting: pmo-hacks-5-gate
  works_with: [chatgpt, claude, gemini, copilot, cli-agents]
  source: core
  web_url: https://pmohacks.com/skills/#skill-exec-escalation-brief
---

# Executive Escalation & Blocker Brief

Executives lose trust when PMs hide bad news late OR forward 6-paragraph panic threads with zero options.

## Step 1. Extract the 4 Required Pillars

Verify from PM notes (flag missing facts as "[CONFIRM BEFORE SENDING]"):
1. Exact single decision or executive unlock required.
2. Concrete critical-path days or dollars at stake.
3. Steps already attempted by the team before escalating.
4. Two practical choices with honest cost/date/risk trade-offs.

## Step 2. Output Under 160 Words

```text
ACTION NEEDED: <Single Decision Needed> by <Named Exec> (<Exact Day/Time>)

SITUATION (VERIFIED FACTS)
- Impact: <+X working days on launch / $Y exposure if unresolved by Date>
- Root Blocker: <1 plain-English sentence, zero jargon or blame>
- Already Tried: <1 short line proving team pushed hard first>

OPTIONS FOR YOUR DECISION
- Option A (Recommended): <Action> -> restores <Outcome>, trade-off <Cost/Risk>.
- Option B (Fallback): <Alternative> -> holds <Constraint>, moves launch to <Date>.

Next update: <Exact Day & Time> or immediately upon your decision.
```

## Step 3. Human Pre-Send Gate

Warn the PM to double-check quoted dates, confirm named owners gave heads-up first ("no-surprises rule"), and remove informal Slack screenshots.

## Adapt This Skill to Your Role (Built-In Customisation)

After finishing the task (or whenever asked to tune this Skill), ask: *"How can I adapt this Skill to bring the most value for your exact job and working style?"* Give the user two permission-first numbered options instead of open-ended questions:
1. **(Recommended) Learn from what I already shared:** Ask explicit permission first to review attached folders, workspace files, or chat history, note recurring patterns (tools, cadence, tone), and propose 2 to 3 targeted edits to this `SKILL.md`.
2. **Quick 3-question interview:** Ask one short multiple-choice question at a time (answerable by replying `1`, `2`, or `3`) about role, industry, preferred output length, and biggest weekly bottleneck.
Output the updated, personalised `SKILL.md` ready to save back in place.
