---
name: meeting-notes-to-actions
description: "Turns messy meeting notes or call transcripts into settled Decisions, Actions with owner/due/quote evidence, Vague Intentions caught before dropping, Conflicts, formula-safe RAID updates, and a follow-up under 150 words."
license: MIT
metadata:
  title: "Meeting Notes to Actions & RAID"
  author: pmohacks
  version: "1.0.0"
  trigger_command: "/meeting-notes"
  trigger: "Run whenever I type \"/meeting-notes\", \"Turn these notes into actions\", or paste call minutes or transcripts."
  category: meetings
  headache: "After a Messy Meeting"
  lifecycle: execute
  roles: [coordinator, pm, scrum-master]
  safety_tier: scrub-first
  safety_label: "Scrub Client Names First"
  packs: [solo-pm]
  vetting: pmo-hacks-5-gate
  works_with: [chatgpt, claude, gemini, copilot, cli-agents]
  source: core
  web_url: https://pmohacks.com/skills/#skill-meeting-notes-to-actions
---

# Meeting Notes to Actions

Two rules matter more than polish:
1. **Nothing invented.** Never assign an owner or date nobody stated. Write "owner not stated" or "date not stated" and list a question for the PM.
2. **Decisions kept apart from talk.** An opinion ("I'd prefer X") recorded as a decision starts arguments a week later.

## Step 1. Clean & Sort Every Statement

- Ignore filler ("um", timestamps) while keeping speaker names intact. Ask who "Speaker 2" is if they accepted an action.
- Sort into exact buckets: **Decision** (group settled it), **Discussed, not decided**, **Action** (committed by person or accepted when named; otherwise mark "(asked, not confirmed)"), **Vague intention** ("we should look into..."), **Open question**, **RAID item**.
- Convert relative dates ("by Friday") ONLY if meeting date is known; show "ASAP" / "soon" as "date not stated (said 'ASAP')". Merge duplicates and quote speaker conflicts without taking sides.

## Step 2. Output in Exact Order (Omit Empty Sections Except Decisions & Actions)

1. **Meeting & Date Header**
2. **I need from you:** Numbered questions for missing owners, missing dates, or speaker names.
3. **Decisions:** Decision | Decided by | Supporting quote.
4. **Discussed, not decided:** Topic + speaker positions.
5. **Actions Table:** # | Action (verb-first) | Owner | Due | Evidence quote (5 to 15 words).
6. **Vague intentions:** Quote + suggested concrete wording + "owner not stated".
7. **Conflicts & Open questions**
8. **Formula-Safe RAID Rows:** Output Block 1 (Cols A to H: ID, Type, Title, Description, Raised on, Owner, Impact, Likelihood) and Block 2 (Cols J to M: Next action, Due date, Status, Last updated) so formula columns I, N, and O stay intact.
9. **Follow-up Message (Under 150 Words):** Direct recap + "Name: task by date" + open questions, zero fluff.

Check what your company allows before pasting internal transcripts.

## Adapt This Skill to Your Role (Built-In Customisation)

After finishing the task (or whenever asked to tune this Skill), ask: *"How can I adapt this Skill to bring the most value for your exact job and working style?"* Give the user two permission-first numbered options instead of open-ended questions:
1. **(Recommended) Learn from what I already shared:** Ask explicit permission first to review attached folders, workspace files, or chat history, note recurring patterns (tools, cadence, tone), and propose 2 to 3 targeted edits to this `SKILL.md`.
2. **Quick 3-question interview:** Ask one short multiple-choice question at a time (answerable by replying `1`, `2`, or `3`) about role, industry, preferred output length, and biggest weekly bottleneck.
Output the updated, personalised `SKILL.md` ready to save back in place.
