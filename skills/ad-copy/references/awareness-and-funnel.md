# Ad copy: awareness levels and funnel position

Craft reference for the `ad-copy` skill, which explains the Meta ad format contract that `node scripts/check-copy/index.mjs <file> --format ad` gates on. Use it when deciding angle, length, and landing point for an audience.

## Schwartz's five levels of awareness

Eugene Schwartz's model decides the headline, the copy length, the
angle, and where the click should land. The rule underneath is that
the less the reader already knows, the longer and more indirect the
copy has to be.

| Level | Lead with | Length | Send to |
|---|---|---|---|
| Unaware | Identity or emotion, not the problem | Long, educational | Advertorial |
| Problem-aware | Name the pain vividly, tease a mechanism | Medium-long | Long-form sales page or advertorial |
| Solution-aware | Differentiate your mechanism | Medium | Sales page or long product page |
| Product-aware | Handle objections, add proof | Short-medium | Product page |
| Most-aware | Lead with the deal | Short | Checkout or offer page |

An unaware reader has no idea a problem exists, so an ad that opens
with the product is answering a question they have not asked. A
most-aware reader already knows the product and is waiting on a reason
to act now, so an ad that opens with education wastes their patience.
Both failures look identical in the report (a clean pass) and different
in the results, which is why the gate cannot catch them and you have
to.

## Funnel position and the sell-the-click decision

Funnel position is a separate axis from awareness. Cold traffic knows
nothing about you, so lead with problem or curiosity and expect to
educate. Warm traffic has seen you before, so go more direct and lean
on the mechanism. Retargeting has already visited the page, so handle
objections, bring social proof, and add urgency.

The larger strategic call is what the ad itself is for.

**Sell the click.** A short caption, a curiosity-driven image or video,
minimal information revealed. The ad's only job is the click; the page
it lands on does the selling. Best for unaware and problem-aware
audiences, products that need explaining, and high-ticket offers.

**Sell the solution.** A longer video with education, visual demos, and
proof. The ad does most of the selling and the page only has to close.
Best for solution-aware audiences and up, simple or visual products,
and lower price points.

One rule connects the two: showing the product in the ad makes the
viewer product-aware. Sending a product-aware viewer to a page written
for someone who has never heard of the product wastes the awareness you
just created. Send them to a product or offer page instead. Large
advertisers commonly run both strategies at once against different
audiences.

Where the click lands is a separate contract with its own gate. See
`landing-page-copy` for short-form pages and `direct-response-copy` for
long-form sales pages.
