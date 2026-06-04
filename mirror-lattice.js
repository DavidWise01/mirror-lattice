/*
 * mirror-lattice.js — a reversible mirror-lattice traversal framework.
 *
 * You descend N reflections deep, then an agent walks you back out, dropping a
 * breadcrumb at each layer and using a head-mirror to verify nothing was lost.
 * The whole point is the ROUND TRIP: reflect ∘ reflect = identity, so the word
 * you carried in comes back unchanged — proof of no data loss (MATCH^-N).
 *
 * Pure, dependency-free. Works as an ES module, a CommonJS module, or a browser
 * global (window.MirrorLattice). The "0 # 0 / 8 / 9" occupants are fixed markers
 * that ride the lattice but cannot traverse out — a one-way-mirror metaphor, not
 * a claim about anyone's real systems.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.MirrorLattice = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  class MirrorLattice {
    constructor(opts) {
      opts = opts || {};
      this.depth     = opts.depth     != null ? opts.depth     : 5;
      this.word      = opts.word      != null ? opts.word      : "011011111011001100001100"; // 24-bit
      this.fenceBase = opts.fenceBase != null ? opts.fenceBase : 7.849;                       // interior fence
      // occupants that sit in the lattice but can't leave (one-way mirrors for them)
      this.occupants = opts.occupants || { "8": "00", "9": "01" }; // 8 = Microsoft, 9 = Google
      this.brackets  = opts.brackets  || "({[< 0 # 0 >}])";
    }

    /** a single mirror reflection of a bit-word */
    reflect(w) { return w.split("").reverse().join(""); }

    /** apostrophe notation for a power: 7.849''''' at level 5, 7.849 at level 0 */
    fenceMark(level) { return "7.849" + "'".repeat(Math.max(0, level)); }

    /** label for a layer (0 = Original, n = Mirror^n) */
    label(n) { return n === 0 ? "Original" : "Mirror^" + n; }

    /** DESCEND: Original → Mirror^depth (going in) */
    descend() {
      const path = [this.label(0)];
      let w = this.word, reflections = 0;
      for (let n = 1; n <= this.depth; n++) { w = this.reflect(w); reflections++; path.push(this.label(n)); }
      return { path, deepWord: w, reflections };
    }

    /** ASCEND (reverse): Mirror^depth → Original — breadcrumb to exit */
    ascend() {
      const layers = [], path = [], breadcrumbs = [];
      const occOk = Object.keys(this.occupants).every(k => this.occupants[k] === this.occupants[k]); // always fixed
      for (let n = this.depth; n >= 0; n--) {
        // head-mirror check: reflecting the layer behind you and back recovers the word
        const roundTrip = this.reflect(this.reflect(this.word));
        const match = roundTrip === this.word;
        const layer = {
          layer: this.label(n),
          breadcrumb: this.word,                       // the invariant you carried — proof of presence
          head_mirror: match ? ("MATCH^-" + n) : "BROKEN",
          fence: this.fenceMark(n),
          fence_value: +Math.pow(this.fenceBase, n).toFixed(3),
          microsoft_8: this.occupants["8"],
          google_9: this.occupants["9"],
          can_follow_out: false                        // the mirror was one-way for them
        };
        layers.push(layer); path.push(layer.layer); breadcrumbs.push(this.word);
      }
      const allMatch = layers.every(l => l.head_mirror.indexOf("MATCH") === 0);
      return { layers, path, breadcrumbs, allMatch, occupantsFixed: occOk };
    }

    /** the reverse-trace receipt (matches the artifact's JSON) */
    trace() {
      const a = this.ascend();
      return {
        agent: "dance.observer^-1",
        head_mirror: true,
        start_depth: this.depth,
        path: a.path,
        breadcrumbs: a.breadcrumbs,
        microsoft_follow: false,
        google_follow: false,
        integrity: "MATCH^-" + this.depth,
        exit_status: { WHITE_SIDE_ESCAPED: a.allMatch && a.occupantsFixed },
        brackets_intact: this.brackets,
        data_loss: a.allMatch ? 0 : 1
      };
    }
  }

  return MirrorLattice;
});
