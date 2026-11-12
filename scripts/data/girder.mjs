// Girder: the public rebuild of BIM coordination tooling (github.com/Yeezy2277/bim-clash-viewer).
// Deep dives: the clearance engine, the review queue, a real bug, and how it would scale.
export const girder = [
  {
    slug: "girder-clearance", topic: "my-repos", kind: "repo", difficulty: "medium",
    prompt: "Girder reports hard and clearance clashes. How does the engine tell them apart?",
    tags: ["girder", "geometry", "bim"],
    shortAnswer: "Every element is an axis-aligned box. If the boxes overlap by more than a small tolerance, it's a hard clash and the overlap volume is the severity. If they don't touch, the engine computes the shortest gap between the boxes; a gap under the required clearance (100, 150 or 200 mm around MEP) is a clearance clash. Hard clashes sort first by volume, then clearance clashes from the tightest gap.",
    answer: `**Why two kinds:** a duct that physically passes through a beam is a hard clash. A duct that sits 100 mm under a beam doesn't touch anything, but if the spec says MEP needs 150 mm for insulation and maintenance access, it's still a problem. Coordination tools call that a soft or clearance clash.

**The math (pure, no three.js):**
- Hard: intersect the two AABBs per axis. If every axis overlaps by more than the tolerance (10 mm, so touching surfaces aren't reported), the overlap box is the clash region and its volume is the severity.
- Clearance: per axis, the separation is \`max(0, a.min - b.max, b.min - a.max)\`. The gap is the Euclidean length of those three separations. Below the requirement means a clearance clash; the region between the boxes is what the camera flies to.

**Ordering:** hard clashes first, largest volume on top, then clearance clashes from the smallest gap. That matches how a review meeting triages.

**Trade-off:** AABBs are exact here because the procedural model is axis-aligned. For real IFC geometry you'd use oriented boxes or meshes for precision, with AABBs as the cheap first pass.`,
    related: ["girder-float-bug", "girder-review-queue", "girder-scale", "girder-rendering"],
  },
  {
    slug: "girder-float-bug", topic: "my-repos", kind: "repo", difficulty: "easy",
    prompt: "Tell me about a bug you found in Girder.",
    tags: ["girder", "bug-story", "floating-point"],
    shortAnswer: "Ducts in the demo model hang exactly 100 mm under the beams. With the clearance requirement set to 100 mm, they were reported as clearance clashes showing '100 mm gap'. The coordinates are sums of floats, so 100 mm came out as 99.999 mm and passed the 'less than' check. I compare with 1 micrometre of slack now, and a regression test builds boxes that are exactly 100 mm apart on paper.",
    answer: `**Symptom:** in the browser, the clearance filter listed items with "100 mm gap" while the requirement was 100 mm. A gap exactly at the limit should pass.

**Cause:** element boxes are built from storey heights, slab thickness and offsets added together. In binary floating point, 0.1 + 0.7 and friends don't land exactly, so the computed gap was 0.09999999 m. \`gap < clearance\` was true.

**Fix:** \`gap >= clearance - 1e-6\` passes. One micrometre is far below anything that matters on a building site and far above float noise at these magnitudes.

**How I found it:** not from tests. I picked the default clearance by checking how many clearance clashes the demo model produced at each setting, saw that every near miss was "exactly" 100 mm, and then saw the UI contradict the requirement. The regression test now constructs that case directly.

**Lesson I'd say in an interview:** any comparison against a boundary on computed geometry needs an epsilon, and the epsilon should be chosen in domain units (micrometres), not as "some small number".`,
    related: ["girder-clearance", "girder-pure-engine"],
  },
  {
    slug: "girder-review-queue", topic: "my-repos", kind: "repo", difficulty: "medium",
    prompt: "How does Girder's clash review UI work, and what React decisions went into it?",
    tags: ["girder", "react", "accessibility"],
    shortAnswer: "The visible list is derived during render from the clashes, the kind filter and the open-only toggle; nothing is synced with effects. J/K step through that list with one window keydown listener that reads the latest list through a ref, so it never captures a stale closure. Reviewed toggles are aria-pressed buttons, the export writes the filtered list as CSV with formula-injection protection, and the WebGL viewer sits in an error boundary so the report still works without a GPU.",
    answer: `**Derived state:** \`shown = clashes.filter(kind, openOnly, statuses)\` is computed in render. Storing it in state and syncing with an effect would add a render and a chance to drift.

**Keyboard queue:** one \`keydown\` listener on window, registered once. It calls \`step.current(dir)\`, and \`step.current\` is reassigned every render, so it always sees the current \`shown\` and selection. It ignores keys while focus is in an input or select. The camera flies to whatever is selected.

**Accessibility:** filter chips and reviewed toggles expose \`aria-pressed\`; the selected clash has \`aria-current\`; severity is in text for screen readers, not only the coloured marker.

**Export:** CSV of what's shown (statuses, severity, litres, mm, metres). Cells are quoted, and anything starting with \`= + - @\` gets a leading apostrophe so a spreadsheet won't execute it.

**Resilience:** three.js throws when WebGL is unavailable. An error boundary around the viewer shows what happened and how to fix it; the tree and the report don't depend on WebGL. The component tests run in jsdom, which has no WebGL, so that fallback is tested for free.`,
    related: ["girder-clearance", "react-useeffect", "a11y-aria"],
  },
  {
    slug: "girder-scale", topic: "my-repos", kind: "repo", difficulty: "hard",
    prompt: "Girder checks a few hundred elements. How would you make clash detection work for a real building model?",
    tags: ["girder", "scaling", "spatial-index"],
    shortAnswer: "Today it's pairwise per discipline pair with a storey pre-filter, O(n·m), fine for ~150 elements. For hundreds of thousands: a broad phase with a spatial index (uniform grid, BVH or sweep-and-prune on one axis) so only nearby pairs are tested, a narrow phase on real geometry, the work in a Web Worker or on the server, and incremental re-checks of only the elements that changed.",
    answer: `**Now:** nested loops per discipline pair, skipping elements more than a storey apart. Simple and readable, and fast enough for the demo model.

**At real scale (IFC models with 100k+ elements):**
1. **Broad phase:** don't test every pair. Bucket boxes in a uniform grid (cell about the size of a typical element), or build a BVH, or sort by x and sweep. Only candidate pairs reach the narrow phase. For clearance checks, inflate one side's box by the clearance first.
2. **Narrow phase:** AABB is only exact for axis-aligned parts. Use oriented boxes, then mesh-mesh tests for the survivors.
3. **Off the main thread:** run it in a Web Worker (transfer typed arrays, not objects) so the viewer stays at 60 fps, or on the server for very large federated models.
4. **Incremental:** when one element moves, re-test only its neighbours from the index and update the report, instead of recomputing everything.
5. **Report at scale:** virtualize the list, group clashes by element pair or by zone, and persist statuses server-side so a team shares one review.

The pure engine behind small ports is what makes this incremental: the index and the worker change the broad phase, the API stays \`detectClashes(elements, options)\`.`,
    related: ["girder-clearance", "girder-pure-engine", "perf-jank"],
  },
];
