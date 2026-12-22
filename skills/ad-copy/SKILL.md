---
name: ad-copy
description: Reference for what scripts/check-copy's Meta ad format contract actually flags and why: the three-field structure, Meta's hard character limits, the 125-character "See more" fold, button-label headlines, missing CTAs, and the unqualified claims that get ad accounts suspended. Read this to understand a `format/*` violation on `--format ad` before revising against it, and for the craft of writing toward the contract, not to hand-grade a draft in place of running the script.
---

# Ad copy

> Adapted from the `ad-copy` skill by Rob Palmer
> (https://github.com/robpalmer99/claude-code-copywriting-skills),
> used under CC BY 4.0.

`scripts/check-copy/rules/formats/ad.mjs` is the actual gate for this
format, and this skill explains what it checks and why. Invoke it as:

```
node scripts/check-copy/index.mjs <file> --format ad
```

## The input shape the gate expects

A draft names its fields as markdown sections:

```
## Primary text
...

## Headline
...

## Description
...
```

The section lookup accepts aliases, so `## Body` or `## Ad copy`
resolves to primary text, `## Title` to headline, and
`## Link description` to description. A draft with no sections at all
is read as primary text alone, which means a one-field hook brainstorm
still gets checked rather than passing silently. As soon as the draft
has any sections, though, one of them has to be primary text.

## What the gate checks

- **`format/missing-field`** (error). The draft has sections but none
  of them is primary text, the field that carries the sell.
- **`format/primary-text-length`** (error). Primary text over Meta's
  2200-character maximum (the platform rejects past it).
- **`format/weak-hook`** (warning). Primary text runs past the
  125-character "See more" fold mid-thought. The rule only fires when
  the visible slice fails to end cleanly: it passes if the first 125
  characters close on `.`, `!`, `?`, or `:`, or if a line break falls
  inside them.
- **`format/missing-cta`** (error). No call to action in the primary
  text. The check looks for an imperative verb (click, tap, get, grab,
  start, try, book, claim, download, watch, see, join, order, shop,
  learn), or a friction-reducing offer word in the description (free,
  no credit card, instant).
- **`format/headline-length`** fires twice over. Past Meta's
  40-character maximum it is an **error** (platform rejection). Past 27
  characters it is a **warning** (mobile truncation, a tradeoff a writer
  can accept).
- **`format/weak-headline`** (error). The headline is a button label
  rather than a second hook. The list is exact: "learn more", "click
  here", "check this out", "find out more", "read more", "see more",
  "shop now", "sign up", "get started", "discover more", "act now".
  Meta already renders a CTA button; the headline is the second hook.
- **`format/description-length`** (error). Description over Meta's
  30-character maximum. Platform rejection again.
- **`format/unqualified-claim`** (error, one per match). Guaranteed
  outcomes ("guaranteed you'll", "guarantee to"), absolute risk-free
  promises ("100% risk-free", "completely guaranteed"), "zero risk",
  "results are typical", make-money-fast, get-rich-quick, "no effort
  required", cure claims ("cures your"), and specific weight-loss
  claims ("lose 30 lbs"). They are errors because ad networks suspend
  accounts over them, and Meta's appeal process is slow. Qualify the
  claim (name the study, the timeframe, the person) or cut it. The check
  runs across the whole draft, headline and description included.
- **`format/missing-proof`** (warning). Primary text over 200
  characters with no digit anywhere in it and no attribution verb
  (said, says, told, according to). A number, a named source, or a
  timeframe satisfies it.

## The three fields and what each one does

Meta renders three text fields around the creative, and each has a
different job.

**Primary text** sits above the creative, capped at 2200 characters,
with roughly the first 125 visible before "See more". This is the main
sell. Treat those first 125 characters as a headline in their own
right.

**Headline** sits below the creative, capped at 40 characters, with
mobile truncating around 27. Use it for a second hook carrying a
specific benefit. Compare "Learn more" against "The 7-second
morning fix", "Why diets fail after 40", or "23 lbs in 8 weeks". The
last three each promise something particular and open a question.

**Description** sits below the headline, capped at 30 characters, and
is often hidden entirely on mobile, so load-bearing information does
not belong in it. Use it for friction reduction: "Free shipping", "No credit card
needed", "2-minute read".

Placement changes what survives. In Feed the primary text shows with
125 visible and the headline shows. In Stories and Reels the primary
text is truncated heavily and the headline may not appear at all. In
the right column the primary text is hidden and only a truncated
headline shows. Write so the ad still works when the fields you cannot
count on disappear.

## Structuring primary text for the fold

For most impressions the first 125 characters are the entire ad. What
follows is read only by people who chose to expand, and that expansion
click is itself a micro-conversion: anyone who taps "See more" is
already engaged.

```
[Hook: first 125 characters. Land a complete thought or an open loop.]
                                           <- the "See more" break
[Expand: agitate the problem, tease the mechanism, drop proof.]
[CTA: name the next step.]
```

A sentence sliced through its middle at character 125 gives the reader
a fragment with no reason to expand. Satisfy `format/weak-hook` by
ending a sentence before the fold or putting a line break inside the
first 125 characters. Line breaks also buy white space on a phone. One
or two emoji can break the visual pattern; more reads as noise.

## Schwartz's five levels of awareness

Open [references/awareness-and-funnel.md](references/awareness-and-funnel.md) when the brief does not say how much the audience already knows.

## Funnel position and the sell-the-click decision

Open [references/awareness-and-funnel.md](references/awareness-and-funnel.md) when deciding between selling in the ad and selling the click.

## Hooks

Open [references/hooks.md](references/hooks.md) when choosing or writing the hook of the primary text.

## The WHY / WHAT / HOW structure

A fill-in-the-blank spine for primary text, from Alen Sultanic.

**WHY (the problem).** Open with curiosity or a contrarian claim, name
the problem, agitate it.

> "Why does ____ matter more than ____ after ____?"
> "Experts are calling it the '____'. But that's not what it is."
> "It hits from all sides: ____ stress, ____ stress, ____ stress."

**WHAT (the mechanism).** Pivot to how the solution works, and tease it
without giving it away.

> "There's another way, one that focuses on ____ instead of ____."
> "Using this approach, 12,000 people have ____ in under ____."

**HOW (the product and CTA).** Reveal exactly enough to make the click
the obvious next move.

> "Tap below to see how ____ works for ____."

Write the CTA as a benefit the reader gets by clicking, with an
imperative verb so `format/missing-cta` can see it.

## Proof, credibility, and the "So what?" chain

Every claim in an ad needs support, and short-form forces that support
to be compressed. What counts:

- **Specific numbers.** "47,312 customers" over "thousands of
  customers".
- **Named results.** "Sarah lost 23 lbs" over "our customers love it".
- **Timeframes.** "in 8 weeks" over "fast results".
- **Authority.** A named publication, institution, or study.
- **Visual proof.** Before and after, screenshots, a demo.
- **Social proof.** User counts, review ratings, waitlist numbers.

`format/missing-proof` is a crude proxy: passing it is the floor, not
proof.

The **"So what?" chain** converts a feature into the line the ad
actually runs. Ask "so what?" until you hit something emotional or
financial.

> Feature: fast database.
> So what? Queries return in milliseconds.
> So what? Users stop bouncing and revenue stops leaking.
> So what? You stop waking up at 3am worrying about churn.

Three levels down is where the copy lives. Write "close your laptop at
5pm instead of 9pm" rather than "saves 4 hours a week".

## UGC and video scripts

Open [references/ugc-and-video-scripts.md](references/ugc-and-video-scripts.md) when the ad is a short-form video or UGC script.

## Testing and variation

Any ad request should produce three to five variations, each labelled
with its angle, because the point of an ad is to find out which angle
wins rather than to guess correctly the first time. The default set:

```
## Variation 1: curiosity hook
### Primary text
### Headline
### Description

## Variation 2: contrarian hook
...

## Variation 3: social proof hook
...
```

Run the gate on each variation file. A variation that fails on a
headline length or an unqualified claim is not a variation, it is a
rejected ad.

Test in order of impact: hooks first (the same ad body with five to ten
different openings), then images and thumbnails, then caption length
(short click-sellers against long story-sellers), then video length,
then the copy angle. The pattern that works: a control creative runs
continuously while new hooks are tested against it, and a hook that
wins becomes the new control.

## Voice and anti-patterns

**Ad clichés to cut.** "Click the link in my bio", "you won't
believe", "take your X to the next level", "are you ready to".

**Hedging verbs.** Clayton Makepeace's rule: can, could, should, might,
may, ought to. Say what the product will do.

**Structural tells.** Every bullet opening the same way, grammar so
clean it reads as written rather than spoken, and too many headings for
the length.

Read the ad aloud before delivering it. Makepeace's tingle factor: the
chain from the first line to the click breaks wherever the reader gets
bored, stops believing you, or loses the thread. Where the reading goes
flat is where you rewrite.

Last pass before delivery, checking things the gate cannot see:

1. Does the first line stop the scroll?
2. Is every claim attached to a specific number or proof point?
3. Does it sound like a person talking?
4. Is there an open loop pulling toward the click?
5. Is it about the reader's transformation or about your product?
6. Does the rhythm alternate between punchy and breathing room?
7. Is the CTA benefit-driven rather than a bare command?

## When a violation looks wrong

The length rules and `format/weak-headline` encode what the platform
does and are close to unarguable.

`format/missing-cta` matches a verb list, so "Your seat is waiting"
fires it. That is usually the rule being right: an ad that never names
the next step in plain words asks the reader to infer it.

`format/unqualified-claim` fires on a substantiated claim as readily as
on a made-up one, because the regex cannot see evidence. A real clinical
result still needs the qualification added before it ships.

A flag that does not fit the brief (a B2B register the reading-ease
floor penalizes, a regulated category whose required disclaimer trips a
prose rule) signals a register mismatch with the default contract.
Raise it to the user.
