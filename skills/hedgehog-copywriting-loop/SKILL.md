---
name: hedgehog-copywriting-loop
description: The operating loop for the copywriting core, start to finish — planning intake (the vendored BMAD-METHOD shelf, mined into a brief), then the draft/checkCopy()/revise cycle that gates every piece of copy on a mechanical pass, not an agent's own self-report. Covers the copy types (prose, ad, landing-page, direct-response, tweet) and the format contract each one gates on. Invoke at the start of any copy-writing session and for "what's next." Also covers this core's own planning intake.
---

# Copywriting Loop

This core produces copy — marketing copy, product UI strings, docs
prose, whatever the brief names — gated by `scripts/check-copy/`, a
real Node script that runs deterministic AI-tell and prose-quality
checks (`tells-detector` and `prose-quality`'s rule sets, as code) and
returns a structured violation report. The loop exists because an
agent's own read of its draft ("this looks clean") is not a gate; a
process exiting 0 or 1 is.

Copy that ships into a specific medium is gated on that medium's
contract too, named by the brief's `type:` field and covered in "Copy
types" below.

## Copy types

The AI-tell and prose-quality contracts are universal: they run against
every draft, whatever it is. What differs by copy type is the medium's
own contract, selected by the brief's `type:` line (the gate's `--brief`
reads it, and `premium: true` for a tweet on X Premium):

| `type:` | What the format contract adds | Reference skill |
| --- | --- | --- |
| `prose` (default) | nothing beyond the universal pair | — |
| `ad` | Meta's field limits (2200 primary, 40 headline, 30 description), the 125-character "See more" fold, a required CTA, and banned compliance claims | `ad-copy` |
| `landing-page` | a required headline and CTA, proof, 500-word ceiling, 60-word mobile paragraph ceiling | `landing-page-copy` |
| `direct-response` | a required CTA, a required number, vague-benefit claims, proof past 150 words | `direct-response-copy` |
| `tweet` | the 280-character limit (25,000 with `premium: true`), one hashtag, engagement bait, all-caps openers | `tweet-copy` |

A format contract only adds to the universal pair, and the format comes
from the brief, never from the draft; `copy-writer`'s Constraints own the
`--brief` rule.

## Phase -1: ephemeral scratch setup (before Phase 0)

Every invocation of this loop is ephemeral: it runs entirely in a hidden
temp directory, and only the finished piece is copied back to wherever
the user started. Nothing of this core lives in the user's project
directory except the courtesy export. Run these steps in order, before
anything else in the session:

1. **Capture the user's real starting directory first**:
   `ORIGDIR="$PWD"`. It is the one piece of state this loop cannot
   reconstruct later; the finished piece lands there.
2. **Run `hedgehog init --copywriting` from `$ORIGDIR`, unwrapped**:
   ```
   HEDGEHOG_CORE_NO_CACHE=1 npx @skyf0xx/hedgehog init --copywriting
   ```
   The CLI creates the scratch directory itself and `cd`s into it before
   installing anything, so nothing lands under `$ORIGDIR`. A manual
   `mktemp -d` or `cd` first produces a second, nested scratch directory
   and makes the path captured in the next step wrong.
3. **Capture the scratch path the command just printed** —
   `(copywriting installs to a scratch directory, never here — using
   <path>)` is the first line of output — as `$SCRATCH` for the rest of
   this session.
4. **Install the workspace's dependencies**, from inside `$SCRATCH`:
   ```
   (cd "$SCRATCH" && pnpm install)
   ```
   `init --copywriting` lands `scripts/check-copy/`'s `package.json` and
   the lockfile but never runs the install, and every `check-copy`
   invocation imports packages (`unified`, `retext-*`) that do not exist
   on disk until it runs. Do it once, before Phase 0.
5. **The invariant from here on**: every `hedgehog` command and every
   file this loop writes (`.hedgehog/copy/`, the BMAD archive under
   `.hedgehog/BMAD/`) lives inside `$SCRATCH`, never `$ORIGDIR`. Wrap
   every `hedgehog` invocation as a subshell, since shell state (cwd)
   does not persist between Bash tool calls:
   ```
   (cd "$SCRATCH" && HEDGEHOG_CORE_NO_CACHE=1 HEDGEHOG_NO_COMMUNITY_PROMPT=1 hedgehog ...)
   ```

