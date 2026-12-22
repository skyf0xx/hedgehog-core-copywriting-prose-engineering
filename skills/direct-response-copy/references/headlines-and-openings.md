# Direct response: headlines and opening lines

Craft reference for the `direct-response-copy` skill, which explains the long-form direct-response format contract that `node scripts/check-copy/index.mjs <file> --format direct-response` gates on. Use it when writing or revising a headline or the opening lines of a long-form page.

## Headlines

The headline does most of the work. Caples measured one headline
outpulling another by 19.5x on the same product and the same offer.
Ogilvy's number: on average five times as many people read the headline
as read the body.

**The master formula:** action verb, plus specific outcome, plus a
timeframe or a contrast.

- "Ship your startup in days, not weeks"
- "Save 4 hours per person every single week"
- "Build a $10K/month business in 90 days"

The contrast form ("days, not weeks") builds a before and after inside
six words.

**The story headline.** Caples again, with the most famous ad headline
ever written: "They Laughed When I Sat Down at the Piano... But When I
Started to Play!" That is a complete story in fifteen words.
Embarrassment, then triumph. The pattern: "They [doubted] when I
[action]... But when I [result]..."

**The specificity headline.** Ogilvy's Rolls-Royce line: "At 60 miles an
hour, the loudest noise in this new Rolls-Royce comes from the electric
clock." It never says "quiet car". The reader reaches that conclusion
alone, which is why it holds. The pattern: a specific number or metric,
plus an unexpected comparison or detail.

**The question headline.** "Do You Make These Mistakes in English?" ran
for forty years. The reader thinks "what mistakes?" and self-selects.
The pattern: "Do you [common struggle]?" or "What if you could
[desirable outcome]?"

**The transformation headline.** "From Broke Musician to $100K/Year
Music Teacher." Before and after in one line, with the reader placing
themselves in the before. The pattern: "From [bad state] to [good
state]".

**Why headlines fail:** reaching for clever instead of clear; forgetting
the reader's self-interest; vague claims where a specific belongs (this
is what `format/vague-benefit` catches); and telling the whole story so
that nothing is left to discover.

Caples' working advice was to write at least five headlines. One of
them will beat the others by somewhere between 2x and 10x, and it will
not be the one you expected.

## Opening lines

The first sentence has exactly one job: earn the second sentence.

- **Direct challenge.** "You've been using Claude wrong." Stops the
  scroll, creates tension, self-selects readers who suspect it might be
  true.
- **Story.** "Last Tuesday, I opened my laptop and saw a number I
  couldn't believe: $47,329 in one day." The reader is inside the scene
  before noticing this is sales copy.
- **Confession.** "I'll be honest with you. I almost gave up on this
  business three times." Vulnerability disarms skepticism.
- **Specific result.** "In 9 months, we did $400k+ on a vibe-coded
  website using these exact methods." Numbers buy credibility, and the
  reader wants the how.
- **Question.** "Have you ever stared at a blank page, knowing you need
  to write something that sells... and just froze?" If the question
  matches their reality, they are already reading.
- **The short sentence.** Sugarman's approach: "It's simple." "Here's
  the truth." "This works." Near-zero friction to begin. They are in
  paragraph two before deciding to be.

**Openings to avoid:** the pace-of-the-modern-world scene-setter, the
"are you ready to" question with a stock aspiration attached, the
greeting that welcomes the reader and thanks them for arriving, the
table of contents that announces what this article will teach, and the
invitation to dive in. These are generic enough to head any document
about anything, which is the problem. Several of them also trip
`tells/banned-phrase` or `format/vague-benefit` outright, so they fail
the gate as well as the reader.
