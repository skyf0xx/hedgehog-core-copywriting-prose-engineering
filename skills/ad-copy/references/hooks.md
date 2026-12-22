# Ad copy: hooks

Craft reference for the `ad-copy` skill, which explains the Meta ad format contract that `node scripts/check-copy/index.mjs <file> --format ad` gates on. Use it when choosing or writing the opening hook of an ad.

## Hooks

The hook is the biggest single lever in ad performance, which is why it
is also the thing to test most.

| Type | Shape | Use when |
|---|---|---|
| Curiosity | "There's a reason [the usual source] won't mention [the topic]" | Cold, unaware |
| Contrarian | "Everything you've been told about X is wrong" | Problem-aware, skeptical |
| Social proof | "Over [count from the brief] [audience] have tried [named method]" | Solution-aware and up |
| Story | "Last [month] I [real starting situation from the brief] and [what was said]" | Cold, emotional markets |
| Demographic callout | "Attention men over 50 who..." | Cold, tightly targeted |
| Result | "I [real result from the brief] in [timeframe] without [real tradeoff avoided]" | Warm, retargeting |
| Pattern interrupt | "Stop scrolling. This actually matters." | Cold, saturated markets |
| Fascinating fact | "Your liver processes 500+ chemicals before breakfast" | Unaware, education-first |

Hook rules:

- Every figure, person, and result in a hook comes from the brief or its
  source material; the bracketed slots above are filled from there, never
  invented.
- The first line of text (or the first three seconds of video) has to
  arrest attention on its own.
- Keep the curiosity fragmented and open-ended. A complete fascination
  closes the loop and removes the reason to click.
- Be specific. "47,312 women" outperforms "thousands of women" because
  the odd number reads as counted rather than claimed.
- Hint at what the reader will discover without revealing it.
- Say what it is not to intensify what it is. Rule out a diet, then a
  pill, then exercise, and the reader leans in on what is left.
- A winning hook can run for months. Keep testing new ones against it.

### The curiosity toolbox

**Open loops** create an information gap that only a click closes.
"I tested 47 headlines. One pattern beat everything else by 3x."
The reader now wants to know which pattern.

**Tangible curiosity** makes the gap concrete. "Discover the secret to
weight loss" is vague enough to ignore. "Discover the 7-second morning
trick that targets the fat cells your body forgot about" names a
duration, a time of day, and a mechanism, so there is something
specific to be curious about.

**Bucket brigades** are transitions that pull the reader forward: "But
here's the thing...", "Here's what I discovered...", "This is where it
gets interesting...", "Wait, it gets better...", "Now here's what
nobody tells you...". Use two or three per ad. Ending every paragraph
on a bridge gets tiresome fast.

### Intrigue intensifiers

- **Say what it is not.** "It isn't a diet. It isn't a supplement.
  It isn't exercise. It isn't willpower."
- **Say where it is not.** "You won't find it in any store, any
  pharmacy, any website."
- **Drop a specific hint.** "It's 150 million years old." "It's smaller
  than a nickel." "It grows only above 12,000 feet in the Andes."
- **Anchor to authority.** A named institution, a named study, a named
  publication. Vague attribution of the "some researchers reckon" kind
  is banned outright by `tells/banned-phrase`, so name the source or
  drop the claim.

The mechanism itself is what makes the solution different from
everything the reader already tried. Strong mechanisms are credible
(backed by the most authoritative source available), rare or hard to
find, small and specific (a "7-second trick" beats a "20-minute
routine"), and low-effort to apply.