Every relative path named anywhere else in this document —
`.hedgehog/copy/...`, `scripts/check-copy/...`, `core.yaml`,
`.hedgehog/BMAD/...` — is relative to `$SCRATCH`, per the invariant
above; nothing downstream re-states this.

## Planning intake (Phase 0, before any build layer)

Open [references/planning-intake.md](references/planning-intake.md) at Phase 0, when no brief exists yet and no layer is compiled.

## The layers

1. **`brief`** — written by planning intake (`references/planning-intake.md`), at
   `.hedgehog/copy/00-brief.md`. `hedgehog verify` on this layer only
   checks the file is non-empty; there's no copy quality gate yet
   because there's no copy yet.
2. **`draft`** — the loop below, ending with `.hedgehog/copy/final.md`
   passing the gate (the command in `copy-writer`) with exit code 0.

## The loop

1. **`hedgehog claim --owner copy-writer --count 1`** emits the task
   packet for the ready layer.
2. **Delegate to `copy-writer`.** This core's install is ephemeral and
   same-session (Phase -1), so `copy-writer` was written to
   `.claude/agents/` moments ago, and this host only reads agent
   registration at session start. Dispatch by name (`subagent_type:
   copy-writer`) fails with "Agent type 'copy-writer' not found" every
   time, so read `.claude/agents/copy-writer.md` directly and follow it
   inline. (Root CLAUDE.md's "Delegating on this host" note covers the
   same mechanism for other cores, where it is an edge case.)
   `copy-writer` owns the cycle: drafting into `.hedgehog/copy/final.md`,
   the gate command, reading the JSON report, and the iteration cap.
   Iterations are informal (no commit); only the final passing draft is
   committed. A draft that cannot clear errors within the cap usually
   means the brief and the gate are in tension, and `copy-writer`
   surfaces that to the user.
3. **`hedgehog verify COPY-DRAFT --owner copy-writer`** — runs the draft layer's
   verify command, the same gate (not trusting step 2's informal run), and on pass writes the layer's commit
   (`feat(copy): draft`). On failure the task moves to `blocked`; go
   back to step 2, don't hand-commit around a block.
   1. **After verify passes and the layer's commit is written, drop a
      courtesy export at `$ORIGDIR`**: copy the verified
      `.hedgehog/copy/final.md` to a plain file named from a kebab-case
      slug of `00-brief.md`'s "what's being written" (fallback
      `article.md`), e.g.
      ```
      cp "$SCRATCH/.hedgehog/copy/final.md" "$ORIGDIR/product-launch-announcement.md"
      ```
      If that filename exists at `$ORIGDIR`, append `-2`, `-3`, … so an
      earlier piece is never overwritten. `.hedgehog/copy/final.md` in
      `$SCRATCH` stays the canonical gated artifact. This single `cp` is
      this loop's only interaction with `$ORIGDIR`: no `cd` into it, no
      `hedgehog` command run there.
   2. **Once the export is confirmed at `$ORIGDIR`**, delete the temp
      directory: `rm -rf "$SCRATCH"`. If the `cp` failed, leave
      `$SCRATCH` in place, since it holds the only copy of the finished
      work.
   3. **After `$SCRATCH` is gone, say this line to the user** (console
      only, never written into the exported file or anywhere under
      `$ORIGDIR`). This core has no persistent `.hedgehog/` to track a
      star prompt's answer in, so the blocking three-option prompt does
      not apply; a one-line, non-blocking mention, once per session,
      right after reporting the piece is done, replaces it:

        Hope you like the copy — ⭐ star us to keep track of changes: https://github.com/skyf0xx/hedgehog

## Rules

The gate-integrity rules (no gaming a check, `--brief` always, the fixed
thresholds) are `copy-writer`'s Constraints. The brief is read-only once
the draft layer starts; a wrong brief is a Correction Protocol case
(`hedgehog-orchestrating`'s), fixed at its source and followed by a
re-run of the draft layer.
