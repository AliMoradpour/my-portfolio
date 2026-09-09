# Ali Moradpour — Portfolio

Next.js 16 (App Router) + TypeScript + GSAP/ScrollTrigger. Converted from a
single-file HTML build, structured so **content updates never require
touching component code**.

## Running it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Note: the first `npm run build` (or `dev`) needs
real internet access, because `next/font/google` downloads and self-hosts the
three fonts (Space Grotesk, IBM Plex Sans, IBM Plex Mono) at build time. This
is normal and only happens once per machine/CI run.

## Updating content (this is the part you'll actually use)

Everything you're likely to change lives in `src/data/`, as plain typed
objects — no JSX involved:

| File | What it controls |
|---|---|
| `src/data/profile.ts` | Hero copy, About text, the 4 stat numbers, contact links |
| `src/data/skills.ts` | Frontend / Backend / Security skill rows + the "also fluent in" tags |
| `src/data/projects.ts` | The project cards — **copy an existing object to add a new project** |
| `src/data/roadmap.ts` | The 4 roadmap phases — update `status` as you actually progress |

Example — adding a new project is just appending an object to the array in
`src/data/projects.ts`:

```ts
{
  name: "MyNewThing",
  desc: "One line about what it does.",
  badge: "FRONTEND",
  stack: ["React", "TypeScript"],
  href: "https://github.com/AliMoradpour/my-new-thing",
  commit: "1a2b3c4",     // decorative, put anything
  year: "2026",
  colorFrom: "#1c2f4d",  // card placeholder gradient
  colorTo: "#0b1626",
},
```

Swapping a photo: replace the file in `public/images/` (keep the same
filename, or update the `src=` in `About.tsx` / `Hero.tsx` /
`page.tsx` if you rename it).

## Icons — read this before adding a new skill/tag

`src/components/icons.tsx` is the single source of truth for every icon on
the site (skills, project stack-pills, the toolbox tags, contact links). If
you add a skill/tag whose name isn't already in `DEVICON_MAP` or
`CUSTOM_ICONS` there, it silently falls back to a plain circle — not broken,
just not distinctive. To add a real one:

1. Check if [devicon](https://devicon.dev) actually has it, and which
   variant has a real font glyph — **don't guess the class name**. A wrong
   guess (e.g. `-original` when only `-plain` has a glyph) renders nothing,
   with no error. `node_modules/devicon/devicon.json` is the ground truth.
2. If devicon doesn't have it, add a hand-drawn entry to `CUSTOM_ICONS`
   (24×24 viewBox, `stroke="currentColor"`, matching stroke-width ~1.6).

This bit us twice during the original build (a broken Stripe reference, a
wrong Next.js class) — both only visible by actually rendering the page, not
by reading the code. If you add something new, actually look at it rendered
before assuming it worked.

## How the depth-gauge / scroll indicator actually works

This was rewritten in `PortfolioChrome.tsx` after a real (reported) bug where
the indicator didn't match the section actually on screen. If you're
touching this code, understand the design or you'll likely reintroduce the
same class of bug — see `CHANGELOG.md` for the full story of what broke and
why, but the short version:

- Every `<section>` under `main` gets exactly **one** GSAP ScrollTrigger,
  spanning its full visible duration (`"top bottom"` to `"bottom top"`).
  That trigger's `progress` (0→1, clamped by GSAP outside that window) is
  the *only* thing the indicator's fill and the "active" highlight are
  computed from.
- The fill's target is `sum(every section's progress) / (sectionCount - 1)`
  — the same units the dots' fixed positions are already expressed in, so
  they can't drift apart regardless of how tall or short any section is.
- **Exception:** the pinned Projects gallery does NOT get that generic
  trigger. A plain per-section trigger measures a pinned element's
  *pre-pin* height, which is much shorter than the *actual* pin+scrub
  scroll distance GSAP reserves for it — so it would report "fully passed"
  far too early. Its progress instead comes directly from the pin's own
  `ScrollTrigger` (in the "horizontal project scroll" block), which already
  knows the true duration because it's the one that defines it.

**If you add a new pinned/scrubbed section later**, it needs the same
treatment as Projects: source its progress from its own pin trigger, not
the generic per-section one. If you add a normal (non-pinned) section
anywhere, you don't need to do anything — it's picked up automatically by
`main > section` and gets the generic trigger.

**Don't verify scroll-linked changes by eyeballing a screenshot at a few
scroll positions.** That's how the original bug shipped in the first place
— it looked fine in spot-checks and was still wrong for a large chunk of
the actual scroll range. Scroll through the *entire* page in small
increments and check that the active node / fill position track what's
geometrically on screen at every step, not just a handful of samples. A
short script that does this (drive `window.scrollTo` in a loop, read
`.gauge-node.active` and the fill's height at each step) will catch this
category of bug far more reliably than looking at it.

## Deploying

This is a standard Next.js app — push to GitHub and import it on
[Vercel](https://vercel.com/new) (matches the stack already referenced in
the site's own copy). No environment variables or extra config needed.

## Stack

Next.js 16 · React 19 · TypeScript (strict) · GSAP + ScrollTrigger · devicon
(self-hosted in `public/devicon/`, not loaded from a CDN) · next/font/google
for self-hosted, layout-shift-free fonts.

Verified clean: `eslint` (0 errors, 0 warnings), `tsc --noEmit --strict` (0
errors), a real production build, and the gauge/section-sync behavior
checked by actually scrolling through the whole page programmatically and
comparing against ground truth at every step — not just a visual spot-check.
See `CHANGELOG.md` for what that caught and why it matters for anything you
add later.
