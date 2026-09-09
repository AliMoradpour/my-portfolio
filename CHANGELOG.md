# Changelog

## Session: scroll-indicator desync + general hardening

You reported the depth-gauge indicator didn't match the section actually on
screen. This turned out to be **four separate, layered bugs**, not one —
each only visible by actually measuring the running page, not by reading the
code or eyeballing a few screenshots. Documenting all four here because the
methodology matters more than the specific fixes: the same "looks fine in a
spot-check, wrong across a large chunk of real usage" pattern will bite you
again if you add new scroll-linked features without measuring them the same
way.

### Bug 1 — dots positioned by index, fill positioned by raw distance

The gauge's dots sat at even positions (`0%, 1/7, 2/7 ... 100%`) based on
section *count*. The fill's height was driven by raw scroll *distance*
across the whole page (`scrollY / totalScrollHeight`). Sections have wildly
different heights — the pinned Projects gallery alone can eat up several
viewport-heights of scroll for what's "one slot" among the dots — so
"distance so far ÷ total distance" and "sections passed ÷ total sections"
are two different numbers, and they drift apart. That's the literal bug you
reported.

**Fix:** made the fill's target derive from the same section-index math the
dots use (see the README section on how the gauge works), so they're
mathematically the same units and can't drift apart.

### Bug 2 — an entire section silently missing from the gauge

Found by inspecting the actual DOM mid-scroll instead of assuming the fix
above was sufficient. `document.querySelectorAll("main > section")` was
being run *after* the Projects section's horizontal-scroll pin was created.
GSAP's `pin: true` wraps the pinned element in a new spacer `<div>` to
reserve its scroll space — which means it's no longer a *direct child* of
`main` afterward. The query silently returned 7 sections instead of 8, with
no error.

**Fix:** capture the section list once, at the very top of the effect,
before anything can mutate the DOM. `gsap.utils.toArray()` snapshots real
element references, so later DOM restructuring around them doesn't matter
— the array still correctly refers to the same 8 elements.

### Bug 3 — two triggers fighting over the same pinned element

The original per-section "is this one active" check used a second, narrower
trigger (`"top center"` to `"bottom center"`) separate from the one used for
the smooth progress fill. Having two GSAP triggers with different jobs on
the *same* element that's *also* being pinned by a third trigger doesn't
resolve cleanly — their geometry assumptions conflict.

**Fix:** removed the second trigger. "Which section is active" is now
derived from the exact same per-section progress values used for the fill
(whichever section's progress is closest to 0.5, i.e., most clearly
mid-transition) — one trigger per section, not two.

### Bug 4 — the pinned section's progress said "done" far too early

The most subtle one, and the one that actually explains the large dead
zone: a normal per-section trigger measures a section's progress against
its *natural, pre-pin* height. But GSAP's pin reserves scroll space for the
section's natural height **plus** the entire scrub distance (however wide
the horizontal gallery track is) — usually much longer. So the naive
trigger reported the Projects section as "fully passed" long before the
user had actually scrolled through the real, pin-extended experience,
handing the gauge to the next section early. Verified with a script that
scrolled through the whole page in 100 steps and compared the active node
against the section geometrically on screen at every step — this showed up
as a sustained ~20-step range of wrongness, not a one-off blip.

**Fix:** the Projects section no longer gets the generic per-section
trigger. Its progress is read directly from the pin's own `ScrollTrigger`
(`onUpdate` on the same trigger that defines `pin: true` and the scrub
`end`), since that one already knows the true duration — it's the one that
sets it.

### Other things fixed in the same pass

- **Accessibility:** gauge dots were `<div>`s with a click handler — not
  keyboard-focusable, not announced by screen readers. Now real
  `<button type="button">` elements with `aria-label` (e.g. "Jump to
  Security Layer") and `aria-current` on the active one. Verified by
  actually tabbing to one and pressing Enter, not just adding the markup.
- **Mobile clipping:** on narrow phones, the hero's GitHub / Current Site /
  Contact row didn't wrap, and — because `.hero` has `overflow: hidden` to
  contain the background photo — the "Contact" link was silently clipped
  off the right edge instead of causing a visible horizontal scrollbar.
  This is why a plain "does the page have horizontal overflow" check misses
  it: clipped overflow doesn't register as scrollable overflow. Added
  `flex-wrap` to that row (the footer's equivalent already had it).
- **Robustness:** section-boundary measurements can go stale if layout
  shifts after the first pass (web fonts swapping in, the photos finishing
  their download, any future content change). Added a debounced
  `ScrollTrigger.refresh()` triggered by `document.fonts.ready`,
  `window.onload`, and a `ResizeObserver` on the main content — so
  measurements don't go stale regardless of the cause.
- Verified zero errors under `eslint`, zero errors under
  `tsc --noEmit --strict`, and a clean production build, in addition to the
  scroll-behavior testing above.

### If you're debugging something similar in the future

The reliable way to check anything scroll-linked is *not* to look at a
screenshot at a few scroll positions — that's exactly how bugs 1 and 4
above shipped looking fine. Drive the scroll programmatically in small
increments across the *entire* page, and at each step compare what the UI
*claims* (active node, fill %) against what's actually geometrically true
(which section's center is closest to the viewport's center) or against
GSAP's own trigger state. A short Playwright/Puppeteer script that loops
`window.scrollTo` and reads both values will catch this category of bug in
minutes; eyeballing it won't catch it at all until a user reports it.
