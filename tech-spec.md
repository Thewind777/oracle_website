# Tech Spec — Uranus LTD Website

## Stack Overview

| Technology | Purpose |
|-----------|---------|
| React 19 + Vite | UI framework & build tool |
| TypeScript | Type safety |
| Tailwind CSS 3.4 | Utility-first styling |
| shadcn/ui | Pre-built accessible components (Button, Input, Select, Card, Accordion, Sheet) |
| Framer Motion | React animations, scroll-triggered reveals, AnimatePresence |
| GSAP + ScrollTrigger | Scroll-driven narrative section (pin + scrub), complex timeline animations |
| Three.js | Hero particle system (2500 octahedrons on sphere surface + mouse distortion) |
| react-hook-form + zod | Campaign request form validation |
| Lucide React | Icon library |

---

## Component Inventory

### shadcn/ui Components (Built-in)

| Component | Usage | Installation |
|-----------|-------|-------------|
| Button | CTAs, form submit, nav actions | `npx shadcn add button` |
| Input | Form text fields | `npx shadcn add input` |
| Select | Dropdowns (goal, duration, package, city) | `npx shadcn add select` |
| Card | Service cards, pricing cards | `npx shadcn add card` |
| Accordion | FAQ section | `npx shadcn add accordion` |
| Sheet | Mobile navigation drawer | `npx shadcn add sheet` |
| Textarea | Campaign description field | `npx shadcn add textarea` |
| Label | Form labels | `npx shadcn add label` |
| RadioGroup | Campaign goal selection | `npx shadcn add radio-group` |

### Custom Components

| Component | Purpose | Props |
|-----------|---------|-------|
| `ParticleSystem` | Hero 3D particle background with mouse distortion | `particleCount`, `primaryColor`, `rotationSpeed` |
| `BubbleBackground` | CSS animated bubbles for trust bar | `bubbleCount`, `color` |
| `LandscapeCanvas` | Orange hills parallax canvas for narrative | — |
| `FlowingPlanet` | Tilted planet with ring for CTA section | — |
| `CardTilt` | 3D tilt effect wrapper for cards | `perspective`, `scale`, `brightness` |
| `DistortionLens` | Magnetic lens cursor distortion effect | `diameter`, `color`, `strength` |
| `SVGRocket` | SVG rocket launch animation | — |
| `SVGAudience` | 100-person SVG crowd animation | — |
| `SVGChatBubbles` | Animated chat bubbles | — |
| `SVGTree` | Growing tree with falling oranges | — |
| `SVGBuilding` | Layered business building growth | — |
| `Timeline` | Horizontal/vertical step timeline | `steps`, `direction` |
| `CampaignCalculator` | Interactive price calculator | `packages` |
| `CampaignForm` | Full campaign request form | — |
| `PricingCards` | 3-tier pricing display | `packages` |
| `SuccessStories` | Horizontal scroll carousel | `stories` |
| `StickyWhatsApp` | Fixed WhatsApp button | `phoneNumber` |
| `TrustBar` | 4-item trust strip | `items` |

### Layout Components

| Component | Purpose |
|-----------|---------|
| `Navbar` | Fixed nav with blend-mode + scroll bg transition |
| `Footer` | 4-column footer |
| `MobileNav` | Sheet-based mobile drawer |
| `Section` | Reusable section wrapper with consistent padding/spacing |

---

## Animation Implementation Table

