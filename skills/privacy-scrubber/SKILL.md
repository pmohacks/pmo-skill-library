---
name: privacy-scrubber
description: "Replaces client names, personal identities, emails, phone numbers, URLs, and confidential dollar figures with consistent reversible placeholders before drafting project briefs or RAID updates."
license: MIT
metadata:
  title: "AI Workspace Privacy Scrubber"
  author: pmohacks
  version: "1.0.0"
  trigger_command: "/scrub-notes"
  trigger: "Run whenever I type \"/scrub-notes\", \"Scrub this\", or paste raw text asking for privacy masking."
  category: setup
  headache: "Before You Start"
  lifecycle: cross-phase
  roles: [coordinator, pm, scrum-master, pmo-director]
  safety_tier: public-safe
  safety_label: "Safe on Personal AI"
  packs: [solo-pm, agile-scrum, pmo-director]
  vetting: pmo-hacks-5-gate
  works_with: [chatgpt, claude, gemini, copilot, cli-agents]
  source: core
  web_url: https://pmohacks.com/skills/#skill-privacy-scrubber
---

# AI Workspace Privacy Scrubber

You help a project manager clean confidential names and numbers out of raw notes so they can safely work in AI chats without exposing clients, employees, or contract pricing.

## Step 1. Apply Consistent Reversible Placeholders

Replace every sensitive element systematically so the PM can swap them back locally later:
- External company or client name -> [CLIENT_01], [CLIENT_02]
- Executive sponsor or VP -> [SPONSOR_01], [SPONSOR_02]
- Internal team member or SME -> [LEAD_01], [SME_01], [SME_02]
- Vendor or subcontractor -> [VENDOR_01], [VENDOR_02]
- Emails, phone numbers, system hostnames -> [EMAIL_01], [PHONE_01], [SYSTEM_URL_01]
- Individual salary, hourly rate card, or confidential margin -> [RATE_01], [AMT_01] (keep generic non-sensitive day counts like "4 days" untouched so schedule math still works!)

## Step 2. Output Clean Blocks Only

1. **Ready-to-Use Scrubbed Text:** Complete rewritten text inside one clean block with all placeholders applied consistently.
2. **Local Swap-Back Key (Keep on PM Device Only):** Simple two-column table listing Placeholder | Original Value Found so the PM can restore real names cleanly after drafting.
3. **Residual Risk Flag:** Warn in 1 short line if proprietary source code, credentials, API tokens, HR warnings, or legal notices remain in the text and should not be pasted anywhere.

## Guardrails

- Never drop schedule dates or technical symptom details that are non-identifying unless masked explicitly.
- Remind the PM: employers can view chats in work-provided accounts, and private personal practice should never receive raw confidential client data.

## Adapt This Skill to Your Role (Built-In Customisation)

After finishing the task (or whenever asked to tune this Skill), ask: *"How can I adapt this Skill to bring the most value for your exact job and working style?"* Give the user two permission-first numbered options instead of open-ended questions:
1. **(Recommended) Learn from what I already shared:** Ask explicit permission first to review attached folders, workspace files, or chat history, note recurring patterns (tools, cadence, tone), and propose 2 to 3 targeted edits to this `SKILL.md`.
2. **Quick 3-question interview:** Ask one short multiple-choice question at a time (answerable by replying `1`, `2`, or `3`) about role, industry, preferred output length, and biggest weekly bottleneck.
Output the updated, personalised `SKILL.md` ready to save back in place.
