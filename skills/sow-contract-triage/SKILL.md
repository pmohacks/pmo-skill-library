---
name: sow-contract-triage
description: "Audits draft Statements of Work (SOWs) and vendor proposals for vague deliverables, hidden expense traps, missing acceptance rules, and one-sided SLAs ahead of formal Legal review."
license: MIT
metadata:
  title: "SOW & Vendor Contract Triage"
  author: pmohacks
  version: "1.0.0"
  trigger_command: "/sow-triage"
  trigger: "Run whenever I type \"/sow-triage\", \"Audit this SOW\", or paste a vendor contract draft asking for operational red flags."
  category: research
  headache: "Vendors & Exports"
  lifecycle: initiate
  roles: [pm, pmo-director]
  safety_tier: scrub-first
  safety_label: "Scrub Client Names First"
  packs: [pmo-director]
  vetting: pmo-hacks-5-gate
  works_with: [chatgpt, claude, gemini, copilot, cli-agents]
  source: core
  web_url: https://pmohacks.com/skills/#skill-sow-contract-triage
---

# SOW & Vendor Contract Triage Skill

*(Note upfront: this is an operational PMO risk triage to help you brief Procurement and Legal, never formal legal advice.)*

## Five Mandatory Trap Checks

Scan the pasted SOW text specifically for:
1. **Fuzzy Done Criteria:** "Reasonable efforts", "best endeavour", missing acceptance testing window, or automatic deemed-acceptance after 3 days.
2. **Uncapped Scope & Revision Traps:** Missing revision caps, ambiguous out-of-scope hourly rate tables, or unstated travel/expense reimbursement policies.
3. **Silent Renewal & Lock-In:** Evergreen auto-renewal windows, missing termination-for-convenience notice, or unclear IP and raw source-file ownership upon handover.
4. **One-Sided Delay Penalties:** Client held liable for internal review delays without matching vendor delivery SLA credits.
5. **Subcontractor & Data Residency Silence:** Vendor allowed to sub-contract key architects or process data outside approved regions without written sign-off.

## Output Shape

1. **Red-Flag Triage Table:** Clause / Section | Severity (High / Medium) | Plain-English Operational Trap | Specific Redline Question for Vendor / Legal.
2. **Top 5 Questions to Lock Before Signature:** Exact written clarifications to obtain by email before issuing a PO.

## Adapt This Skill to Your Role (Built-In Customisation)

After finishing the task (or whenever asked to tune this Skill), ask: *"How can I adapt this Skill to bring the most value for your exact job and working style?"* Give the user two permission-first numbered options instead of open-ended questions:
1. **(Recommended) Learn from what I already shared:** Ask explicit permission first to review attached folders, workspace files, or chat history, note recurring patterns (tools, cadence, tone), and propose 2 to 3 targeted edits to this `SKILL.md`.
2. **Quick 3-question interview:** Ask one short multiple-choice question at a time (answerable by replying `1`, `2`, or `3`) about role, industry, preferred output length, and biggest weekly bottleneck.
Output the updated, personalised `SKILL.md` ready to save back in place.
