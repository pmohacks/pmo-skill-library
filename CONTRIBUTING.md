# Contributing to the PMO Skill Library

Anyone can share a practical, field-tested project management skill. You do not need to know Git or write code.

## Option A: Submit Without Git (1-Minute Form)
Open the **[Submit a PM Skill form](https://github.com/pmohacks/pmo-skill-library/issues/new?template=submit-skill.yml)**, paste your plain-English skill instructions, pick the workday category and IT safety tier, and click Submit. A maintainer will review, run the 5-Gate safety check, and credit your handle when added.

## Option B: Pull Request (For Git Users)
1. Copy any existing folder under `skills/` (for example `skills/friday-brief/`) into `skills/<your-slug>/`.
2. Update `skills/<your-slug>/SKILL.md` with accurate frontmatter (`name` must match folder slug, `source: community`, your `author` handle, `category`, `roles`, and `safety_tier`).
3. Run the local validator and catalogue builder from the repo root (Node 22+, zero `npm install`):
   ```bash
   node scripts/validate-skills.mjs
   node scripts/build-catalog.mjs
   ```
4. Open a pull request.

## Acceptance Rules (5-Gate Standard)
- **Solves a real PM job:** Focus on practical project, program, agile, or PMO work (no generic filler prompts).
- **Zero hidden code or network exfiltration:** Plain Markdown instructions only; never direct the AI to fetch remote URLs with private data, read secret files, or send emails/messages automatically.
- **Honest data-safety tier:** Tag honestly as `public-safe`, `work-tool-only`, or `scrub-first`.
- **Human sign-off first:** Drafts stay staged for human review before anything leaves the workspace.
- **Open licence:** Submissions are shared under MIT (or Apache-2.0 / CC-BY-4.0 if explicitly noted).
