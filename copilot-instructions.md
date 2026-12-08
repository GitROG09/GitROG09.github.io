# Rules for this repository

## Project
A personal portfolio site for Gitesh Suryakant Patil, deployed to GitHub Pages at the user-site root (base path "/").

## Stack
Vite + React + TypeScript, Tailwind CSS (latest stable), Framer Motion for animation, React Router. Self-host fonts with Fontsource (no external font or script requests). No UI kits that look generic.

## Truth rules (strict)
- Use ONLY facts in CONTENT.md. Never invent metrics, testimonials, client names, logos, awards, skills, projects or dates.
- If something is missing, render a clearly marked placeholder in code comments (// TODO) and nothing visible to visitors.
- Never show phone number, home address, date of birth or marital status anywhere.
- Do not mention client names or proprietary details of the vConstruct work; keep it as written in CONTENT.md.

## Design direction: "Orchestrated"
- Mood: precise, editorial, technical, calm. Not a template. No purple-blue gradients, no glassmorphism, no stock hero blobs, no emoji icons.
- Dark theme by default with a light theme toggle (persist choice; respect prefers-color-scheme on first visit).
- Dark palette: bg #0A0D12, surface #11161D, border #1D2530, text #E9ECEF, muted #8A94A3, accent amber #FFB547, signal teal #5EE1D0 (used only for "verified/accepted" states).
- Light palette: paper #F6F4EE, surface #FFFFFF, border #E2DED3, text #11161D, muted #5B6572, accent #B96A00, signal #0E8A7B.
- Typography: a characterful display serif for headlines (Fraunces or Instrument Serif), a clean grotesk for body (Inter or Geist), a mono (JetBrains Mono) for labels, dates and tags. Large type scale, tight tracking on headlines, generous line height on body.
- Layout: strong grid, wide margins, asymmetry in the hero, thin rule lines, small mono section labels like "01 / WORK". Plenty of whitespace.
- Signature motifs:
  1. Redaction effect: key words in the hero start as solid bars and wipe away to reveal the text; hovering a tagged phrase elsewhere briefly re-redacts and reveals it.
  2. Agent graph: a lightweight SVG/canvas background of nodes labeled planner, specialists, reviewer, connected by faint animated edges; pauses when off-screen.
  3. Pipeline diagrams: each project has a small animated SVG showing its data flow.
- Motion: purposeful and short (150 to 400 ms), ease-out, reveal-on-scroll with IntersectionObserver, no parallax overload. Everything must be disabled or simplified under prefers-reduced-motion.

## Quality bars
- Accessible: semantic HTML, skip link, visible focus rings, keyboard navigation, AA contrast in both themes, alt text, proper heading order.
- Performance target: Lighthouse 90+ in all four categories on mobile; no layout shift; lazy-load media; images as WebP/AVIF with width and height set.
- Responsive from 360px up; test at 360, 768, 1280 and 1920.
- SEO: title, description, Open Graph and Twitter tags, JSON-LD Person, sitemap.xml, robots.txt, favicon set.
- GitHub Pages: add a 404.html fallback (copy of index.html) so client-side routes work, or use hash routing; deploy via a GitHub Actions workflow.
- Code: small components, content read from src/content.ts (generated from CONTENT.md), no dead code, no console logs, strict TypeScript.
- After each task, summarize what changed and list anything you were unsure about. Do not move to the next phase on your own.