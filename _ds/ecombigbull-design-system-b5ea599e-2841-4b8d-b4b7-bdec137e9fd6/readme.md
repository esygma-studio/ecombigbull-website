# EcomBigBull — Design System

**EcomBigBull** is an e-commerce marketing agency offering **end-to-end e-commerce services** across every major platform — Amazon, eBay, Walmart, TikTok Shop, and Shopify. It serves entrepreneurs, growing businesses, and enterprises who want to launch, manage, and scale profitable online stores.

**Tagline:** *We Build. We Manage. You Grow.*
**Positioning:** "eCommerce Growth Partner" — data-driven, done-for-you store management.

The brand's personality is **bold, confident, and results-forward** — embodied by the logo: a charging **bull bursting out of a shopping cart** loaded with blue shopping bags. Strength + commerce + momentum.

---

## Sources given
This system was built from brand references only — **no codebase or Figma file was provided.**
- `assets/logo-onblack.png` / `assets/logo.png` — the official EcomBigBull logo (wordmark + bull-and-cart mark). Ground truth for identity.
- **EcomBigBull site mockup** (`uploads/WhatsApp Image 2026-07-04 …`) — the primary design ground truth: dark-navy site, electric-blue accent, glowing platform orb, stat/service/testimonial cards. All components and the UI kit derive from this.
- **Reference sites the founder likes** (aesthetic direction, not copied): *PrimeScale* (dark hero → light sections, blue/purple accents), *wescales* (dark, cyan data-viz), *Squice*, *Axios*. The chosen direction is **dark-first navy + electric royal blue**, closest to the EcomBigBull mockup and PrimeScale.

> ⚠️ **Font substitution:** exact webfonts are unknown (mockup only). We use **Sora** (display/headings — nearest to the heavy geometric logo lettering) and **Manrope** (body/UI). If you have the real brand fonts, send them and we'll swap.

---

## CONTENT FUNDAMENTALS

**Voice:** direct, benefit-led, and confident — an expert partner who removes friction. Speaks in short, punchy statements.

- **Casing:** Headlines use **Title Case** or sentence case with strong full-stops as rhythm devices — *"We Build. We Manage. You Grow."* Section eyebrows are **ALL-CAPS with wide letter-spacing** ("OUR SERVICES", "WHY CHOOSE ECOMBIGBULL", "PROVEN RESULTS"). Body is sentence case.
- **Person:** **"We" for the agency, "you/your" for the client.** *"We help brands launch, scale, and manage profitable stores."* / *"You Grow."* Never first-person singular.
- **Sentence length:** Hero and CTA copy is terse (2–4 words per line). Descriptions are one tight sentence — *"From product research to brand launch and ranking."*
- **Proof-driven:** numbers everywhere, always with a short label under them — *250+ Stores Managed*, *$100M+ Revenue Generated*, *98% Client Satisfaction*, *400% Average Sales Growth*. Use "+" and "M/K" abbreviations.
- **Verbs:** action-first — Build, Manage, Grow, Launch, Scale, Optimize, Rank, Book, Explore.
- **CTAs:** low-friction and specific — *"Book a Free Strategy Call"*, *"Explore Services"*, *"Learn More →"*, *"Book a Free Call"*. Reassurance chips near CTAs: *No Long-Term Contract · 100% Confidential · Results-Driven Approach*.
- **Emoji:** **not used.** The only decorative glyphs are small ✦/❖ flourishes inside eyebrow pills and platform logos. Keep it clean and corporate.
- **Vibe:** premium agency meeting fintech-dashboard confidence. Trust signals (star ratings, client logos, "Trusted by 120+ brands"), transparent reporting language, and a sense of momentum.

---

## VISUAL FOUNDATIONS

**Overall:** dark-first. The site is a deep-navy canvas with an **electric royal-blue** accent and crisp white type. Occasional **light bands** (a floating white "Platforms We Manage" strip) break the dark for contrast. Feels like a modern SaaS/fintech landing page — engineered, glowing, trustworthy.

