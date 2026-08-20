# Ashutosh Pradhan — Developer Portfolio

React + Vite + Framer Motion. This is **Phase 1**: Home/Hero, About, Focus,
and Skills. Projects, Experience, "Ask AI," Contact form, and the full
footer come in later phases.

## Setup

```bash
npm install
npm run dev
```

Opens at **http://localhost:5174**.</br>
Opens at **https://ashutosh-portfolio-2ii6.onrender.com**.

## What's in this phase

- **Navbar** — sticky, glass-blurs on scroll, mobile hamburger menu.
- **Hero** — headline, CTAs, GitHub/LinkedIn/email icons, and a **placeholder
  avatar card** (initials "AP" with a "photo coming soon" caption) —
  swap this for your real photo once you upload one (see below).
- **About** — bio + skill tags, using only the content from your brief.
- **Focus** — the three "What I'm Focused On" cards.
- **Skills** — categorized, animated chip cards (no fake percentages, as
  specified).

## Swapping in your real photo

Open `src/App.jsx`, find the `avatar-card` block inside `Hero()`:

```jsx
<motion.div className="avatar-card">
  <video
    className="avatar-video"
    autoPlay
    muted
    loop
    playsInline
  >
    <source src="/intro.mp4" type="video/mp4" />
  </video>

  <div className="avatar-overlay"></div>

  <span className="avatar-caption">// intro.mp4</span>
</motion.div>
```

Replace the initials block with an `<img>` tag pointing at your photo
(drop the image in `public/` and reference it as `/your-photo.jpg`), and
remove the caption line.

## Design notes

- Palette: Navy `#0B1F3A` / Deep Navy `#061426` / Yellow `#FFC107`, per spec.
- Type: **Sora** (headings), **Manrope** (body), **JetBrains Mono** (tags,
  section labels) — the mono face plus the "code editor tab" section headers
  (`about.jsx`, `skills.json`, ...) are the site's signature detail, tying
  the visual language to your actual world as a developer.
- No fake skill percentages — chips only, per your instruction.
- Respects `prefers-reduced-motion`.

## Not built yet

Projects, Experience/Development Journey, the "Ask AI About Me" chat,
Contact form + WhatsApp/email cards, Hire Me subject-routing, and Resume
buttons are separate phases — let me know which to build next. The AI
assistant phase will need a small backend (to hold the knowledge base and
keep any API keys server-side, per your spec) — similar to the AshuHire
backend already built.