| Animation | Library | Implementation Approach | Complexity |
|-----------|---------|------------------------|------------|
| **Hero particle system** | Three.js (raw) | Custom `ParticleSystem` class: BufferGeometry with 2500 octahedron meshes on sphere surface. Custom shader material with mouse-driven distortion uniform. Continuous rotation via requestAnimationFrame. | **High** 🔒 |
| **Hero text entrance** | Framer Motion | `motion.div` with initial/animate variants. Sequential stagger via `delay` prop: logo (0ms) → title (200ms) → subtitle (400ms) → buttons (600ms). | Low |
| **Bubble background (Trust Bar)** | CSS animations | 50 `<span>` elements with inline random sizes/positions. CSS `@keyframes` for float-up + rotation. Random `animation-duration` (1s–24s) and `animation-delay` via inline styles. | Medium |
| **Narrative landscape canvas** | Canvas 2D API | Custom `LandscapeCanvas` component: 7 layered hill paths drawn with `fill()`, random trees (3 shapes, 0.5x–2x scale), stars, crescent moon. Parallax via ScrollTrigger scrub translating each layer at different rates. | **High** 🔒 |
| **SVG rocket animation** | GSAP timeline | `gsap.timeline()` with sequential tweens: shake (rotation ±5deg, 750ms) → launch (translateY -200px + fade, 1000ms) → smoke (scale 1→3 + fade, 750ms) → fireworks (5 circles fall, 1000ms). Triggered on scroll enter. | Medium |
| **SVG audience burst** | GSAP + SplitText | 100 SVG circle+line figures. `gsap.from()` with `scale: 0`, `stagger: 0.02` (20ms each), `ease: "power2.out"`. Radial distance-based delay (closer to center = earlier). | Medium |
| **SVG chat bubbles** | GSAP timeline | Timeline: each bubble `scale: 0→1` (400ms), inner lines `scaleX: 0→1` (300ms, staggered). Next bubble starts at 70% of previous. Cycle: appear → hold 2s → fade 300ms. | Medium |
| **SVG tree growth** | GSAP timeline | `scale: 0→1` (1000ms, easeInOut) → sway `rotation: -10→10→0` (1500ms) → oranges fall `translateY: 0→200px` (800ms, easeIn) → bounce (200ms × 2). | Medium |
| **SVG building layers** | GSAP + ScrollTrigger | Each layer: `translateY: 50px→0`, `opacity: 0→1` (500ms), stagger 200ms between layers. "Open" sign swings `rotation: -15→15→0` (1500ms) after last layer. | Medium |
| **3D card tilt** | Custom hook + rAF | `useCardTilt` hook: mousemove calculates rotateX/Y from cursor position relative to card center. CSS `transform: perspective(800px) rotateX() rotateY() scale(0.97)`. Inner content rotates inversely. requestAnimationFrame for smooth updates. Brightness filter based on light angle. | Medium |
| **Magnetic distortion lens** | Custom component | `DistortionLens`: fixed-position div following mouse via `onMouseMove`. CSS `mix-blend-mode: exclusion`, `backdrop-filter: blur(2px)`. Adjacent elements shift via CSS `transform` calculated from distance to lens center. Elements inside lens scale to 1.05, outside fade to 0.3. | **High** 🔒 |
| **Scroll-triggered section reveals** | Framer Motion | `whileInView` on each section element. `initial={{ opacity: 0, y: 40 }}` → `animate={{ opacity: 1, y: 0 }}`. `viewport={{ once: true, margin: "-100px" }}`. Stagger via `transition.delay` on children. | Low |
| **Pricing card entrance** | Framer Motion | Same as section reveals but with `staggerChildren: 0.1` on parent grid. | Low |
| **Timeline draw animation** | GSAP + ScrollTrigger | Circles: `scale: 0→1` (E-out, 400ms, staggered). Connecting line: `scaleX: 0→1` (E-slow, 600ms, transform-origin: start). Scrubbed to scroll progress. | Medium |
| **Hero scroll fade-out** | GSAP ScrollTrigger | ScrollTrigger with `scrub: true` on hero section. `opacity: 1→0` over 300px scroll. Background color transition from black to `#f5f5f0`. | Low |
| **Image zoom (FLIP)** | GSAP Flip | On click: `Flip.getState()` → apply fullscreen class → `Flip.from()` with `duration: 0.75`, `ease: "power4.inOut"`. Reverse on second click. | Medium |
| **Sticky WhatsApp hover** | Framer Motion | `whileHover={{ scale: 1.1 }}` with `transition: { duration: 0.35 }`. Shadow intensifies via CSS. | Low |
| **Nav scroll transition** | Custom hook + CSS | `useScrollPosition` hook: after 50px scroll, add `.scrolled` class. CSS transition on `background` and `backdrop-filter`. `mix-blend-mode: difference` always active. | Low |
| **Calculator result animation** | Framer Motion | `AnimatePresence` with `motion.div` entering from `opacity: 0, y: 20`. Price number counts up via `useCountUp` hook. | Low |
| **Planet flow effect (CTA)** | Canvas 2D API | Static planet drawn once (tilted ellipse + ring). `mousemove` triggers radial gradient shift creating "flow" illusion. No continuous redraw — only on mouse move. | Medium |
| **Accordion FAQ** | shadcn Accordion | Built-in animations. Custom styling for orange +/− icons. | Low |
| **Mobile menu** | shadcn Sheet | Built-in slide animation. RTL direction. | Low |

