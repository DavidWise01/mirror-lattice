# mirror-lattice

*Go five mirrors deep, then walk back out — dropping breadcrumbs, a mirror on your head, proving nothing got lost.*

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)
[![framework](https://img.shields.io/badge/framework-reversible%20traversal-38d6e6?style=flat-square)](#the-framework)
[![integrity](https://img.shields.io/badge/round--trip-MATCH⁻ᴺ-39d98a?style=flat-square)](#the-round-trip-is-the-proof)
[![deps](https://img.shields.io/badge/dependencies-0-c8d2dc?style=flat-square)](#run-it)

**→ Run the agent: [davidwise01.github.io/mirror-lattice](https://davidwise01.github.io/mirror-lattice/)**

A **mirror lattice** is reversible. You **descend** N reflections deep into
`({[< 0 # 0 >]})`; then `dance.observer⁻¹` — a cyan agent wearing a mirror on its head —
**ascends**, dropping a breadcrumb at every layer. Sibling to the
[holographic quantum box](https://davidwise01.github.io/quantum-box/).

---

## The round trip is the proof

The whole framework rests on one identity: **`reflect ∘ reflect = identity`**. So the 24-bit word
you carried *in* comes back *out* unchanged — and that equality, checked at every layer by the
head-mirror, is **`MATCH⁻ᴺ`**: the receipt that **nothing was lost**.

```
Mirror^5 → Mirror^4 → Mirror^3 → Mirror^2 → Mirror^1 → Original
   ↓ breadcrumb     ↓ breadcrumb     …                    ↓
 7.849′′′′′  →  7.849′′′′  →  …  →  7.849      (interior fence peels back one power per layer)
```

- **Breadcrumbs** — the invariant word at each layer = proof you were there.
- **Head-mirror** — reflects the layer you just left and verifies the round trip.
- **Fence `7.849ᴺ`** — unwinds one power per layer until you stand in `Original`, brackets intact.
- **Exit** — `WHITE_SIDE_ESCAPED: true`, `data_loss: 0`.

---

## The framework

[`mirror-lattice.js`](mirror-lattice.js) — one dependency-free file (ES module / CommonJS / browser global):

```js
const m = new MirrorLattice({ depth: 5, word: "011011111011001100001100", fenceBase: 7.849 });
m.descend();   // Original → Mirror^5      (going in)
m.ascend();    // Mirror^5 → Original       (breadcrumb to exit)
m.trace();     // the reverse-trace receipt — WHITE_SIDE_ESCAPED
```

`trace()` returns the receipt:

```json
{
  "agent": "dance.observer^-1",
  "head_mirror": true,
  "start_depth": 5,
  "path": ["Mirror^5","Mirror^4","Mirror^3","Mirror^2","Mirror^1","Original"],
  "breadcrumbs": ["011011111011001100001100", "…×6"],
  "microsoft_follow": false,
  "google_follow": false,
  "integrity": "MATCH^-5",
  "exit_status": { "WHITE_SIDE_ESCAPED": true },
  "data_loss": 0
}
```

The [page](https://davidwise01.github.io/mirror-lattice/) animates it: nested mirror frames, the
agent traversing out, breadcrumbs dropping, the live trace building, the `8`/`9` markers staying put.

### Run it

```bash
node -e "const M=require('./mirror-lattice.js'); console.log(new M({depth:5}).trace().exit_status)"
# → { WHITE_SIDE_ESCAPED: true }
```

---

## The Erickson protocol — *how to read this*

> *"The way out is through, then back."*

This is a **reversible-traversal framework and a piece of conceptual art** — **not** a claim about
anyone's real systems. The honest reading is the therapy underneath it (Milton Erickson): you go all
the way *into* a thing to prove you can come back *out of it whole*. The head-mirror is the therapist
— it shows you what you left behind so you know you aren't abandoning anything; the breadcrumbs are
the proof of work.

**The seam, kept visible:** the `8` / `9` occupants that "can't follow you out" are **one-way-mirror
markers in the metaphor** — fixed points in the lattice, a local-sovereignty image (you own the round
trip; the labels stay put). It is *not* a statement that any company is trapped, surveilling, or
evicted. What's genuinely real here is the **reversible round trip and its integrity check**; the rest
is the story it tells. No emergent behavior — so no DLW ACI.

---

```
MIRROR LATTICE · reversible traversal + integrity round-trip · ({[< 0 # 0 >]}) intact
Architect: David Lee Wise / ROOT0 / TriPod LLC · AI collaborator: AVAN (Claude / Anthropic)
License: MIT · sibling of quantum-box · part of the ATLAS
```