- **Colors:** page background `--navy-950 #05080F`; card surfaces `--navy-800 #0F1728`; brand `--blue-500 #0B5CF8` (sampled from the logo, `#025CF8`). Text is white → `--slate-300` (secondary) → `--slate-400` (muted). Semantic: gold `#FBBF24` stars, WhatsApp green float button. **Max two background tones** per page (deep navy + one alt band, plus the rare white strip).
- **Type:** Sora for display/headings (heavy, geometric, tight `-0.02em` tracking, big — hero at ~76px); Manrope for body at 16px/1.5. Eyebrows are 12px uppercase, `0.14em` tracking, in brand blue. Numbers are set big and bold.
- **Spacing:** generous, on a 4px base. Sections breathe at ~96px vertical rhythm; content maxes at 1200px; cards pad 24px; card grids gap 20px.
- **Backgrounds:** dark navy with **subtle top-lit gradients** and a **radial brand glow** behind hero focal points (the bull orb). No photography in chrome; the hero uses a glowing dotted-globe motif with circular platform-logo chips orbiting the bull. No hand-drawn illustration, no heavy textures — just faint grid/dot fields and glow.
- **Cards:** rounded `--radius-md 14px` (panels up to 24px), `--surface-card` fill with a faint top sheen (`--grad-card`), 1px `rgba(255,255,255,0.08)` border, soft shadow. On hover they lift slightly and the border warms to brand blue with a blue glow. **No colored-left-border cards, no emoji cards.**
- **Icon chips:** small rounded-square or pill tiles with a `--brand-soft` (12% blue) tint holding a blue line icon — the recurring service-card motif.
- **Shadows:** two systems — (1) ambient black depth for elevation on navy (`--shadow-md/lg`), (2) **electric-blue glow** for brand emphasis (primary buttons, hovered cards, the hero orb: `--glow-brand-*`). The white platform strip floats with a strong dark drop shadow.
- **Borders:** hairline `rgba(255,255,255,0.08)`; strengthen to brand blue on hover/active/focus.
- **Radii:** 14px default, 24px large panels, pill (999px) for badges, primary buttons, and icon chips.
- **Buttons:** primary = solid blue-gradient pill with white text and a brand glow; secondary = transparent with a hairline border and white text. Hover darkens/deepens the glow; **press shrinks ~2%** (`scale(0.98)`), no bounce.
- **Hover states:** links & ghost elements lighten toward white/brand; cards lift 2–4px and gain a blue border-glow; platform logos brighten from muted to full color.
- **Motion:** smooth and professional — fades and short slides on `--ease-out`, 220ms default. **No springy overshoot, no bounce.** Subtle glow pulses are acceptable on the hero.
- **Transparency & blur:** the nav becomes a `blur(14px)` glass bar on scroll; glassy chips use `--surface-glass`. Used sparingly, only for floating chrome.
- **Imagery vibe:** cool, dark, high-contrast, techy — blue-lit dashboards, dotted world maps, glowing orbs. Client avatars are small circular photos. No warm/sepia tones.

---

## ICONOGRAPHY

- **Line icons, blue.** Icons are consistently **stroke-style (not filled)**, ~1.75px weight, set in `--brand-soft` tinted chips. The nearest CDN match is **Lucide** (https://unpkg.com/lucide) — used across the components and UI kit. *(Substitution flagged: the mockup's exact icon set is unknown; Lucide matches its rounded, even-stroke style.)*
- **Platform brand logos** (Amazon, eBay, Walmart, TikTok Shop, Shopify) are a core motif — they appear on the white "Platforms" strip, inside platform-specific service cards, and orbiting the hero bull. These are **third-party trademarks**; local brand SVGs live in **`assets/platforms/`** (`amazon`, `ebay`, `walmart`, `tiktok`, `shopify`). eBay/TikTok/Shopify are the canonical Simple Icons glyphs; Amazon (smile) and Walmart (spark) are drawn stand-ins (Simple Icons dropped both for trademark reasons). Swap in official brand kits for production. Reference them via `PlatformStrip`'s `logoBase` prop (path to the folder, relative to the page).
- **The bull-and-cart mark** is the hero brand icon; use `assets/logo.png` (transparent, for dark surfaces) or the mark alone where space is tight.
- **No emoji.** No Unicode dingbats as UI icons (only tiny ✦/❖ flourishes inside eyebrow pills, optional). Star ratings use a gold star glyph/icon.
- Never hand-roll SVG illustrations to fake iconography — use Lucide (generic UI icons) + the local platform SVGs in `assets/platforms/`.
- **Photography.** Real city night/dusk skylines (blue-hour, warm windows) blended into dark sections — never bright/literal. Keep them low-opacity behind a navy→transparent gradient and a blue tint so the brand color still reads; NYC for the home/USP story (New York based), a global city (e.g. London) for worldwide-reach moments. Stock lives in `assets/city/`. Avoid AI-render "network globe / glowing data city" stock — it reads generic and off-brand.

---

## INDEX / MANIFEST

**Root**
- `styles.css` — global entry (import this one file). `@import`s all tokens.
- `readme.md` — this guide.
- `SKILL.md` — Agent-Skill wrapper.
- `thumbnail.html` — homepage tile.

**tokens/** — `fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `radius.css`, `shadow.css`, `effects.css`

**assets/** — `logo.png` (transparent, dark surfaces), `logo-onblack.png` (original). Add `assets/platforms/*.svg` for platform logos in production.

**guidelines/** — foundation specimen cards (Colors, Type, Spacing, Brand, Effects).

**components/**
- `core/` — Button, Badge, Card, Input, SectionLabel
- `marketing/` — StatCard, ServiceCard, FeatureItem, ProcessStep, TestimonialCard, PlatformStrip
- `layout/` — Navbar, Footer

**ui_kits/website/** — high-fidelity EcomBigBull marketing-site recreation (Home + more screens), composed from the components above.

### Intentional additions
Because the source is a mockup (not a component library), the component inventory is derived from the mockup's recurring UI. **SectionLabel** (the uppercase blue eyebrow) and an implicit **Icon** usage via Lucide are added as small primitives that the mockup clearly relies on. All other components map 1:1 to elements visible in the EcomBigBull site design.
