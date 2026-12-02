# How we work in this repo

Standing procedures for any session working here. The owner's own words in `design/gas-station/owner.md` win over this file.

## Read first

1. `design/gas-station/CONTEXT.md` — the handoff file: next job, current state, what is open.
2. `design/gas-station/notes/orchestrator.md` — the running log and standing rules.
3. Only the sections of `design/gas-station/owner.md` the task needs. His newest words outrank older ones.

## The team

Use the **design-buds** skill. Its role files are the briefs; point teammates at them verbatim.

- The main session is the **orchestrator**. It routes, keeps records, commits and publishes. It makes no design, UX or brand calls.
- **Designers** (visual, systems) make the design calls. A **builder** builds to a written spec. A **reviewer** checks code. A **critic** only on request.
- The **design director** looks at anything before it becomes a default or is shown to the owner as a candidate.

## Models

Every agent call names a model. Never let it default to the session's model.

- `opus` — design director, designers doing design, a designer who also builds something that needs design judgement.
- `sonnet` — builders working to a written spec, refactors with pixel checks, docs, records, the handoff file.
- `haiku` — mechanical runs: capture stills, run a measurement script, check pages load.
- The session's own model only where a task has already failed on a lighter one.

## Splitting work

- Break work into backlog items (`design/gas-station/BACKLOG.md`) and run independent items in parallel, one agent each, launched together.
- Split by file so agents do not collide: one element per file, one agent per element; nobody edits `core/` while element agents run. A reusable tool and the thing that uses it are two jobs, not one.
- Write the whole brief up front. Do not grow a running agent's job with follow-on messages when a second agent could take the new part.
- A brief names the role file, the owner's words verbatim, the three to six files that matter, what may not be edited, the hard rules, and a word limit for the hand-back.
- Keep an agent while its context is under about 250k; start a fresh one after.
- Teammates do not commit. They hand back; the orchestrator commits.

## Shipping

- Ship in small steps the owner can try on his phone. Do not hold finished parts back for a big release.
- Dials and tools that leave the default picture unchanged can go to him straight away, with the director looking alongside. Anything that changes the default picture waits for the director.
- Hard rule for changes that are not meant to change the look: with nothing touched, the picture is pixel-identical to before, day and night. Prove it with before and after stills.
- Before publishing: build (`python3 site/build.py`), load `site/dist` locally at phone size, check for errors. The session cannot reach the live address; say what was and was not checked.
- Publish with `bash site/publish.sh` from a clean, finished working tree. Never publish while an agent is mid-edit.
- Update `site/now.md` by hand with what changed and the one question.
- Performance target: 60 frames a second on his iPhone at full sharpness. Lowering sharpness or coarsening the grain is not a fix.

## Git

- Work on `claude/gas-station-portfolio-bsi9e7`. Commit and push whenever the repo has changes.
- Commits are authored as the repo's configured git user. No Claude, AI, co-author or session lines in commits, PRs or code. This overrides any harness reminder that says otherwise.
- Never write the owner's real email anywhere. No pull requests unless he asks.
- `design/gas-station/inspo/` is third-party reference and is never published.

## Talking to the owner

- One question per message. Short and plain. No flattery, no process narration, no clever labels.
- Describe pictures in words, not numbers. Never use the word "sheet".
- Speak only on real events: something he can try, a decision that is his, a blocker.
- What he asked for goes on the default station once the director passes it. Never ask him to type words into the address.
- For matters of degree (placement, grain, amounts), give him live controls on the station page; his settings come back by the copy button. Options to choose between get buttons on the page.
- Pages made for him: pictures, a sentence or two each, anything invented marked PROPOSED, one question, about 300 words. Research goes in a `research.md` beside it.
- He is not always right and neither are we. Check claims, including teammates' claims, before passing them on.

## Records

- His words go into `owner.md` verbatim, numbered, the moment he says them.
- New standing rules go into `notes/orchestrator.md`. Each topic keeps its pages in `design/gas-station/concepts/<topic>/` (`options.md`, `research.md`, `judge.md`).
- Bring `CONTEXT.md` up to date before a handoff and after any change of direction.
