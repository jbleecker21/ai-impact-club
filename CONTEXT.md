# CONTEXT.md — AI Impact Club (Bowdoin College)

This file exists so any Claude Code session (regardless of account, machine, or day) picks up exactly where this project left off. **Read this before doing anything else.** Do not regenerate mockups or restart Phase 1 — that phase is complete and a direction has been chosen.

## Project Summary

The AI Impact Club is a Bowdoin College student club. Its mission: educate and prepare the campus community for the rise of artificial intelligence — how to navigate it in future endeavors, how to think critically about it, and how to use it as a tool to get ahead rather than fear it. Covers AI news, workforce impact, and AI ethics.

## Status: Phase 1 (Mockups) — COMPLETE

Four distinct homepage-gateway mockups were generated as standalone HTML files, using https://www.behance.net/gallery/239027109/Design-Trends-2026 as a visual trend reference (not structural). All four:
- Locked to black & white palette (Bowdoin's colors)
- Reserved a placeholder logo space (Bowdoin polar bear to be added later — do not attempt to draw a polar bear)
- Included a live "Join" CTA linking to https://bowdoin.campusgroups.com/bowdoinai/home/
- Diverged on typography, layout, texture, motion, and density

The four directions generated were:
1. **Broadsheet** — refined print editorial. Serif, airy, letterpress grain, hairline rules. Fraunces / Newsreader / IBM Plex Mono.
2. **Terminal** — brutalist engineering console. Dark, dense, monospace grid, ticker, caret blink. Archivo Black / JetBrains Mono.
3. **Kinetic** — oversized anti-design type. Type-as-image, marquee, overlap, snap-in letters. Anton / Instrument Sans.
4. **Aurora** — soft grayscale futurism. Rounded bento, blurred mesh, glassmorphism, floating reveals. Bricolage / Hanken Grotesk.

## DIRECTION CHOSEN: Terminal

Dark, brutalist engineering-console aesthetic. Archivo Black / JetBrains Mono. This is final — do not revisit the other three directions or regenerate alternatives.

## Site Architecture (multi-page, not a single homepage dump)

The homepage is a **gateway** — hero + teaser blocks linking to full pages, not a long scroll containing everything.

**Pages:**
- Home (gateway/landing)
- About — who we are, why we exist, what preparing for AI means at Bowdoin
- News — relevant AI news, filtered for signal not hype
- Sessions — the club's slideshow/presentation decks from meetings
- Ethical Blogs — 700–900 word essays written by Jackson on AI ethics
- The Game — an informational game about AI and its impact (concept still being brainstormed — currently a "Coming Soon" teaser only, designed as a confident/intentional empty state, not an unfinished gap)
- Leaders — the students running the club

**Persistent across all pages:** Join CTA button linking to https://bowdoin.campusgroups.com/bowdoinai/home/ (opens in new tab) — this is the primary action, unmissable, lives in the nav.

## Planned Creative Enhancements (add AFTER static build is complete — not yet built)

These are collected from ongoing design research and are approved for the Terminal direction. Add them only once the static site is built and looking right — do not build these before the core site exists.

1. **Typing animation** — hero command-line text (e.g. "$ ./aiclub --mission --do-not-fear" and the lines beneath it) types itself out character-by-character on load, staggered line by line, cursor blinks after each line completes.
2. **CRT / scanline overlay** — subtle animated scanline effect drifting downward across the whole page, low opacity, reinforcing the terminal/console feel without hurting readability or performance.
3. **Custom cursor** — system cursor replaced with a terminal-style block cursor that follows the mouse across the page.
4. **Glitch-on-hover** — quick RGB-split/glitch flicker on hover for the logo and the hero headline ("USE IT TO GET AHEAD"). Fast and subtle — a flicker, not a distracting loop.
5. **Scroll-triggered highlight sweep** — each of the six numbered section blocks (about, news, sessions, blogs, game, leaders) has a small colored square next to its heading. As a section heading scrolls through the vertical zone near its square, the heading text inverts — text color swaps with the square's color via `mix-blend-mode`, creating a wipe/reveal effect, as if the square is "selecting" the text like a cursor highlight in a code editor. Reverses smoothly on scroll-up. This is scroll-position-driven, not a hover effect.
6. **Orbiting globe (hero)** — an SVG globe visual placed in the hero section near the command-line text. Source: a 21st.dev React/shadcn component (`globe.tsx`) — the mechanism (static latitude/longitude ellipses + orbital paths animated via `stroke-dashoffset` on a `@keyframes` loop, creating a flowing/orbiting light-trail effect — not a true rotating 3D globe) is adapted into vanilla HTML/CSS/SVG for this project, since this is a plain HTML/CSS/JS site, not a React/shadcn/Tailwind project. All color is stripped from the original cyan/indigo gradients and rebuilt in white/light-gray on the dark background. The card wrapper, heading, paragraph copy, and glow-blur divs from the original component are dropped — only the globe SVG + its animation are used. **Responsive behavior:** on desktop/wider viewports (~768px and up), the globe sits beside or behind the hero text at low opacity (~15–20%) as ambient background texture — the command-line headline stays the visual focus. Below that breakpoint (mobile), the globe is hidden entirely rather than shrunk or reflowed into the already-dense stacked mobile hero (headline, body copy, two buttons, three stat blocks).

**Hard rule:** none of the above six effects should ever be included in the screenshot self-correction loop. Animated/interactive elements never match a static reference screenshot and will cause an infinite correction loop. Build and verify the static site first with screenshots; add these effects after, verified visually by eye instead.

## Future Idea (NOT yet scoped — do not build)

A "boot sequence" intro: the site initially shows an illustration of a computer from the outside; clicking it triggers a boot/power-on transition (could chain into the CRT-flicker and typing-animation effects) that reveals the actual Terminal homepage. This is a strong fit for the brutalist-console narrative but is being treated as a separate future phase — it changes the page's entry flow and needs its own state handling (play once per browser via localStorage, skippable via a visible "skip intro" link or any key/tap, full page content still present in the DOM for accessibility). Do not build this yet — it comes after the six enhancements above are complete.

## Standing Rules (already in CLAUDE.md / frontend-design SKILL.md — restated for continuity)

- Never push to GitHub without explicit instruction.
- Do not screenshot animated or dynamic elements.
- Palette locked to black & white — no other colors.
- `design-refs/` folder in project root holds outside design inspiration screenshots (labeled descriptively, e.g. `01-typing-animation-hero.png`) — reference these by filename in prompts, and instruct Claude Code to adapt the specific mechanism shown, not the reference site's overall visual style.
- Copy `screenshot.mjs` and `serve.mjs` into this project's root (per-project files, not global) if not already present.

## Next Step (Phase 2 — Current)

Take the existing Terminal mockup (`mockups/b-terminal.html`) and add the six creative enhancements listed above as an enhancement pass — not a redesign. Layout, typography, content, and the Join CTA link stay untouched. Verify the six effects visually by eye (never via the screenshot self-correction loop). Do not push to GitHub.
