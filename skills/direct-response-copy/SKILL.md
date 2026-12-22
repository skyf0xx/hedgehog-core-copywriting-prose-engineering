---
name: direct-response-copy
description: Reference for what scripts/check-copy's long-form direct-response format contract actually flags and why: missing CTA, missing specificity, vague benefit claims, missing proof, unqualified claims. Plus the headline, opening, curiosity, flow and framework craft that writing toward that contract depends on. Read this to understand a `format/*` violation before revising against it. It is not a way to hand-grade a sales page in place of running the script.
---

# Direct response copy

> Adapted from the `direct-response-copy` skill by Rob Palmer
> (https://github.com/robpalmer99/claude-code-copywriting-skills),
> used under CC BY 4.0.

`scripts/check-copy/rules/formats/direct-response.mjs` is the actual
gate for this format. This skill explains what it checks, why each
check exists, and what craft produces copy that clears it on the first
pass instead of the fourth. Reading this list is never a substitute for
running the script. A sales page ships because the process exited 0.
An agent reading it back to itself and liking it is a different thing.

Invoke the gate on this format with:

```
node scripts/check-copy/index.mjs <file> --format direct-response
```

## Scope

This format covers LONG-FORM persuasive copy whose job is a measurable
action from the reader: sales pages, VSL and TSL scripts, email copy,
headlines, and the CTAs that close them. Two neighbours are deliberately
out of scope. A short bridge page, where the constraint is compression
rather than sustained persuasion, belongs to `landing-page-copy` and its
`--format landing-page` contract. Meta ad copy, where character caps and
platform policy do most of the enforcing, belongs to `ad-copy` and
`--format ad`. A single post on X belongs to `tweet-copy`. Pick the
format that matches where the copy ships, because each module checks a
different thing.

## What the gate checks

Five rules fire from the direct-response module. Four are errors and one
is a warning, which tells you what the format is strict about: making a
specific claim, and asking for the action.

- **`format/missing-cta`** (error). No call-to-action verb appears
  anywhere in the body. The pattern looks for the verbs that actually
  ask: click, tap, call, order, buy, get, grab, start, try, book, claim,
  download, join, subscribe, reply, register, reserve. Direct response
  is *defined* by asking for a specific action; copy that describes an
  offer and then trails off is brand copy wearing a sales page's
  clothes. Name the action.
- **`format/missing-specificity`** (error). Copy running over 100 words
  with no number anywhere in it: no price, no timeframe, no result, no
  count. This is an error rather than a warning because specificity *is*
  the discipline. Every other rule in this module can be argued against
  from some register or another, but unquantified copy has no mechanism
  by which it could persuade. "Cleans almost all bacteria" and "cleans
  99.6% of bacteria" are the same claim; only one of them is believed.
  A page with zero numbers is asserting things it never grounds, and no
  amount of rhythm fixes that. Warning severity would let it ship.
- **`format/vague-benefit`** (error). Nine phrases that occupy the slot
  where a concrete outcome belongs. Four are self-flattery with no
  referent: `best-in-class`, `world-class`, `state-of-the-art`,
  `industry-leading`. Two duck the question of who the product is for:
  `businesses of all sizes`, `achieve your goals`. Three are stock
  aspiration filler: the "next level" escalator, the "potential" one
  about to be released, and the "new heights" one about to be reached.
  The module's `VAGUE_BENEFITS` array carries the exact patterns; read
  it there rather than trusting this paraphrase. Each fires per
  occurrence with a sentence-grain excerpt. These are not weak words to
  be strengthened. They are placeholders that were never filled in, and
  the fix is always the same shape: put the concrete outcome and the
  number behind it into the slot.
- **`format/missing-proof`** (warning). Copy over 150 words with no
  testimonial, named source, quoted result, or cited study. The check
  looks for attribution verbs (said, says, told, according to), the
  words study, survey, customers, clients, users, or any quoted run of
  20 or more characters. Proof carries the middle of long-form copy.
  A specific claim with nothing behind it is still just a claim, and
  past a certain length the reader has had time to notice. This is a
  warning because a genuinely short offer email can be honest without a
  testimonial block; weigh it against the brief rather than padding a
  quote in to silence it.
- **`format/unqualified-claim`** (error). The shared claims list, run
  on this format because the legal exposure here is real. It fires on
  guaranteed outcomes ("guaranteed you'll", "guarantee to"), absolute
  risk-free promises ("100% risk-free", "completely guaranteed"),
  "zero risk", results presented as typical, make-money-fast,
  get-rich-quick, no-effort-required framings, cure claims ("cures
  your", "cures any"), and specific weight-loss claims ("lose 30 lbs").
  Ad networks suspend accounts over these and regulators fine over
  them. Qualify the claim or cut it. Note that this same list runs on
  `--format ad`, so a claim that fails here fails there too.

## What this module deliberately does not do

The universal contracts always run. `tells-detector` and
`prose-quality` fire on direct-response copy exactly as they fire on
everything else, and this module never relaxes them. No copy type is
licensed to sound more like an LLM because of where it ships.

That matters here more than in the other formats, because direct
response legitimately uses devices that look like defects from a
distance. Short punchy fragments are a rhythm tool in this tradition.
So are repeated openers across consecutive lines. Sentence-length
variance runs wide on purpose. The module's answer is not to loosen
`prose/*` for this format, but to add the two checks those rules cannot
make: whether the copy is concrete, and whether it closes.

So when a genuine rhythm device trips a universal rule, that is raised
to the user, per the closing section below. It is never silently worked
around, and it is never used as a reason to reword until one regex
stops matching while the underlying prose stays the same.

## The core principle

Good direct response sounds like a person who figured something out and
wants to tell you about it. A marketing team sounds like something else,
and so does a guru.

Write as though you are explaining something to a smart friend who is
skeptical but curious. Back every claim with a specific. Make the
transformation something the reader can picture. Everything below is
mechanics in service of that.

## Headlines

Open [references/headlines-and-openings.md](references/headlines-and-openings.md) when writing or revising a headline.

## Opening lines

Open [references/headlines-and-openings.md](references/headlines-and-openings.md) when writing or revising the first lines of the page.

## Curiosity gaps and open loops

Open [references/body-craft.md](references/body-craft.md) when the copy needs a pull from one section to the next.

## Flow: the slippery slide

Open [references/body-craft.md](references/body-craft.md) when the page loses momentum between sections.

## Pain quantification

Open [references/body-craft.md](references/body-craft.md) when writing or revising the problem section.

## The "So what?" chain

Open [references/body-craft.md](references/body-craft.md) when a claim reads as a feature with no consequence.

## Rhythm and alternation

This is where generated copy most often gives itself away. It comes out
either all choppy fragments or all flowing paragraphs. Real writing
alternates.

Short sentence. Impact. Then a longer one that breathes, adds the
context, and sounds like an actual person talking.

Two working examples of the poles. The punchy register: "Customers do
NOT buy code. Customers buy a life transformation." Declarative,
repeated structure, no ornament. The conversational register: "Once
upon a time, you had a job. You traded hours for dollars, clocked in
and out, and waited for the weekend. Your skills were confined to a
cubicle and your ambitions to an annual review and a 4% raise." Longer,
built on parallel structure.

Both work. The craft is knowing when to punch and when to breathe. The
shape to repeat: hook (short, sharp), expand (breathe, add context),
land it (a kicker that punctuates).

## The founder story

Almost every high-converting creator page carries a first-person story.
The shape is humble origins, struggle, discovery, success, offer, and
the arc underneath it is vulnerability, then credibility, then shared
journey.

When writing for a founder, get their actual story. This is not
optional decoration. On most pages it is the single highest-trust
element, and it cannot be invented on their behalf.

## Testimonials

"Great product!" carries no persuasive weight at all. Structure a
testimonial as a miniature case study: before state, action taken,
specific outcome, timeframe, emotional reaction.

- "I shipped in 6 days as a noob coder. It would have taken me months.
  I wanna cry 🥲"
- "I managed to exit and sell for 5 figures in a few weeks. Best
  investment I've made in so long."
- "We were able to buy our first business within 4 months of joining."

The specifics do all of it. "4 months" is believable. "Helped me
succeed" is not. This is also the material that answers
`format/missing-proof`, and it only counts if the quote is real.

## Disqualification

Telling some readers they are not a fit feels backwards and converts
anyway:

> You're a good fit for this if:
> ✅ You know this is a tool, and you'll need to use it
> ✅ You're willing to reassess your existing ideas
>
> You're NOT a good fit if:
> ❌ You equate success with just buying a course
> ❌ You're not willing to do the unsexy work required

It flips the frame from "please buy" to "prove you're a fit", which is
the velvet-rope effect. It also pre-filters the customers most likely
to ask for a refund.

## CTAs

Weak CTAs command an action. Strong CTAs describe what the reader gets
by taking it.

| Weak | Strong |
| --- | --- |
| "Sign Up" | "Get ShipFast" |
| "Learn More" | "See the exact template I used" |
| "Subscribe" | "Send me the first lesson free" |
| "Buy Now" | "Start building" |

Underneath the button, add friction reducers on the pattern of risk
reversal, then social proof, then speed: "$199 once. Join 2,600+
marketers. 2 minutes to install."

Note that both columns satisfy `format/missing-cta`, since the rule only
asks whether an action verb is present at all. Clearing the rule is the
floor. The right column is the job.

## Internet-native voice markers

Signals that a person wrote this rather than a marketing department:

- Revenue transparency, meaning specific numbers a corporate reviewer
  would soften
- Honest limitations, naming what the product does badly
- Strategic emoji, used sparingly and on purpose
- In-group language, the words the audience already uses with each
  other

## The full sequence

Building a complete long-form page, in order: hook (outcome headline
with a specific number or timeframe), problem (quantify the pain),
agitate (a scenario or story that makes it vivid), credibility (founder
story, authority, proof numbers), solution (what it does, framed as
transformation), proof (testimonials with specific outcomes),
objections (an FAQ or a fit/not-fit block), offer (pricing with value
justification), urgency (only where it is real), and a final CTA with
friction reducers beneath it.

## Video scripts

Open [references/video-scripts.md](references/video-scripts.md) when the deliverable is a VSL, TSL, or video ad script.

## Classic frameworks

Open [references/classic-frameworks.md](references/classic-frameworks.md) when the brief names a framework or the page needs a structural skeleton.

## Before you run the gate

Read it aloud, then ask:

1. Does this sound like a person talking, or like someone "writing
   copy"?
2. Would I say this to a friend?
3. Is every claim backed by a specific number or a named proof?
4. Does the rhythm alternate between punch and breath?
5. Is it about the reader's transformation, or about my product?
6. Are there open loops pulling forward, and does each one close?
7. Does the ending carry momentum into the action?

Then run the script, because that list is judgment and the script is the
gate.

## When a violation looks wrong

Direct response owns devices that resemble defects. A deliberate
fragment run trips sentence-level prose checks. A repeated opener used
as anaphora across four lines looks like the structural monotony
`prose/low-burstiness` exists to catch. A page-level rhythm built on
triplets meets `tells/rule-of-three-density`.

When a device is genuinely load-bearing and a universal rule fires on
it, that is a mismatch between the brief's register and this core's
default general-audience contract. Raise it to the user per
`hedgehog-copywriting-loop`'s rule on extending the contract. Do not
reword until the regex stops matching while the prose underneath is
unchanged, and do not treat a format module as license to relax
`tells/*` or `prose/*`, because it never does.

The error-severity format rules are a different case, and none of them
have this escape hatch. Copy with no action verb is not direct response.
Copy with no number is not making a claim anyone can check. A vague
benefit phrase is an empty slot. An unqualified claim is legal exposure.
Fix those at the root.
