# Portfolio upgrade

The existing React 19 / Vite 7 / Tailwind 3 / Framer Motion 12 portfolio was extended in place. The dark background, warm paper sections, lime accent, typography, original verified resume content, and section order remain.

## Animation audit before changes

| Existing effect | Driver and timing | Limitation | Change |
| --- | --- | --- | --- |
| Hero role label | Framer Motion; 400ms ease-out; opacity and -18px X | Small, isolated movement | Retained as the start of the hero sequence |
| Hero words | Framer Motion; 500ms ease-out; 75% Y, 2-degree rotation; 75ms stagger after 150ms | Greeting and name could wrap awkwardly | Separate greeting and fluid name line; retained word masks |
| Hero about | Framer Motion; 500ms ease-out; 28px X; 450ms delay | Empty right side above short bio | Added a profile code card using real resume data |
| Hero CTA row / exploration link | Framer Motion; 500ms ease-out, 20px Y after 550ms / 400ms fade after 650ms | Motion confined to the first screen | Retained sequence; increased exploration-link touch target |
| Nine hero stars | Framer Motion; 580ms ease-out; repeating opacity, position, scale | Rapid blinking, sparse coverage; no contact effect | Shared particle field: up to 40 desktop / 18 mobile stars, varied sizes, staggered entrance, scroll movement, desktop mouse parallax |
| Header | Framer Motion; 350ms fade after 100ms | Absolute positioning, no active state or scroll behavior | Fixed scroll-aware header, active underline, fullscreen mobile navigation |
| Mobile dropdown | AnimatePresence; 200ms ease-out, fade / -8px Y | Small dropdown; no scroll lock or focus containment | Fullscreen overlay with staggered links, Escape, focus containment/restoration, background inertness and scroll lock |
| Experience heading / article | Framer Motion; 500ms / 400ms ease-out fades, once | Bullets appear together | Shared heading mask plus directional, staggered bullet rows |
| Experience timeline | Framer Motion scroll progress / spring; stiffness 100, damping 24; scaleY | Already useful, restricted to line | Retained and paired with bullet entrances |
| Education heading / cards | Framer Motion; 500ms, -24px X / 450ms, 18px Y, 80ms stagger; ease-out, once | Limited depth or interaction | Shared heading; 32px Y and scale entrances; hover lift and lime border/glow |
| Skills heading | Framer Motion; 550ms ease-out; opacity and clip-path | Clip-path outside transform/opacity animation budget | Shared heading mask using a static overflow container and translated text |
| Skill categories | Framer Motion; 350ms fades, 35ms stagger; once | Individual technologies were plain joined text | Grouped chips with category symbols, individual entrances and hover feedback |
| Project heading / articles | Framer Motion; 500ms, 18px Y / 550ms, 22px Y; ease-out, once | All case-study rows static; no previews | Reusable ProjectCard, browser frame, desktop tilt, pills, sequential detail reveals |
| Contact | Framer Motion; 550ms ease-out fade, once | Centered alignment differed; static background; no form | Consistent left alignment, shared heading/particles, validated Formspree form and animated success |
| Magnetic links | Framer Motion springs; stiffness 260, damping 20; 18% pointer offset; hover 1.03 / press .98; 250ms ease-out | Pointer listeners also accepted touch movement | Mouse/fine-pointer guards; retained press feedback |
| Cursor glow | Framer Motion springs; stiffness 120, damping 24; 360px glow | Width-only CSS hiding still accepted touch pointer events | Fine-pointer media guard, touch hiding, reduced-motion removal |
| Scroll progress | Framer Motion spring; stiffness 140, damping 28, rest delta .001 | Existing spring lacked visual emphasis | Retained spring and added lime glow; static under reduced motion |
| Anchor navigation | CSS scroll-behavior: smooth | Fixed header needs an anchor offset | Increased scroll margin; reduced motion uses automatic scrolling |

Shared entrance defaults live in `src/motion/config.js`: 550ms, cubic-bezier(.22, 1, .36, 1), viewport once. MotionConfig supplies defaults; LazyMotion loads the animation feature set. Existing components retain appropriate local timing.

Continuous twinkle, floating/pulsing loops, and the optional marquee were omitted to respect the supplied animation rule against infinite loops. The particle field moves with scrolling and the desktop pointer. Availability is conditional on verified data; no availability claim was invented.

## Content and SEO

- All new portfolio facts, endpoint, canonical URL, metadata text, and missing-information TODOs live in `src/data/resume.js`.
- Case studies retain the original Problem, Architecture, Key decisions and Results, followed by Demo links. Missing live URLs hide their buttons.
- Screenshot placeholders are explicitly labeled. Real screenshots use `{ src, alt, width, height }` and lazy loading.
- The third project is an explicitly reserved slot.
- `npm run build` builds the browser bundle, renders React on the server at build time, and injects actual portfolio markup into `dist/index.html`. The client hydrates it. No server is needed at runtime.
- The generated HTML contains canonical, Open Graph, Twitter, and Person JSON-LD metadata. The build also writes robots.txt, sitemap.xml, and site.webmanifest.
- Generated social PNG and favicon files are included in `public/`. `npm run assets` regenerates them using resume data and the source favicon SVG. Asset generation requires local Chrome; a normal production build does not.
- A noscript style makes content visible without JavaScript. The Formspree form has a native POST action as well as the React submission handler.

