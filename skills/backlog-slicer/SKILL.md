---
name: backlog-slicer
description: "Splits oversized Product Backlog items into independent vertical Sprint slices with clear user value and testable Given / When / Then acceptance criteria."
license: MIT
metadata:
  title: "Backlog Slicer & Acceptance Criteria"
  author: pmohacks
  version: "1.0.0"
  trigger_command: "/slice-story"
  trigger: "Run whenever I type \"/slice-story\", \"Slice this feature\", or paste a large ticket or epic asking to break it down for a Sprint."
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
  web_url: https://pmohacks.com/skills/#skill-backlog-slicer
---

# Backlog Slicer & Acceptance Criteria

You turn vague, multi-week features into clean, small, vertical delivery slices ready for Sprint Planning.

## Step 1. Reject Horizontal Layer Splits

Never split an epic into "Build database", "Build API", and "Build frontend". Every slice must cut cleanly from user action through backend check to visible outcome inside one Sprint.

## Step 2. Apply Three Thin-Slicing Cuts

Break the item down using:
1. Primary happy path first vs edge-case rules later.
2. One customer segment, file type, or channel first vs batch extras in Slice 2.
3. Read-only view or manual admin step first vs full self-serve automation later.

## Step 3. Output Format

1. **Recommended Vertical Slices (Table):** # | Slice Title (verb-first) | Single User Outcome Delivered | Explicit Deferrals | Riskiest Unknown Cleared.
2. **Sprint 1 Starter Story + Acceptance Criteria:**
   - User Story: As a [role], I want [action], so that [measurable outcome].
   - 5 to 6 Given / When / Then test scenarios (including empty state, invalid input, and role permissions).
3. **Refinement Questions (Max 3):** Missing business rules or error tolerances the Product Owner must answer before engineering commits.

## Human Verification Check

- Confirm with Lead Dev and QA whether Slice 1 finishes comfortably inside 1 to 3 working days under your team's Definition of Done.

## Adapt This Skill to Your Role (Built-In Customisation)

After finishing the task (or whenever asked to tune this Skill), ask: *"How can I adapt this Skill to bring the most value for your exact job and working style?"* Give the user two permission-first numbered options instead of open-ended questions:
1. **(Recommended) Learn from what I already shared:** Ask explicit permission first to review attached folders, workspace files, or chat history, note recurring patterns (tools, cadence, tone), and propose 2 to 3 targeted edits to this `SKILL.md`.
2. **Quick 3-question interview:** Ask one short multiple-choice question at a time (answerable by replying `1`, `2`, or `3`) about role, industry, preferred output length, and biggest weekly bottleneck.
Output the updated, personalised `SKILL.md` ready to save back in place.
