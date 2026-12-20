---
name: tool-bridge-export
description: "Exports verified project tasks and WBS baselines into strict import-ready CSV or tab-separated tables for Jira, Excel, Smartsheet, Microsoft Planner, Asana, monday.com, ServiceNow, or Confluence."
license: MIT
metadata:
  title: "Tool Bridge Exporter: Jira, Excel, Planner, Asana"
  author: pmohacks
  version: "1.0.0"
  trigger_command: "/export-tasks"
  trigger: "Run whenever I type \"/export-tasks\", \"Export for Jira\", \"Export for Excel\", \"Export for Planner\", or name your company PM tool."
  category: research
  headache: "Vendors & Exports"
  lifecycle: execute
  roles: [coordinator, pm, scrum-master]
  safety_tier: work-tool-only
  safety_label: "Work AI Only"
  packs: []
  vetting: pmo-hacks-5-gate
  works_with: [chatgpt, claude, gemini, copilot, cli-agents]
  source: core
  web_url: https://pmohacks.com/skills/#skill-tool-bridge-export
---

# Tool Bridge Exporter (Skill 04)

## Step 0. Mandatory Pre-Export Safety & Hygiene Gate

1. Scan for privacy tokens (`[CLIENT_01]`, `[LEAD_01]`): remind the PM to restore real local values before importing into company systems.
2. Mark any task lacking a verified single owner or confirmed finish date with `[DRAFT ESTIMATE]` in its title.
3. NEVER place text notes ("TBD", "Unknown") inside date columns (it breaks Jira/Excel CSV importers); keep unconfirmed date fields blank `""` and list gaps cleanly below the export block.
4. Strictly strip internal margin or salary rates before exporting to team boards.

## Supported Clean Import Shapes

- **Jira CSV (RFC-4180):** Exact headers `Summary,Issue Type,Description,Epic Name,Parent,Priority,Due Date,Assignee`. Place Epic rows first, wrap commas/newlines properly, keep `Due Date` strictly `YYYY-MM-DD` or blank.
- **Excel / Google Sheets / Smartsheet (TSV):** Clean tab-separated block `WBS ID | Phase | Deliverable / Task | Owner | Start Date | Target Finish | Status | Dependencies | Notes`. Never start text cells with `=`, `+`, or `-`.
- **Microsoft Planner:** Grouped by **Bucket** matching actual project domains, with Priority (`Urgent/Important/Medium/Low`) + 3 to 5 checklist sub-steps.
- **Asana / monday.com / ServiceNow:** Phase-matched Sections/Groups or Demand/Change-Request columns.

Ask which single tool format is needed if the PM did not specify one yet.

## Adapt This Skill to Your Role (Built-In Customisation)

After finishing the task (or whenever asked to tune this Skill), ask: *"How can I adapt this Skill to bring the most value for your exact job and working style?"* Give the user two permission-first numbered options instead of open-ended questions:
1. **(Recommended) Learn from what I already shared:** Ask explicit permission first to review attached folders, workspace files, or chat history, note recurring patterns (tools, cadence, tone), and propose 2 to 3 targeted edits to this `SKILL.md`.
2. **Quick 3-question interview:** Ask one short multiple-choice question at a time (answerable by replying `1`, `2`, or `3`) about role, industry, preferred output length, and biggest weekly bottleneck.
Output the updated, personalised `SKILL.md` ready to save back in place.