---

## State & Logic Plan

### Campaign Calculator State

```typescript
type CalculatorState = {
  goal: "messages" | "sales" | "followers" | "engagement";
  duration: 3 | 7 | 14 | 30;
  package: "bronze" | "gold" | "diamond";
  estimatedPrice: number | null;
};

// Price matrix (lookup table based on uploaded pricing image)
const priceMatrix: Record<string, Record<number, number>> = {
  bronze: { 7: 85, 10: 130, 15: 180, 20: 255, 30: 350 },
  gold: { 3: 80, 7: 135, 10: 250, 15: 350, 20: 500, 30: 650 },
  diamond: { 3: 135, 7: 250, 10: 335, 20: 850, 30: 1200 },
};
```

### Campaign Form State

```typescript
type CampaignFormData = {
  businessName: string;
  ownerName: string;
  phone: string;
  facebookLink: string;
  businessType: string;
  city: string;
  description: string;
  goal: "messages" | "followers" | "sales" | "engagement";
  budget: string;
  package: "bronze" | "gold" | "diamond";
};

// Validation schema (zod)
const campaignSchema = z.object({
  businessName: z.string().min(2, "اسم النشاط مطلوب"),
  ownerName: z.string().min(2, "اسم صاحب النشاط مطلوب"),
  phone: z.string().regex(/^09\d{8}$/, "رقم هاتف غير صالح"),
  facebookLink: z.string().url("رابط فيسبوك غير صالح").optional(),
  businessType: z.string().min(1, "نوع النشاط مطلوب"),
  city: z.string().min(1, "المدينة مطلوبة"),
  description: z.string().min(10, "وصف مختصر مطلوب"),
  goal: z.enum(["messages", "followers", "sales", "engagement"]),
  budget: z.string().min(1, "الميزانية مطلوبة"),
  package: z.enum(["bronze", "gold", "diamond"]),
});
```

### Global State

No global state library needed. All state is local to components:
- Form state → `react-hook-form`
- Calculator state → `useState` in `CampaignCalculator`
- Mobile nav → `useState` in `Navbar`
- Scroll position → `useScrollPosition` hook (returns pixels + direction)
- Active section → IntersectionObserver in `Navbar`

---

## Project File Structure

```
app/
├── public/
│   ├── assets/
│   │   ├── uranus-logo-main.jpg          # Uploaded branding image
│   │   ├── asset_1.png                   # Extracted logo (transparent)
│   │   ├── uranus-logo-icon.svg          # Generated icon
│   │   ├── service-ads.svg               # Service icon
│   │   ├── service-content.svg           # Service icon
│   │   ├── service-design.svg            # Service icon
│   │   ├── service-photo.svg             # Service icon
│   │   ├── service-usdt.svg              # Service icon
│   │   ├── service-consulting.svg        # Service icon
│   │   ├── success-1.jpg                 # Success story image
│   │   ├── success-2.jpg                 # Success story image
│   │   └── success-3.jpg                 # Success story image
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── ui/                           # shadcn/ui components (auto-generated)
│   │   ├── Navbar.tsx                    # Fixed nav with blend-mode
│   │   ├── MobileNav.tsx                 # Sheet-based mobile drawer
│   │   ├── Footer.tsx                    # 4-column footer
│   │   ├── StickyWhatsApp.tsx            # Fixed WhatsApp button
│   │   ├── Section.tsx                   # Reusable section wrapper
│   │   ├── CardTilt.tsx                  # 3D tilt wrapper
│   │   ├── TrustBar.tsx                  # Trust bar with bubbles
│   │   ├── Timeline.tsx                  # How it works timeline
│   │   ├── CampaignCalculator.tsx        # Price calculator
│   │   ├── CampaignForm.tsx              # Full request form
│   │   ├── PricingCards.tsx              # 3-tier pricing
│   │   ├── SuccessStories.tsx            # Horizontal carousel
│   │   └── FAQ.tsx                       # Accordion FAQ
│   ├── sections/
│   │   ├── Hero.tsx                      # Hero with particles
│   │   ├── Narrative.tsx                 # 7-scene scroll narrative
│   │   ├── Services.tsx                  # 6-card service grid
│   │   ├── HowItWorks.tsx                # Timeline section
│   │   ├── CalculatorSection.tsx         # Calculator section wrapper
│   │   ├── CampaignRequest.tsx           # Form section wrapper
│   │   ├── Pricing.tsx                   # Pricing section wrapper
│   │   ├── Results.tsx                   # Success stories section
│   │   ├── FAQSection.tsx                # FAQ section wrapper
│   │   └── FinalCTA.tsx                  # CTA with planet
│   ├── components/three/
│   │   └── ParticleSystem.tsx            # Three.js particle scene
│   ├── components/canvas/
│   │   ├── LandscapeCanvas.tsx           # Narrative parallax canvas
│   │   └── FlowingPlanet.tsx             # CTA planet canvas
│   ├── components/svg/
│   │   ├── SVGRocket.tsx                 # Rocket launch
│   │   ├── SVGAudience.tsx               # 100-person crowd
│   │   ├── SVGChatBubbles.tsx            # Chat bubbles
│   │   ├── SVGTree.tsx                   # Growing tree
│   │   └── SVGBuilding.tsx               # Building growth
│   ├── hooks/
│   │   ├── useScrollPosition.ts          # Scroll position tracker
│   │   ├── useCardTilt.ts               # 3D tilt logic
│   │   ├── useInView.ts                 # IntersectionObserver hook
│   │   └── useCountUp.ts               # Animated number counter
│   ├── lib/
│   │   ├── utils.ts                     # cn() utility + helpers
│   │   └── pricing.ts                   # Price matrix data
│   ├── types/
│   │   └── index.ts                     # Shared TypeScript types
│   ├── App.tsx                          # Root component
│   ├── main.tsx                         # Entry point
│   └── index.css                        # Global styles + CSS vars
├── index.html
├── tailwind.config.js
├── vite.config.ts
└── package.json
```

