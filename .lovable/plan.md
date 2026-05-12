# Rebuild ekouebla.com — Lioré Design System

Complete visual rewrite applying the Lioré Webflow template's design language to a 5-page React SPA, keeping all ekouebla.com content (Gauthier Ékouébla — Designer & Artist, Abidjan).

## 1. Design tokens & global styles

**`index.html`** — swap Google Fonts import to Cormorant Garamond + Jost.

**`src/index.css`** — replace token palette with Lioré:
- `--background #F5F2EE`, `--surface #EDEBE6`, `--ink #0F0E0C`, `--body #3A3832`, `--muted #8C8880`, `--border #D8D4CE`, `--accent #0F0E0C`, `--gold #B8935A` (all converted to HSL)
- Utility classes: `.eyebrow` (gold left border, uppercase Jost), `.display` (Cormorant), `.hairline` (1px border), `.btn-primary`, `.btn-ghost` with shimmer sweep, `.no-radius` global override
- Body font: Jost 300; headings: Cormorant 300

**`tailwind.config.ts`** — register `cormorant` & `jost` font families, semantic colors, set `borderRadius` defaults to 0, add `fade-up` keyframe.

## 2. Global components

- **`CursorDot.tsx`** — 6px ink dot following mouse; expands to 40px ring on hover over `[data-cursor="hover"]` (images, buttons, links). Hidden on touch devices.
- **`ScrollReveal.tsx`** — wrapper using `IntersectionObserver` triggering opacity 0→1 + translateY 24→0, 600ms ease-out, supports `stagger` prop on children.
- **`Navbar.tsx`** — top nav: logo `G.ÉKOUÉBLA` left, nav links right (Work / About / Services / Contact). Hide on scroll-down past 80px, reveal on scroll-up.
- **`Footer.tsx`** — large Cormorant signature, social links (IG, LinkedIn, Behance), © line, hairline divider top.

Replace existing `FloatingNav.tsx` usage with `Navbar.tsx`.

## 3. Pages (5 routes)

Update `App.tsx` routes to:
```
/         → Home
/work     → Portfolio (existing project grid, restyled)
/about    → À propos (reuse persona content)
/services → Services (new)
/contact  → Contact (existing, restyled)
```

Keep `/project/:id` and `/checkout/return` for art commerce; redirect `/persona` → `/about`.

- **`Home.tsx`** (new) — Hero (giant Cormorant tagline "Créer du sens. Marquer les esprits."), eyebrow "Designer & Artist — Abidjan", scroll indicator. Sections: selected works (3 featured), studio intro, services teaser, contact CTA.
- **`Work.tsx`** — restyled gallery (12-col grid, no radius, hover scale 1.04, eyebrow per project).
- **`About.tsx`** — restyled persona; bio, approach, signature gold accent.
- **`Services.tsx`** (new) — 3–4 service blocks: Brand Strategy, Digital Design, Art Direction, Original Artworks. Eyebrow + Cormorant title + body each, hairline dividers.
- **`Contact.tsx`** — restyled with Cormorant headline + form using ghost button.

## 4. Restyle existing project pages

- `Project.tsx` — apply museum cartel with new tokens, "Acquérir" as `.btn-primary`.
- `Collections.tsx`, `Expositions.tsx` — restyle to match.

## 5. Content (preserve verbatim)

Tagline, sub-tagline, description, social handles per the brief.

## Technical notes

- All colors in HSL via CSS vars; no hardcoded hex in components.
- `border-radius: 0` enforced globally; shadcn buttons overridden.
- Section padding `py-[120px] md:py-[120px] py-16`; container `max-w-[1280px] px-6 md:px-12`.
- Type scale via `clamp()` in CSS utility classes.
- Cursor disabled on `(hover: none)` media.
- Keep all Lovable Cloud / Stripe wiring intact (no backend changes).

## Out of scope

- No backend/Stripe/data changes. Pure frontend visual rewrite.
- No new artwork data; existing 8 projects retained.