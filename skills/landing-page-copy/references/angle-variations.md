# Landing page copy: angle variations from one source

Reference for the `landing-page-copy` skill, which explains the short bridge-page format contract that `node scripts/check-copy/index.mjs <file> --format landing-page` gates on. Use it when the brief asks for more than one version of the page.

## Angle variations from one source

The fastest route to bridge page copy is extraction rather than
invention. Pull the discovery, the mechanism, the authority figure, the
proof numbers, and the pain points out of the offer's existing
material, then organize them into the three-paragraph framework.

Ship two or three variations testing different angles against the same
source, and label each one so it can be tested cleanly:

```
## Variation 1: authority discovery

### Headline
[authority plus mechanism plus benefit]

### Body
[paragraph 1: discovery]

[paragraph 2: proof]

[paragraph 3: CTA]

### CTA button text
[button text]
```

Angles worth putting into rotation:

- **Authority discovery**: open on the researcher or the institution.
- **Proof first**: open on the number of people already getting
  results.
- **Story**: open on one named person's transformation.
- **Mechanism mystery**: open on the "nothing to do with" elimination.
- **Visceral problem**: open on a vivid picture of the root cause.

Each variation is a separate file and gets its own gate run.