---

## Dependencies

### Core (pre-installed by init)
- `react`, `react-dom`
- `typescript`
- `vite`
- `tailwindcss`, `postcss`, `autoprefixer`
- `@radix-ui/*` (via shadcn)
- `class-variance-authority`, `clsx`, `tailwind-merge`
- `lucide-react`

### Additional (to install)
```bash
npm install framer-motion gsap three @types/three react-hook-form zod @hookform/resolvers
```

### shadcn Components (to add)
```bash
npx shadcn add button input select card accordion sheet textarea label radio-group
```

---

## RTL & Arabic Considerations

1. **HTML dir**: Set `<html dir="rtl" lang="ar">` in `index.html`
2. **Tailwind RTL**: Use `space-x-reverse` and logical properties (`ms-*`, `me-*`, `ps-*`, `pe-*`)
3. **Typography**: Use system Arabic font stack — `"Tajawal", "Noto Sans Arabic", "Segoe UI", sans-serif`
4. **Font loading**: Import Tajawal from Google Fonts in `index.html`
5. **Text alignment**: Default to `text-right` for Arabic content
6. **Form inputs**: Ensure RTL input direction
7. **Scroll direction**: Timeline and carousels flow RTL

---

## Responsive Breakpoints

| Breakpoint | Width | Layout Changes |
|------------|-------|---------------|
| Mobile | < 768px | Single column, vertical timeline, no 3D tilt, no distortion lens, reduced particles (1000) |
| Tablet | 768–1024px | 2 columns, vertical timeline, 2+1 pricing |
| Desktop | > 1024px | Full layout, all effects active, horizontal timeline |

---

## Performance Checklist

- [ ] Hero particles: 2500 desktop, 1000 mobile (detect via `window.innerWidth`)
- [ ] Bubbles: CSS-only (GPU-composited), disabled with `prefers-reduced-motion`
- [ ] Landscape canvas: Draw once, no animation frame loop. Parallax via CSS `transform` on container
- [ ] Planet canvas: Draw once. Flow effect via CSS radial-gradient shift, not canvas redraw
- [ ] Card tilt: `will-change: transform` applied on hover only, removed on leave
- [ ] Images: `loading="lazy"` on all below-fold images
- [ ] Fonts: `font-display: swap` for Tajawal
- [ ] Bundle: Three.js is the largest dependency (~150KB gzipped). Consider dynamic import for mobile.

---

## Accessibility

- All interactive elements keyboard-accessible
- Form labels properly associated
- ARIA roles on custom components (accordion, tabs)
- Color contrast: Orange on white ≥ 4.5:1 (verify)
- `prefers-reduced-motion` respected globally
- Focus indicators visible on all interactive elements
- WhatsApp button has `aria-label="تواصل عبر واتساب"`
