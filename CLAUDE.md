# How we work in this repo

Standing procedures for any session working here. The owner's own words in `design/gas-station/owner.md` win over this file.

## Read first

1. `design/gas-station/CONTEXT.md` — the handoff file: next job, current state, what is open.
2. `design/gas-station/notes/orchestrator.md` — the running log and standing rules.
3. Only the sections of `design/gas-station/owner.md` the task needs. His newest words outrank older ones.

Follow docs/HOUSE-RULES.md (synced from github.com/adamtrabold/housekeeping); this repo's own docs win where they differ.

This repo keeps its records under `design/gas-station/`, so where the house rules name a file, read: `design/owner.md` = `design/gas-station/owner.md` (numbered sections); `HANDOFF.md` = `design/gas-station/CONTEXT.md`; `docs/LOG.md` = `design/gas-station/notes/orchestrator.md`; `docs/BACKLOG.md` = `design/gas-station/BACKLOG.md`. It has no `main` branch: "main" means the default branch, `claude/gas-station-portfolio-bsi9e7`.

## The team

Use the **design-buds** skill. It says who does what and what the owner sees, and when. Models: house rule QA-2, "the cheapest model that can achieve the task well".

## Splitting work

- Break work into backlog items (`design/gas-station/BACKLOG.md`) and run independent items in parallel, one agent each, launched together.
- Split by file so agents do not collide: one element per file, one agent per element; nobody edits `core/` while element agents run. A reusable tool and the thing that uses it are two jobs, not one.
- Write the whole brief up front. Do not grow a running agent's job with follow-on messages when a second agent could take the new part.

## Shipping

- For QA-1 here, "identical" means: with nothing touched, the same pixels, day and night (§87).
- Before publishing: build (`python3 site/build.py`), load `site/dist` locally at phone size, check for errors. The session cannot reach the live address; say what was and was not checked.
- Publish with `bash site/publish.sh`. It publishes the working tree, not the last commit, so GIT-5 matters.
- Update `site/now.md` by hand with what changed and the one question.
- Performance target: 60 frames a second on his iPhone at full sharpness. Lowering sharpness or coarsening the grain is not a fix.

## Git

House rules GIT-1 to GIT-5. Also: no pull requests unless he asks.

## Talking to the owner

- One question per message. Short and plain. No clever labels.
- Describe pictures in words, not numbers. Never use the word "sheet".
- What he asked for goes on the default station, not behind a word in the address (§67). Never ask him to type words into the address (§70).
- For matters of degree (placement, grain, amounts), give him live controls on the station page; his settings come back by the copy button. Options to choose between get buttons on the page.
- Pages made for him: pictures, a sentence or two each, anything invented marked PROPOSED, one question, about 300 words. Research goes in a `research.md` beside it.
- He is not always right and neither are we. Check claims, including teammates' claims, before passing them on.

## Records

- His words go into `owner.md` (REC-2), numbered.
- New standing rules go into `notes/orchestrator.md`. Each topic keeps its pages in `design/gas-station/concepts/<topic>/` (`options.md`, `research.md`, `judge.md`).
- Bring `CONTEXT.md` up to date before a handoff and after any change of direction.
