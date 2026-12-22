---
name: landing-page-copy
description: Reference for what scripts/check-copy's landing-page format contract actually flags and why: page length, headline, call to action, proof, wall-of-text paragraphs, unqualified claims. Read this to understand a `format/*` violation on a short-form bridge or pre-sell page before revising against it, not to hand-grade a draft in place of running the script.
---

# Landing page copy

> Adapted from the `landing-page-copy` skill by Rob Palmer
> (https://github.com/robpalmer99/claude-code-copywriting-skills),
> used under CC BY 4.0.

`scripts/check-copy/rules/formats/landing-page.mjs` is the actual gate
for this format. This skill explains what it checks, why, and how to
write a page that clears it on the first pass:

```
node scripts/check-copy/index.mjs <file> --format landing-page
```

## Scope

This format is the short-form landing page: the bridge page or pre-sell
page that sits between an ad and a VSL, video, quiz, or offer. Its one
job is the clickthrough.

A long-form sales page is a different animal with a different contract.
Price, offer stack, guarantee, objection handling, and close all belong
to `direct-response-copy` and its module,
`scripts/check-copy/rules/formats/direct-response.mjs`. If the brief
asks for a page that sells rather than a page that hands off, brief it
there. The `format/page-length` warning below is the gate saying the
same thing.

The traffic arriving here comes from `ad-copy`; read it alongside this
skill when the ad and the page are written together, since message
match (below) decides whether the click survives.

## What the gate checks

- **`format/page-length`** (warning, over 500 words). A bridge page
  that runs long has stopped being a bridge page. The reader came from
  an ad and is deciding in seconds. The message says so directly: past
  500 words it is a sales page and belongs in `direct-response-copy`,
  not trimmed until the number goes green.
- **`format/missing-headline`** (error). No `# ` headline anywhere in
  the file. The page opens with exactly one H1 carrying the promise.
  Ogilvy's count holds: five times as many people read the headline as
  read the body, so a page without one has no top.
- **`format/headline-length`** (warning, over 90 characters). Ninety characters is roughly two mobile lines.
- **`format/missing-cta`** (error). No call-to-action verb anywhere in
  the body. The module scans for `click`, `tap`, `watch`, `get`,
  `grab`, `start`, `try`, `book`, `claim`, `download`, `join`, `order`,
  `continue`, `see how`, `find out`. Name the action and where it leads.
- **`format/missing-proof`** (warning). No digit anywhere in the body
  and no attribution verb (`said`, `says`, `told`, `according to`). A number, a named source, or a timeframe satisfies it.
- **`format/wall-of-text`** (warning, per paragraph over 60 words).
  Headings
  and table rows are exempt; every other paragraph is counted.
- **`format/unqualified-claim`** (error, per match). The shared
  claims check (`ad-copy` lists its patterns), run against the raw text.
  Qualify the claim or cut it; rewording around the pattern while
  keeping the promise leaves the exposure in place.

Three rules are errors and block the gate: `format/missing-headline`,
`format/missing-cta`, and every `format/unqualified-claim` match. The
rest are warnings, real signal weighed against the brief per the
copywriting loop's step 3.

## What this page is, and is not

A short bridge page. Roughly 300 to 500 words in this contract. It
sits between the ad and the destination and hands the visitor across.

It is not a sales page: no price, no offer stack, no checkout. It is
not an advertorial: no long-form editorial. It is not a squeeze page:
no email capture. It is not a product page: no specs, no features, no
mention that a product is for sale at all.

The visitor's mental state on arrival is specific and worth writing
toward. They clicked an ad seconds ago. Three questions are live in
their head: is this legitimate, is this worth my time, and what is
this actually about? The page answers the first two with yes and keeps
the third one open. Curiosity that resolves on the page has nowhere
left to send them.

## The three-paragraph framework

Every winning bridge page carries the same three elements in the same
order. Each can expand to two or three short paragraphs on the page
itself, but the concepts stay fixed.

### Paragraph 1: the discovery (authority plus root cause)

An expert authority has found something new about the problem.

What goes in it:

- A named authority figure (a doctor, a scientist, a researcher) or a
  credible institution, taken only from the brief's source material.
  When the brief names none, leave a marked placeholder and report the
  gap; never invent one.
- A specific novel root cause. The symptom restated does nothing.
- Visceral language that makes the cause feel physical and present.
- A named mechanism that sounds proprietary and particular.

The shape, with placeholders filled only from the brief's source
material:

> [Named institution or expert from the brief] has found [specific
> root cause from the brief], [the mechanism, in concrete terms].

> [Titled source from the brief] reveals a simple [named mechanism]
> that helps [outcome from the brief], and it has nothing to do with
> [the usual fix].

Authority plus specificity plus novelty. The reader's reaction is that
this sounds credible and also different from everything already tried.
Authority patterns that carry weight: a titled expert, a research group
at a named institution, a named individual with geographic specificity.
Every one of them has to exist in the brief or its sources.

### Paragraph 2: social proof (results plus benefits)

Real people are already getting results from this method.

What goes in it:

- A specific count taken from the brief. "257,000 people" beats
  "thousands of people" every time, and it also satisfies `format/missing-proof`.
- Tangible results with a timeframe attached.
- The pain point being resolved, named in the reader's words.
- Optionally a named testimonial with a location.

> [Count from the brief] people have already [habit or action], and
> [result from the brief] keeps coming back the same way.

> [Named customer from the brief] was told there was no fix. [Timeframe
> from the brief] later, [specific result from the brief].

Proof strength runs in a rough order. A named testimonial with a photo,
specific results, and a location sits at the top. Below it, verified
review screenshots, then a case study with numbers and dates, then an
expert endorsement, then media mentions, then an aggregate user count,
then an anonymous testimonial at the bottom. Use the strongest proof
actually available, and match the proof type to the objection the
reader is most likely holding.

### Paragraph 3: the call to action (urgency plus direction)

Clicking the button becomes the only sensible next move.

What goes in it:

- Direct address ("If you or anyone you care about...").
- The problem restated, so the CTA connects back to the pain.
- Urgency drawn from the information rather than from a price.
- One clear action, named plainly.
- Button text carrying the benefit.

> If you or anyone you care about is dealing with high blood sugar,
> watch this 3-minute video before it comes down.

Urgency here cannot come from a discount, because nothing is for sale
on this page. It comes from the information: the video may be pulled,
the industry may get it removed, the reader should watch right now, the
watch itself is short. Three minutes is a low-friction ask, and saying
the runtime out loud lowers it further.

## Message match, ad to page

The page has to read as a continuation of the ad, never as a new
experience. If the ad said "7-second morning trick", the page says
"7-second morning trick" in the same words. Same mechanism name, same
authority figure, same promise, ideally the same opening image. Any
seam between the two reads as a bait-and-switch and the visitor
bounces before the first paragraph finishes.

Write the ad and the page as one unit whenever the brief allows it.
When they were written separately, read them side by side and reconcile
the vocabulary before either goes to the gate.

## The unique mechanism

Open [references/persuasion-devices.md](references/persuasion-devices.md) when the page needs a named mechanism or a mechanism tease.

## The "nothing to do with" pattern

Open [references/persuasion-devices.md](references/persuasion-devices.md) when the root cause is easier to show by elimination.

## Visceral language

Open [references/persuasion-devices.md](references/persuasion-devices.md) when the problem reads as abstract.

## Intrigue intensifiers

Open [references/persuasion-devices.md](references/persuasion-devices.md) when a paragraph needs more pull to the next.

## The 60-second sales hook

Open [references/persuasion-devices.md](references/persuasion-devices.md) when the page leads into a video.

## Headline formulas

Open [references/persuasion-devices.md](references/persuasion-devices.md) when writing or revising the headline.

## Formatting

Mobile is the primary context. Most of this traffic arrives on a phone,
which is the reason `format/wall-of-text` is a real rule and not a
taste preference.

**Mobile first:** two or three sentences per paragraph, a hard
ceiling (sixty words is where the gate complains, and it is generous).
Large type, and tall, high-contrast CTA buttons the thumb cannot miss.

**Desktop:** bold or highlight the discovery, the numbers, and the CTA
line; put color emphasis on the key claim and the button.

**CTA button text:**

Benefit-forward, never generic. "Watch the free video" beats "Click
here". "Watch video now" beats "Submit". Place it directly after the
final paragraph, and repeat it once mid-page on anything past 400
words. Worth testing against each other rather than settling by taste.

## Angle variations from one source

Open [references/angle-variations.md](references/angle-variations.md) when the brief asks for two or three versions to test.

## Voice and anti-patterns

**Sounds like:** a friend urgently passing along something they just
found out. A news report on a breakthrough. Someone genuinely excited
about results they have watched happen. Conversational, quick, a little
breathless.

**Does not sound like:** a sales pitch (nothing is for sale here). An
AI (see `tells-detector`). A medical textbook. Generic marketing
uplift. Over-produced copy that opens on the state of the modern world.

**Words to ban**, beyond the `tells-detector` vocabulary, are this
format's own dead vocabulary the gate cannot see:

- Marketing filler: "are you ready to", "take your X to the next
  level", the fast-paced-world opener, "you won't believe".
- Hedging verbs in the promise: can, could, should, might, may. A
  bridge page states.

**Readability.** Aim below Flesch-Kincaid grade 6 on this format, well
under the general-audience ceiling of 10 that `prose-quality` enforces.
Short sentences, plain words. A page a twelve-year-old would stumble
over is a page that loses cold traffic.

**The read-aloud test.** If the draft sounds like someone telling a
friend what they just found out, it works. If it sounds like copy,
rewrite it.

## When a violation looks wrong

A brief that needs more than 500 words, or the absolute phrasing the
claims list catches, usually means a sales page filed under the wrong
format. Rebrief it as `direct-response`; otherwise raise the mismatch to
the user. Rewording only to dodge a regex leaves the flagged thing in
the copy.
