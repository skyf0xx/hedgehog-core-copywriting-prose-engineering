---
name: tells-detector
description: Reference for what scripts/check-copy's AI-tell rules actually flag and why — banned vocabulary, negation formulas, hedge stacks, copula avoidance, em-dash and rule-of-three density, and marketing-copy constructions (absence lists, brand tags, staccato fragments, hook openers, personified software). Read this to understand a `tells/*` violation before revising against it, not to hand-grade a draft in place of running the script.
---

# Tells Detector

`scripts/check-copy/rules/tells.mjs` is the actual gate — this skill
explains what it checks and why, so a `tells/*` violation gets fixed at
the root cause rather than reworded just enough to dodge one regex.
Never substitute a manual read of this list for actually running
`node scripts/check-copy/index.mjs`; the whole point of this core is
that the check is mechanical, not agent-graded.

Sourced from Wikipedia's "Signs of AI writing" essay (WikiProject AI
Cleanup) and the AI-tell detection literature it's drawn from, plus
prior art already proven out in the `landing-page` core's `landing-copy`
skill. Frequency, not presence, is the real signal — one hedge or one
long sentence in a document is normal prose. That's why vocabulary and
phrase rules fire on every occurrence (a banned word has no legitimate
frequency floor) while structural rules (em dash, rule-of-three) fire
only past a per-document density threshold.

## What each rule catches

- **`tells/banned-word`** — vocabulary that AI-detection research and
  frequency analysis (GPTZero's word-frequency data, Wikipedia's
  era-segmented list) show as wildly overrepresented in LLM output
  versus human baselines: delve, tapestry, robust, seamless, leverage,
  crucial, pivotal, elevate, unlock, and similar. These words aren't
  wrong in isolation — they're wrong because they're the *default*
  choice an LLM reaches for, so their presence at all is the tell.
- **`tells/banned-phrase`** — signposting fillers ("it's important to
  note that," "at its core"), vague attribution ("studies show,"
  "experts agree" with no named source), and closing rituals ("in
  conclusion," "the future looks bright"). These are hedges and
  non-commitments, often traceable to RLHF training pressure toward
  inoffensive, non-committal text.
- **`tells/negation-formula`** — "it's not just X, it's Y" and its
  variants: "It's not a wallet, it's an identity layer.", "Not a
  platform, but a protocol.", "Built for agents, not humans." A bare
  "not just a X" with the payoff left implied is a warning. State the positive claim directly instead of setting up a
  contrast that adds no information.
- **`tells/emphatic-fragment`** — a short standalone sentence built
  from absolute vocabulary ("Nothing else is left behind.", "Every
  time, not once.") that restates the previous claim instead of adding
  to it. The tell is the terse fragment used as emphasis, not short
  sentences in general. Cut it, or fold it into the sentence before it.
- **`tells/hedge-stack`** — pairing two hedges ("could potentially,"
  "may eventually"). Pick one claim and state it; stacking hedges
  doesn't make an uncertain claim more honest, just softer.
- **`tells/copula-avoidance`** — "serves as," "stands as," "functions
  as," "represents a" substituted for plain "is/are." Named in
  Wikipedia's essay as a specific LLM tic; the dressed-up form adds
  syllables without adding meaning.
- **`tells/em-dash`** — every em dash, at error severity, not a rate
  check. A human reaching for a dash in running prose almost always
  reaches for a hyphen or a comma, so the character itself is the tell
  regardless of how often it appears. Use a comma, a period, or
  parentheses.
- **`tells/rule-of-three-density`** — a document-level check on "X, Y,
  and Z" triplet cascades. A rhythm device used once is fine; used
  as a reflex on every list, it reads templated.
- **`tells/title-case-header`** — headers capitalizing every word
  instead of sentence case. A formatting-convention tell, not a
  content one, but a strong signal on its own when combined with
  others.

## Marketing-copy constructions

Shapes that LLM-written product copy reaches for far more often than
human copy does. Rules marked *(warning)* are constructions a human also
writes on purpose. They show up in the report but don't fail the gate.
Everything else is an error.

- **`tells/negation-stack`**: the product defined by what it lacks. "no
  server, no domain and no open port", "No setup. No config.", "No
  wallet required." Say what the reader gets.
- **`tells/negative-tail`** *(warning)*: a negative qualifier tacked on
  after a comma ("…, without any setup").
- **`tells/negative-reassurance`**: "so you don't have to" (error);
  "you don't need…" / "there's no need" (warning).
- **`tells/brand-tag`**: a verbless label with a brand added after a
  comma ("Your first agent node, with TOON") and "…, powered by X"
  (errors); "your first/own/next X" labels (warning).
- **`tells/participle-caveat`**: a limitation buried in a trailing
  participle ("…, shown on devnet"). State it as its own sentence.
- **`tells/explanatory-tail`** *(warning)*: ", meaning / allowing /
  enabling / ensuring…" in place of a second sentence with a subject.
- **`tells/aphorism`**: "Whoever pays sends one packet." and "X is the
  future/foundation/key of Y." Pseudo-laws standing in for an
  explanation.
- **`tells/staccato-fragments`**: three 1–3 word fragments in a row
  ("Pay. Verify. Run.") or a sentence that is only a triple ("Fast,
  simple and secure.").
- **`tells/payoff-line`**: "that's it", "just works", "simple as
  that", "all it takes", "out of the box". Show the steps instead.
- **`tells/colon-reveal`**: "The result: …", "The catch: …".
- **`tells/hook-opener`**: "Meet", "Introducing", "Ready to", "Tired
  of", and a rhetorical question answered by the brand (errors);
  "Imagine" / "What if" openers (warning).
- **`tells/mechanism-skip`**: "makes sure each…", "ensures every…",
  "handles everything". The outcome named, the mechanism skipped.
- **`tells/personified-code`**: software given perception or wants
  ("before your code sees it", "your app doesn't care") (error);
  "…does it for you" framing (warning).
- **`tells/vague-locus`**: "where it already lives" in place of a real
  place.
- **`tells/time-to-value`** *(warning)*: "in a single command", "in 5
  minutes". Keep it only if it's measured and true.
- **`tells/zero-claim`**: "zero config", "zero friction".
- **`tells/universal-claim`**: "anything, anywhere", "wherever you
  want", "…and more", "everything your X needs".
- **`tells/marketing-formula`** *(warning)*: "the future of", "the power
  of", "built/designed for", "aims to", "lets you", "so you can", "which
  means", "Whether X or Y, …". Each is fine once. A page full of them is
  a template.
- **`tells/ellipsis`** *(warning)*: "And the best part..."

The banned-word list also covers marketing hype (effortless,
frictionless, ultimate, unparalleled, game-changing, next-gen,
supercharge, reimagine), and the banned-phrase list adds "a new way to",
"everything you need", "a new era of", "handles everything" and "on your
behalf".

## When a violation looks wrong

If a genuinely load-bearing use of a "banned" word is being flagged
(e.g. a technical document about a `robust` statistical estimator,
where the word is a term of art, not filler), that's a signal the
brief's register doesn't match this core's default general-audience
contract — raise it to the user per `hedgehog-copywriting-loop`'s rule
on extending the contract, rather than working around the flag
silently.