## Verification

Run `npm run build`, then start `npm run preview -- --host 127.0.0.1 --port 4173` in a separate terminal, then `npm run verify`. Verification requires installed Google Chrome (Playwright channel `chrome`). The development server was not used.

The browser script checks 320, 360, 375, 390, 414, 768, 1024, 1280, and 1536px. It scrolls through the page and checks reveal completion, overflow, section heading references, mobile menu controls, focus wrapping, Escape, scroll lock and background inertness. It also checks browser errors, invalid form inputs, intercepted server failure/success, reduced motion, and prerendered content without JavaScript. Screenshots and machine-readable results are saved under `artifacts/`.

Contact submission checks intercept the network request: no real message is sent. Live Formspree delivery, account activation, inbox receipt, deployment, and real-device Safari/Firefox behavior remain unverified. The fetch integration uses Formspree's [documented JSON response convention](https://formspree.io/guides/netlify/).

Lighthouse mobile HTML/JSON reports are saved under `artifacts/lighthouse-mobile.report.*`. Scores are local synthetic measurements, not field performance. No lint script is configured.

## Packages added

`@playwright/test` and `lighthouse`, both development dependencies. No runtime dependencies were added.

## Manual content TODOs

- Real project screenshots with alt text and dimensions.
- Verified live demo URLs for the two projects.
- Verified third-project content.
- Confirm current work availability before enabling that indicator.
- Optionally replace the generated OG image with a custom 1200x630 PNG/JPEG.

The Formspree endpoint is already configured as supplied; no endpoint TODO remains.

## Files changed

- App / entry / styles: `src/App.jsx`, `src/main.jsx`, `src/index.css`, `src/entry-server.jsx`.
- Shared components: `src/components/Header.jsx`, `SectionHeading.jsx`, `ScrollProgress.jsx`, `CursorGlow.jsx`, `MagneticButton.jsx`; added `Reveal.jsx`, `ParticleField.jsx`, `ProjectCard.jsx`, `ContactForm.jsx`.
- Sections: `src/sections/Hero.jsx`, `Experience.jsx`, `Education.jsx`, `Skills.jsx`, `Projects.jsx`, `Contact.jsx`.
- Configuration/data: `src/data/resume.js`, `src/motion/config.js`, `src/hooks/useMediaQuery.js`, `index.html`, `package.json`, `package-lock.json`, `.gitignore`.
- Build and verification: `scripts/prerender.mjs`, `scripts/verify.mjs`, `scripts/generate-assets.mjs`.
- Public assets: `public/favicon.svg`, `favicon.ico`, `favicon-16.png`, `favicon-32.png`, `apple-touch-icon.png`, `og-image.png`.
- This report: `docs/portfolio-upgrade.md`.

The user removed AGENTS.md during the work; that deletion was left as requested.

## Recorded results

Production build: passed with no build warnings. Browser verification: passed at all nine widths; all reveal targets became visible; no overflow, broken heading references, hydration errors or console errors. Form validation and intercepted success/error responses passed. Reduced-motion and no-JavaScript checks passed. The final hero spacing was also checked at all nine widths, and reduced-motion progress remained static before and after scrolling. Git diff whitespace check passed.

Final local Lighthouse mobile scores: Performance 100, Accessibility 100, Best Practices 100, SEO 100. FCP 0.8 s; LCP 1.7 s; TBT 10 ms; CLS 0. Lighthouse 13 also emits an experimental Agentic Browsing category (50); its discovery-manifest check is outside this portfolio upgrade.

## Hero viewport correction

Removed the Full-stack developer / AI builder hero label and changed metadata role to Developer. Reduced hero padding and gaps; the code card is hidden on mobile and desktop viewports 800px tall or shorter. Updated the generated social image. Build passed. Height checks passed at 1920x886, 1536x709, 1280x720, 1024x600, 768x1024, and 390x844; buttons fit in all of those first screens. At 320x640 the content scrolls naturally without clipping or horizontal overflow. Regression check: node scripts/verify-hero.mjs.

## Remove decorative placeholders

Removed the fake browser project previews, Screenshot to be added messages, decorative profile.js card, and reserved third-project slot. Project images render only when a real screenshot is supplied. Verified project descriptions, technology lists and links remain.

## Mobile homepage and section boundary correction

Removed the gradient pseudo-elements that painted a bright blurred strip over section edges. On mobile, the hero now starts below a compact 64px header, uses a 42-50px balanced name heading and 24px page gutters, presents the summary without the extra About heading/divider, and places equal-width action buttons above a smaller technology line. Desktop keeps its two-column layout.

Validation: production build passed; hero screenshots and viewport-fit checks passed at ten sizes from 320x640 to 1920x886. Full responsive verification passed at nine widths, including reveal completion, menu keyboard/focus behavior, scroll lock, reduced motion, no-JavaScript content and intercepted form responses. No browser errors or horizontal overflow were reported.
