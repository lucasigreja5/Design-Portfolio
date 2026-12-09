# Changelog

All notable versions of **Lucas Igreja — Graphic Design & UI/UX Portfolio** are documented here.

This project follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and uses pre-launch minor versions (`0.1`, `0.2`, ...) leading up to the public `1.0` launch. Every released version is archived as an immutable, runnable snapshot in [`Versions/`](./Versions/README.md) and mirrored by an annotated Git tag (`vX.Y`).

---

## [1.0] - 2026-12-09

**Git Tag:** `v1.0` · **Archive:** [`./Versions/v1.0/`](./Versions/v1.0/VERSION_INFO.md)

### Changed
- **Real `#about` `4:5` Portrait (`assets/about-portrait.jpg`, `index.html`):**
  - Integrated the candid high-contrast monochrome (`grayscale(100%) contrast(1.06)`) portrait into `.about-portrait-frame`, replacing the `PORTRAIT · 4:5` placeholder and removing the unused `assets/ProfilePicture/` source folder.
- **Pre-v1.0 QA Cleanup & Production Asset Versioning (`index.html`, `VERSION`):**
  - Removed `<script defer src="js/dev/viewport-toggle.js"></script>` and deleted `js/dev/viewport-toggle.js` so the floating QA viewport switcher is no longer rendered in production.
  - Bumped CSS/JS asset query parameters to `?v=1.0` and updated `VERSION` to `1.0`.

---

## [0.13.1] - 2026-12-09

**Git Tag:** `v0.13.1` · **Archive:** [`./Versions/v0.13.1/`](./Versions/v0.13.1/VERSION_INFO.md)

### Changed
- **Upgraded Animated `60 fps` 3D Isometric Hero Banner Showreels (`assets/hero-showreel.mp4`, `assets/hero-showreel-mobile.mp4`, `assets/hero-banner.png`, `index.html`):**
  - Expanded animated screen ratio to `13/17` cards on Desktop (`1280×720`, `4.39 MB`, `12.00s`, `60/1 fps`) and `12/16` cards on Mobile (`720×900`, `3.22 MB`, `12.00s`, `60/1 fps`) plus a `2560×1440` Frame-0 poster (`?v=0.13.1`).
  - Integrated Light-Mode `Sonar BSB` flows (`01–08`), new `v0.12.1` dark-studio covers for `GDF CIC 2022`, `GDF UnDF`, and `Champion Volvo`, and synchronized cycling decks for `v0.12.1`–`v0.13` desktop and portrait editorial boards.
- **UI/UX-First Bilingual Positioning (`index.html`, `js/data/projects.js` — `EN` & `PT-BR`):**
  - Updated the Hero headline to **`UI/UX DESIGN / & VISUAL SYSTEMS`** (`EN`) and **`UI/UX DESIGN / & SISTEMAS VISUAIS`** (`PT-BR`), along with `<title>`, OpenGraph/meta descriptions, `#about` bio, footer bio, `modal.evolutionSubtitle`, `disciplines[0].deliverables`, `evolution[0]` certifications, and `01 Sonar BSB` / `02 Olivia's Coffee Beans` category/role/era metadata.
- **Navbar Brand Wordmark (`index.html`):**
  - Updated `.brand-wordmark` from `LUCAS IGREJA®` to **`LUCAS-IGREJA.ME`**.

---

## [0.13] - 2026-12-09

**Git Tag:** `v0.13` · **Archive:** [`./Versions/v0.13/`](./Versions/v0.13/VERSION_INFO.md)

### Changed
- **Widened `1280px` Editorial Case-Study Modal (`css/modal.css`, `index.html`):**
  - Expanded `.modal-panel` (`min(1280px, 94vw)`) and `.modal-hero-stage` (`aspect-ratio: 16/9`, up to `min(70vh, 720px)`) on desktop/tablet, added responsive `.modal-hero-stage.is-portrait-media` (`aspect-ratio: 4/5`, `max-height: 64vh`) on `(max-width: 767px)`, and bumped active asset query strings to `?v=0.13`.
- **Fullscreen Slide Lightbox (`#galleryLightbox` — `index.html`, `css/modal.css`, `js/components/portfolio.js`, `js/data/projects.js`):**
  - Added `#modalStageExpandBtn` and `#galleryLightbox` supporting `1x ↔ 2.5x` click/double-tap/pinch zoom, clamped pan, arrow/swipe slide navigation synced with the modal gallery, bilingual (`EN / PT-BR`) controls/hints, and `Escape` isolation.
- **15 Responsive `1080×1350` (`4:5`) Mobile Portrait Boards & 3 Re-Rendered `60 fps` Mobile Reels (`assets/projects/behance/*/*-mobile.png`, `assets/projects/videos/*-reel-mobile.mp4`, `js/data/projects.js`, `js/components/portfolio.js`):**
  - Added mobile-tuned `4:5` portrait boards (`mobileSrc`) across all 5 active projects (`01 Sonar BSB`, `02 Olivia's Coffee Beans`, `03 GDF — CIC 2022`, `04 GDF — UnDF`, `05 Champion Volvo`), wired `portraitMobile: true` on `volvo-xc60/01-ooh-campaign.png`, added `resolveImageSrc()` viewport switching, and re-rendered `720×900` · `60 fps` (`9.00s`) mobile reels for `gdf-cic`, `gdf-undf`, and `champion-volvo`.

---

## [0.12.2] - 2026-12-08

**Git Tag:** `v0.12.2` · **Archive:** [`./Versions/v0.12.2/`](./Versions/v0.12.2/VERSION_INFO.md)

### Changed
- **Human-Voice Bilingual Copy Overhaul (`index.html`, `js/data/projects.js` — `EN` & `PT-BR`):**
  - Rewrote `#about` (`"I'm Lucas..."` / `"Sou o Lucas..."`), `#contact` CTA (`"HAVE A PROJECT OR ROLE IN MIND? LET'S TALK."`), footer bio, Disciplines (`UI/UX Design`, `Brand Identity`, `Art Direction`), all 8 Career rows, and all 10 Case Studies in plain, first-person designer language stripped of corporate/AI buzzwords (`?v=0.12.2`).
- **Light-Mode Sonar BSB Reels (`assets/projects/videos/sonar-bsb-reel.mp4`, `sonar-bsb-reel-mobile.mp4`):**
  - Re-captured live Light-Mode states from the interactive `Sonar BSB` build and re-rendered both `13.00s` · `60 fps` Desktop (`1280×720`, `1.93 MB`) and Mobile (`720×900`, `1.65 MB`) reels to align directly with the case study narrative.
- **Six `1920×1080` Dark-Editorial Boards (`assets/projects/behance/sonar-bsb/board-01..03.png`, `olivias-coffee/board-01..03.png`):**
  - Replaced plain app screenshots across `01 Sonar BSB` and `02 Olivia's Coffee Beans` with cohesive `1920×1080` architectural boards matching `03 CIC 2022`, `04 UnDF`, and `05 Champion Volvo` (and removed dev overlay pills).
- **Updated Tools Metadata (`js/data/projects.js`):**
  - Refined per-project `tools` lists across all 5 active projects (`Figma`, `Google Gemini`, `Google Antigravity`, `Adobe Illustrator`, `Adobe InDesign`, `Adobe Photoshop`).

---

## [0.12.1] - 2026-12-08

**Git Tag:** `v0.12.1` · **Archive:** [`./Versions/v0.12.1/`](./Versions/v0.12.1/VERSION_INFO.md)

### Changed
- **Cover-First + Hover-to-Play Video UX (`css/components.css`, `css/modal.css`, `js/components/portfolio.js`, `js/motion/animations.js`, `js/data/projects.js`):**
  - Standardized all video projects (`01 Sonar BSB`, `02 Olivia's Coffee Beans`, `03 GDF — CIC 2022`, `04 GDF — UNDF`, `05 Champion Volvo`) on a static Cover-First Slide `01` on both carousel cards and project modals, starting desktop/mobile MP4 playback cleanly on hover (`mouseenter`) and crossfading back on `mouseleave`, while placing full-stage autoplay reels on Slide `02` (`.is-video-thumb` play indicator badge).
- **Upgraded `04 / GDF — UNDF` Case Study (`assets/projects/gdf-undf-mockup.png`, `assets/projects/behance/gdf-undf/*`, `assets/projects/videos/gdf-undf-reel*.mp4`):**
  - Replaced cover with a bespoke dark-basalt studio brand-first showcase (`1344×756`), added three `1920×1080` editorial boards covering brand evolution (`FUNAB → UnAD → UnDF`), Brand Manual guidelines, and apparel/stationery rollout, plus dual `9.00s` · `60 fps` Desktop (`1280×720`) and Mobile (`720×900` `4:5`) reels.
- **Consolidated `05 / CHAMPION VOLVO` (`index.html`, `js/data/projects.js`, `assets/projects/champion-volvo-mockup.png`, `assets/projects/behance/champion-volvo/*`, `assets/projects/videos/champion-volvo-reel*.mp4`):**
  - Merged `volvo-xc60` and `volvo-selekt` into a single visible entry (`05 / CHAMPION VOLVO`, setting `volvo-selekt` `visible: false` with assets preserved; total visible projects updated to `01–05` in `#stickyCounterTotal`), added a dark-studio consolidated cover (`1344×756`), three `1920×1080` editorial boards, dual `9.00s` · `60 fps` reels, and bumped `index.html` asset cache-bust strings to `?v=0.12.1`.
- **Upgraded `03 / GDF — CAPITAL IBERO-AMERICANA DAS CULTURAS` (`assets/projects/gdf-cic-mockup.png`, `assets/projects/behance/gdf-cic/*`, `assets/projects/videos/gdf-cic-reel*.mp4`):**
  - Replaced cover with an UnDF-style dark midnight-navy studio brand board showcase (`1344×756`), added three `1920×1080` boards (Cobogó vs. Athos Bulcão curatorial pitch, 4-lockup system specification, and citywide cultural rollout), and rendered dual `9.00s` · `60 fps` Desktop (`1280×720`) and Mobile (`720×900`) showcase reels.

---

## [0.12] - 2026-12-08

**Git Tag:** `v0.12` · **Archive:** [`./Versions/v0.12/`](./Versions/v0.12/VERSION_INFO.md)

### Changed
- **Product-First Bilingual Copy Overhaul (`index.html`, `js/data/projects.js` — `EN` & `PT-BR`):**
  - Updated primary Hero headline to **`PRODUCT DESIGN / & VISUAL SYSTEMS`** (`EN`) and **`DESIGN DE PRODUTO / & SISTEMAS VISUAIS`** (`PT-BR`), matching updated page `<title>`, `<meta name="description">`, and OpenGraph tags (`?v=0.12` cache-bust).
  - Rewrote the `#about` statement in confident first-person voice positioning Lucas Igreja as a Product & UI/UX Designer backed by 12+ years of brand systems and art direction, highlighting structured UI, interactive Figma prototypes, and AI-accelerated front-end builds for global product teams.
  - Updated the Closing CTA (`#contact`) to **`LOOKING FOR A PRODUCT DESIGNER WITH BRAND CRAFT? LET'S TALK.`** (`EN`) / **`PROCURANDO UM PRODUCT DESIGNER COM RIGOR VISUAL? VAMOS CONVERSAR.`** (`PT-BR`), aligned footer bio, modal evolution subtitle, and all three Disciplines descriptions (`UI/UX Design`, `Brand Identity`, `Art Direction`).
  - Reframed all 10 case studies (`01 Sonar BSB`, `02 Olivia's Coffee Beans`, `GDF` brand systems, `Champion Volvo` OOH/print systems, and `CAU/BR` editorial series) with crisp flowing narrative copy emphasizing end-to-end product architecture → AI-assisted live builds for `01`–`02` and scalable design-system/guideline rigor for `03`–`10`.
- **Career Credentials Update (`js/data/projects.js`):**
  - Tightened the 4 `PROFESSIONAL EXPERIENCE` rows (adding `CIC 2022` under `GDF — SECOM`).
  - Upgraded `SPECIALIZATIONS & DEGREES` to 4 balanced rows: `2026` **UX & AI-Powered Product Design Certifications** (`Google UX Design`, `AI CERTs AI-Powered UI/UX Design`, `IBM Generative AI for UI/UX Design`), `2024 — 2026` **Postgraduate in Innovation & Agility** (`Gran Faculdade`), `2024 — 2026` **Postgraduate in Strategic Management** (`Gran Faculdade`), and `2010 — 2013` **B.A. in Advertising & Propaganda** (`UniCEUB`).
- **Responsive Hero Typography Lock (`css/components.css`):**
  - Expanded `.hero-headline` `max-width` from `1160px` to `100%` and tuned `font-size` to `clamp(2.6rem, 7.2vw, 7rem)` so both `EN` and `PT-BR` headlines lock cleanly onto 2 lines on Desktop (`1440×900`) while keeping balanced 4-line wrapping and zero overflow on Mobile (`390×844`).

---

## [0.11] - 2026-12-07

**Git Tag:** `v0.11` · **Archive:** [`./Versions/v0.11/`](./Versions/v0.11/VERSION_INFO.md)

### Added
- **Dual 60 fps 3D Isometric Multi-Screen Hero Banner Showreels (`assets/hero-showreel.mp4`, `assets/hero-showreel-mobile.mp4`, `assets/hero-banner.png`):**
  - Produced silent `12.00s` · `60 fps` (`720` frames, H.264 High L4.0 `yuv420p`, `+faststart`, seamless `2π` isometric camera & floating card loop) stacked multi-device and print compositions uniting all 6 live visible projects from [`js/data/projects.js`](./js/data/projects.js) (`01 Sonar BSB`, `02 Olivia's Coffee Beans`, `03 GDF — CIC 2022`, `04 GDF — UNDF`, `05 Volvo — Novo XC60`, `06 Volvo — Brasília`) with synchronized interactive UI states (scrolling mobile/desktop feeds, cursor motion & tap ripples, bag configurator clicks, `OLIVIA15` promo typing, payment/QR ticket flow, and specular print glints):
    - **Desktop (`> 767px`, `1280×720`, `16:9`):** [`assets/hero-showreel.mp4`](./assets/hero-showreel.mp4) (`4.00 MB` / `4,194,542` bytes).
    - **Mobile (`<= 767px`, `720×900`, `4:5` portrait):** [`assets/hero-showreel-mobile.mp4`](./assets/hero-showreel-mobile.mp4) (`2.95 MB` / `3,098,066` bytes).
    - **Static Poster & Reduced-Motion Fallback:** [`assets/hero-banner.png`](./assets/hero-banner.png) (`2560×1440` Frame-0 isometric render, `2.25 MB` / `2,358,508` bytes).
- **Responsive Hero Video Integration & Playback Control (`index.html`, `css/components.css`, `js/components/portfolio.js`, `js/motion/animations.js`):**
  - Replaced the static default hero showcase with `#heroBannerVideo` (`data-src-desktop` / `data-src-mobile`, edge-to-edge full-bleed `.hero-media-video` using `object-fit: cover` on pure `#000000` without dimming scrim overlay via `.hero-media-frame.is-video-active`, switching cleanly to `aspect-ratio: 4 / 5` on `<= 767px`).
  - Wired `PortfolioUI.syncHeroBannerVideo()` and `(max-width: 767px)` responsive source switching alongside `PortfolioMotion.initHeroVideoObserver()` (`IntersectionObserver` `threshold: 0.15`, `visibilitychange`, and `setModalOpen(open)` pausing), while preserving `assets/hero-banner.png` as the `<video poster>` and `prefers-reduced-motion: reduce` fallback.
  - Bumped all stylesheet and script cache-bust query strings in `index.html` from `?v=0.10` to `?v=0.11`.

---

## [0.10] - 2026-12-07

**Git Tag:** `v0.10` · **Archive:** [`./Versions/v0.10/`](./Versions/v0.10/VERSION_INFO.md)

### Added
- **Editorial MP4 Showcase Reels (`assets/projects/videos/*`, `css/components.css`, `css/modal.css`, `js/data/projects.js`, `js/components/portfolio.js`):**
  - Produced continuous silent 60 fps Screen-Studio-style live browser walkthrough reels (H.264 High L4.0 `yuv420p`, `+faststart`, zero-overshoot double-pass spring zooms, frosted touch-tap rings, virtual scroll, `150ms` micro-blur transitions, `#000000`-blended studio backdrops, persistent `Clash Display` + `#D4FF00` feature HUDs, and `0.4s` blur-fade loop bookends) in **dual responsive desktop (`1280×720` `16:9` side-rail) and mobile (`720×900` `4:5` stacked portrait) editions**:
    - **01 Sonar BSB:** Desktop `sonar-bsb-reel.mp4` (`1.72 MB` / `1,805,426` bytes, `1280×720`, `13.00s`) and Mobile `sonar-bsb-reel-mobile.mp4` (`1.51 MB` / `1,578,377` bytes, `720×900`, `13.00s` — top HUD + centered flat iPhone with clamped inner zoom) across `01 FREQUENCY ONBOARDING`, `02 LIVE DISCOVERY`, `03 INSTANT CHECKOUT`, and `04 DIGITAL E-TICKETS` (`Login` → Feed scroll → `Trema Techno` Event Details → Cart → `Mastercard 2304` Payment → `E-Ticket` QR Pass → `My Tickets and Events`).
    - **02 Olivia's Coffee Beans:** Desktop `olivias-coffee-reel.mp4` (`3.44 MB` / `3,607,620` bytes, `1280×720`, `14.00s`) and Mobile `olivias-coffee-reel-mobile.mp4` (`1.54 MB` / `1,619,349` bytes, `720×900`, `14.00s` — captured live from the `390×844` responsive mobile web storefront inside a vertical iPhone frame with frosted touch-tap rings) across `01 EDITORIAL HERO`, `02 ARTISAN ROASTS` (`3.63s` extended `"Our Roasts & Flights"` browse scroll), `03 BAG CONFIGURATOR` (`500g`, `Ground Coffee`, `Recurring save 15%`), and `04 SMART CHECKOUT` (`OLIVIA15` promo discount `$32.08`).
  - Wired automatic `(max-width: 767px)` responsive video source switching (`data-src-desktop` / `data-src-mobile`) via `PortfolioUI` (`syncResponsiveVideos()`, updating both carousel cards and open modal stages on load and viewport change), uniform `4:5` mobile `.project-media-box` aspect ratio + `#000000` `object-fit: contain` card framing, `.modal-hero-stage.is-portrait-video` (`clamp(360px, 54vh, 450px)` on `<= 767px`), and Slide `01` video gallery entries (`01 · Editorial Showcase Reel` / `01 · Reel Editorial do Projeto`).
- **Smart Carousel & Modal Video Playback (`js/motion/animations.js`, `js/components/portfolio.js`, `css/components.css`, `css/modal.css`):**
  - Added `IntersectionObserver` (`#projects`, `threshold: 0.15`, fallback `true`), `visibilitychange`, and `setModalOpen(open)` synchronization via `syncCarouselVideos()` so only the active carousel card plays while `#projects` is in view, pausing offscreen cards, when a modal opens, or when the tab is hidden.
  - Updated `openProjectModal()` with `#modalHeroVideo`, `showGallerySlide(idx)` Slide `01` video autoplay, `.modal-thumb-play` video indicator badge on gallery thumbnails (switching to `--accent-lime` on `.is-active`), and explicit `#modalHeroVideo` pause on modal project jumps and `closeModal()`.
  - Implemented `prefers-reduced-motion: reduce` static `<img>` / poster fallback across both carousel covers and modal galleries without auto-playing `<video>`.
- **HTTP Range & MP4/WebM Server Support (`scripts/serve.ps1`, `index.html`):**
  - Added `.mp4` (`video/mp4`) and `.webm` (`video/webm`) MIME types, `Accept-Ranges: bytes`, HTTP `206 Partial Content` byte-range streaming (with `416` / `HEAD` handling and `try/catch` around aborted client streams) to `scripts/serve.ps1`.
  - Bumped all stylesheet and script cache-bust query strings in `index.html` from `?v=0.9.6` to `?v=0.10`.

---

## [0.9.6] - 2026-11-25

**Git Tag:** `v0.9.6` · **Archive:** [`./Versions/v0.9.6/`](./Versions/v0.9.6/VERSION_INFO.md)

### Fixed
- **Top Anchor, Scroll-Spy & Direct Jump Reveal (`index.html`, `js/main.js`, `js/motion/animations.js`):**
  - Moved `id="top"` onto `<body>` with smooth scroll-to-top click handling on `.brand-wordmark` so clicking `LUCAS IGREJA®` from lower sections reliably returns to the Hero.
  - Added `revealUpTo()` on `#section` anchor clicks/hashes, `start: 'top 95%'` (`fastScrollEnd: true`), and `fonts.ready`/`load` `ScrollTrigger` refreshes so direct nav jumps (such as `CAREER`) never land on an invisible opacity-0 section.
  - Tuned `initNavScrollSpy()` thresholds (`atBottom = 80px`, `refY = headerH + 0.42 * innerHeight`) so `CONTACT` highlights in lime cleanly as it takes over the viewport.
- **Background Scroll Lock, Modal `inert` & Focus Traps (`index.html`, `css/modal.css`, `css/components.css`, `js/components/portfolio.js`, `js/main.js`):**
  - Added reference-counted `setScrollLock(owner, locked)` locking `html`/`body` overflow plus `wheel`/`touchmove` boundary guards outside scrollable `.modal-panel`/`.mobile-drawer-panel` containers, eliminating background page drift behind overlays while keeping modal inner scrolling smooth.
  - Added `visibility: hidden` + `inert` on closed `#caseModalBackdrop` and `#mobileDrawer`, dynamic `aria-labelledby="modalHeading"`, focus placement on drawer open, and `Tab`/`Shift+Tab` focus traps (`trapFocus`) for both dialogs.
- **Projects Carousel & Hero Motion Composition (`js/motion/animations.js`, `js/components/portfolio.js`):**
  - Added optimistic `pendingTargetIdx` tracking on `#projectsPrevBtn`/`#projectsNextBtn` and `ArrowLeft`/`ArrowRight` so rapid stepper clicks advance sequentially without dropping inputs, and preserved the active project index across `EN / PT` language switches.
  - Switched `initHeroTilt()` to GSAP `quickTo(img, 'x' | 'y')` so hover tilt composes cleanly with ScrollTrigger scroll-zoom without overwriting `scale`.
  - Removed the unused `#customCursor` DOM node and `initCursor()` mousemove listener.
- **Portuguese (`PT`) Parity & ARIA Accessibility (`js/data/projects.js`, `js/components/portfolio.js`, `index.html`):**
  - Translated Discipline tab 2 (`BRAND IDENTITY` → **`IDENTIDADE VISUAL`**) and current SECOM period (`2019 — PRESENT` → **`2019 — ATUAL`**) in Portuguese mode.
  - Added `copy.en.aria` / `copy.pt.aria` maps for `[data-i18n-aria]` landmark labels, WCAG label-in-name `aria-label` prefixes on modal steppers, and `ArrowUp`/`ArrowDown`/`ArrowLeft`/`ArrowRight` keyboard switching on `#disciplinesList`.
- **Mobile Modal Header & `>= 44×44px` Touch Targets (`css/modal.css`, `css/components.css`):**
  - Redesigned mobile (`<= 767px`) `.modal-header` into a 2-row grid giving project titles full width next to `×` on row 1 and the `← 01/08 →` stepper on row 2.
  - Stacked `.career-toggle` tabs cleanly below `768px` (hiding the dangling `/` divider) and ensured `>= 44×44px` mobile hit boxes on `EN / PT`, menu/close icons, Career tabs, Disciplines tabs, carousel arrows, modal chevrons, modal steppers, and `OPEN LIVE DEMO`.
- **Non-Destructive Project Visibility Toggle (`js/data/projects.js`, `index.html`):** Disabled **GDF — Secretaria de Economia** (`gdf-economia`) and **GDF — Clube de Desconto** (`gdf-clube`) via `visible: false` while preserving all assets and gallery data (leaving `01`–`06` sequentially active, initial counter `/ 06`).
- **Cache Busting (`index.html`):** Updated stylesheet and script query strings to `?v=0.9.6`.

---

## [0.9.5] - 2026-11-25

**Git Tag:** `v0.9.5` · **Archive:** [`./Versions/v0.9.5/`](./Versions/v0.9.5/VERSION_INFO.md)

### Changed
- **Contact Links Row & Centered Minimal Footer (`index.html`, `css/components.css`):**
  - Replaced the single `#contact` CTA button with a centered horizontal **`EMAIL / BEHANCE / LINKEDIN`** row (`E-MAIL / BEHANCE / LINKEDIN` in `PT`) separated by subtle `/` dividers (`.closing-cta-sep`, `#2E2E2E`), styled in scaled-up `Clash Display` (`clamp(1.5rem, 3vw, 2.75rem)`) resting dimmed in muted gray (`#8A8A8A`) and highlighting electric lime (`#D4FF00`) on hover, focus, or click with zero horizontal shift.
  - Stacked the 3 links vertically centered below `768px` (with `/` dividers hidden) for clean `>= 44px` mobile tap targets.
  - Removed `ul.footer-list` from `<footer>` so contact links live solely in `#contact`, and centered the remaining single-line copyright notice (`.footer-bar`) across desktop and mobile.
- **Cache Busting (`index.html`):** Updated stylesheet and script query strings to `?v=0.9.5`.

---

## [0.9.4] - 2026-11-24

**Git Tag:** `v0.9.4` · **Archive:** [`./Versions/v0.9.4/`](./Versions/v0.9.4/VERSION_INFO.md)

### Added
- **New Project `03` — GDF — Capital Ibero-Americana das Culturas (`js/data/projects.js`, `assets/projects/behance/gdf-cic/`, `assets/projects/gdf-cic-mockup.png`):**
  - Pulled high-resolution Behance artwork (`01-brand-board.png`) from [Behance gallery `258989415`](https://www.behance.net/gallery/258989415/GDF-Logomarca-Capital-Ibero-Americana-das-Culturas).
  - Generated matching 16:9 dark-slate studio **stationery suite mockup** (`gdf-cic-mockup.png`) featuring the `BSB 2022` / Athos Bulcão modular identity across folder, letterhead, envelope, embossed notebook, and business cards.
  - Added full bilingual (`EN / PT`) case-study copy, 2-slide modal gallery, and updated catalog numbering (`01`–`10`, with `01`–`08` active visible) and filter counts (`ALL (10)` / `BRANDING (05)`).

### Changed
- **Discipline-Only Project Subtitles (`js/components/portfolio.js`):** Removed the creation year from `.project-caption-meta` on project cards so subtitles display strictly the discipline label.
- **Single-Line Desktop Project Captions (`css/components.css`, `js/components/portfolio.js`):** Set `.project-caption-bar` to `flex-wrap: nowrap`, kept `.project-caption-meta` unshrunk (`flex-shrink: 0`), and applied `text-overflow: ellipsis` truncation on `.project-caption-title` so numbered titles and discipline subtitles stay on the same single line on desktop while preserving the 2-line stacked mobile layout (`<= 767px`).
- **Active Section Lime Highlight in Top Nav (`css/components.css`, `js/motion/animations.js`, `js/components/portfolio.js`):** Added `.nav-link.is-active` / `.mobile-drawer-link.is-active` (`#D4FF00`) driven by `initNavScrollSpy()` in `PortfolioMotion`, highlighting whichever section (`ABOUT`, `PROJECTS`, `CAREER`, `CONTACT`) is currently in view (with no link highlighted at the Hero).
- **Cache Busting & Counter (`index.html`):** Updated stylesheet/script query strings to `?v=0.9.4` and `#stickyCounterTotal` initial label to `/ 08`.

---

## [0.9.3] - 2026-11-24

**Git Tag:** `v0.9.3` · **Archive:** [`./Versions/v0.9.3/`](./Versions/v0.9.3/VERSION_INFO.md)

### Changed
- **Full 9-Project Behance Galleries (`assets/projects/behance/`, `js/data/projects.js`):**
  - Pulled high-resolution Behance artwork across projects `03`–`09`: **03 GDF — UnDF**, **04 GDF — Secretaria de Economia**, **05 GDF — Clube de Desconto**, **06 GDF — Fábrica Social**, **07 Champion Volvo — Novo XC60**, **08 Champion Volvo — Brasília Design**, and **09 CAU/BR — Informes Publicitários**.
  - Wired multi-image modal galleries (`gallery` arrays) across every remaining project so all `01`–`09` case studies feature real Behance imagery.
- **Branding Stationery & Print Campaign Mockups (`assets/projects/*-mockup.png`, `js/data/projects.js`):**
  - Generated bespoke 16:9 dark-slate studio **stationery suite mockups** for all four branding identities (`gdf-undf-mockup.png`, `gdf-economia-mockup.png`, `gdf-clube-mockup.png`, `gdf-fabrica-mockup.png`) and **campaign/print mockups** for `volvo-xc60-mockup.png` and `volvo-selekt-mockup.png` (with `09 CAU/BR` displaying its pulled print ad cover).
- **Non-Destructive Project Visibility Toggle (`js/data/projects.js`, `js/components/portfolio.js`, `index.html`):**
  - Added per-project `visible` flag (`visible !== false`) so projects can be toggled off cleanly while preserving all gallery data and asset files (`gdf-fabrica` and `caubr-editorial` toggled to `visible: false`, keeping 7 active sequential projects `01`–`07`).
- **Cache Busting (`index.html`):** Updated stylesheet and script query strings to `?v=0.9.3`.

---

## [0.9.2] - 2026-11-24

**Git Tag:** `v0.9.2` · **Archive:** [`./Versions/v0.9.2/`](./Versions/v0.9.2/VERSION_INFO.md)

### Changed
- **Disambiguated Modal Project vs. Gallery Navigation (`css/modal.css`, `js/components/portfolio.js`, `js/data/projects.js`):**
  - Relabeled the modal header project stepper on desktop to explicit **`PREV PROJECT / NEXT PROJECT`** (`EN`) and **`PROJETO ANT. / PRÓX. PROJETO`** (`PT`), with single-line ellipsis safety on `.modal-title`; on mobile (`<= 767px`), replaced bare arrows with an inline `01/09` monospaced project counter between arrows.
  - Tuned in-image gallery chevrons to rest quietly (`opacity: 0.28`) on hover-capable desktops and reveal cleanly (`opacity: 1`) on `.modal-hero-stage` hover/focus, while remaining visible (`opacity: 0.85`) alongside native horizontal touch-swipe (`>= 40px`) on touch devices.
  - Updated modal keyboard navigation so `ArrowLeft` / `ArrowRight` cycle the project's image gallery on multi-image projects (`Shift + ArrowLeft/Right` switches projects), while preserving direct `ArrowLeft` / `ArrowRight` project switching on single-cover projects.
- **Cache Busting (`index.html`):** Updated stylesheet and script query strings to `?v=0.9.2`.

---

## [0.9.1] - 2026-11-24

**Git Tag:** `v0.9.1` · **Archive:** [`./Versions/v0.9.1/`](./Versions/v0.9.1/VERSION_INFO.md)

### Changed
- **Modal Image Carousel Controls (`css/modal.css`, `js/components/portfolio.js`):**
  - Added borderless overlay `#modalGalleryPrevBtn` and `#modalGalleryNextBtn` (`44px × 44px` on desktop, `38px × 38px` on mobile) with `#D4FF00` hover/focus highlight inside `.modal-hero-stage`, synced seamlessly with the thumbnail strip.
- **Streamlined Modal Gallery & Tools/Demo Column (`css/modal.css`, `js/components/portfolio.js`, `js/data/projects.js`):**
  - Removed the gallery caption subtitle (`#modalGalleryCaption`), slide counter (`#modalGalleryCounter`), and `VIEW FULL GALLERY ON BEHANCE` CTA row from the case-study modal.
  - Moved the `OPEN LIVE DEMO` / `OPEN FIGMA PROTOTYPE` action into `.modal-tools-col` directly beneath `.modal-tools-list`, matched in scale to the `TOOLS` heading (`var(--text-h3)`) with borderless `EN / PT`-style hover shift and no trailing arrow icon.
- **Cache Busting (`index.html`):** Updated stylesheet and script query strings to `?v=0.9.1`.

---

## [0.9] - 2026-11-24

**Git Tag:** `v0.9` · **Archive:** [`./Versions/v0.9/`](./Versions/v0.9/VERSION_INFO.md)

### Changed
- **Pilot Behance Assets & Pixel-Faithful 3D Product Mockups (Projects `01`–`02`):**
  - Pulled high-resolution Behance gallery assets for **01 Sonar BSB** (`assets/projects/behance/sonar-bsb/`) and **02 Olivia's Coffee Beans** (`assets/projects/behance/olivias-coffee/`), plus captured live interactive demo screen `06-live-demo-modal.png` from `https://lucasigreja5.github.io/Sonar-BSB/`.
  - Added bespoke 16:9 3D product mockups (`assets/projects/sonar-bsb-mockup.png` and `assets/projects/olivias-coffee-mockup.png`) set against project-native indigo/lime and forest-green/gold backdrops as carousel covers and modal slide `01`.
- **Interactive Modal Gallery & Demo / Prototype CTAs (`css/modal.css`, `js/components/portfolio.js`, `js/data/projects.js`):**
  - Added `.modal-hero-showcase`, `.modal-hero-stage` (`object-fit: contain`), caption/counter bar (`01 / 08`), and sharp `0px` `.modal-gallery-strip` thumbnails with `#D4FF00` active highlight and live slide switching inside `openProjectModal`.
  - Added bilingual `OPEN LIVE DEMO ↗` (`ABRIR DEMO AO VIVO ↗`) and `OPEN FIGMA PROTOTYPE ↗` (`ABRIR PROTÓTIPO FIGMA ↗`) primary pills alongside `VIEW FULL GALLERY ON BEHANCE ↗` (`VER PROJETO NO BEHANCE ↗`) in `.modal-cta-row`.
- **Cache Busting (`index.html`):** Updated stylesheet and script query strings to `?v=0.9`.

---

## [0.8.2] - 2026-11-24

**Git Tag:** `v0.8.2` · **Archive:** [`./Versions/v0.8.2/`](./Versions/v0.8.2/VERSION_INFO.md)

### Changed
- **Disciplines Unselected Text Readability (`css/components.css`):**
  - Elevated unselected `.discipline-tab .word-primary` (`rgba(255, 255, 255, 0.56)`) and `.word-secondary` (`rgba(255, 255, 255, 0.34)`) contrast over the 3 full-bleed PNG backgrounds while preserving the two-tone hierarchy against active `#FFFFFF` / `#D4FF00` lime tabs.
  - Added a subtle dark `text-shadow` on `.discipline-tab` and deepened `.disciplines-scrim` (`0.90` left → `0.56` center → `0.84` right) for crisp legibility across all 3 atmospheric layers.
- **Cache Busting (`index.html`):** Updated stylesheet and script query strings to `?v=0.8.2`.

---

## [0.8.1] - 2026-11-23

**Git Tag:** `v0.8.1` · **Archive:** [`./Versions/v0.8.1/`](./Versions/v0.8.1/VERSION_INFO.md)

### Changed
- **Mobile Single-Line Project Card Titles (`css/components.css`):**
  - Under `@media (max-width: 767px)`, stacked `.project-caption-bar` vertically (`flex-direction: column; align-items: flex-start; gap: 4px;`) so `.project-caption-title` spans full card width on a single line with `...` ellipsis truncation (`white-space: nowrap; overflow: hidden; text-overflow: ellipsis;`), while `.project-caption-meta` (year and discipline) sits cleanly on the second line below.
- **Cache Busting (`index.html`):** Updated stylesheet and script query strings to `?v=0.8.1`.

---

## [0.8] - 2026-11-23

**Git Tag:** `v0.8` · **Archive:** [`./Versions/v0.8/`](./Versions/v0.8/VERSION_INFO.md)

### Changed
- **Bespoke Hero Banner (`index.html`, `css/components.css`, `js/motion/animations.js`, `assets/hero-banner.png`):**
  - Replaced `assets/hero-ambient.png` in `#heroMediaFrame` with a custom `2752×1536` dark obsidian & `#D4FF00` UI/UX and brand showcase collage (`assets/hero-banner.png`), paired with GSAP scroll-zoom and subtle desktop mouse parallax.
- **3-Layer Crossfading Disciplines Backgrounds (`index.html`, `css/components.css`, `js/components/portfolio.js`):**
  - Added 3 distinct `2752×1536` atmospheric PNG layers (`assets/discipline-uiux.png`, `assets/discipline-branding.png`, `assets/discipline-direction.png`) that crossfade smoothly (`650ms` editorial ease) when hovering or clicking `UI/UX DESIGN`, `BRAND IDENTITY`, and `ART DIRECTION`.
- **Silent Language Switching (`js/components/portfolio.js`):** Removed the bottom-right toast notification when toggling between `EN` and `PT`.
- **Cache Busting (`index.html`):** Updated stylesheet and script query strings to `?v=0.8`.

---

## [0.7.2] - 2026-11-23

**Git Tag:** `v0.7.2` · **Archive:** [`./Versions/v0.7.2/`](./Versions/v0.7.2/VERSION_INFO.md)

### Changed
- **Sticky Modal Header Stepper (`js/components/portfolio.js`, `css/modal.css`, `js/data/projects.js`):**
  - Replaced the `.modal-carousel-controls` buttons below `TOOLS` with a compact `← PREV / NEXT →` (`ANT / PRÓX` in PT) rolling-text stepper inside `.modal-header`, separated from the bold `X` close icon by a `1px` vertical divider.
  - Styled with `Clash Display` uppercase, `.roll-wrap` vertical hover roll, `#D4FF00` lime hover/focus state, and `3px` directional arrow glide; hides text labels on mobile (`<= 767px`) leaving compact arrow icons + `X`.
  - Added infinite project looping (`01 ↔ 09`), `ArrowLeft` / `ArrowRight` keyboard navigation while the modal is open, scroll-to-top reset, and focus preservation on the active stepper button.
- **Projects Carousel Stepper Consistency (`index.html`, `css/components.css`):**
  - Applied the same `← PREV / NEXT →` (`ANT / PRÓX` in PT) rolling-text stepper to `#projectsPrevBtn` / `#projectsNextBtn` in `.projects-rail` across Desktop and Tablet (`>= 768px`), keeping compact arrow-only controls on Mobile (`<= 767px`).
- **Cache Busting (`index.html`):** Updated stylesheet and script query strings to `?v=0.7.2`.

---

## [0.7.1] - 2026-11-21

**Git Tag:** `v0.7.1` · **Archive:** [`./Versions/v0.7.1/`](./Versions/v0.7.1/VERSION_INFO.md)

### Changed
- **Project Popup Typography & Navigation (`js/data/projects.js`, `js/components/portfolio.js`, `css/modal.css`):**
  - Removed the `01 /` and `02 /` prefixes from `OVERVIEW` (`VISÃO GERAL`) and `TOOLS` (`FERRAMENTAS`) headings and styled `.modal-narrative-col h4` in **Card Title H3** (`Clash Display`, `var(--text-h3)`, `--accent-lime` `#D4FF00`).
  - Updated `.modal-tools-list li` to **Body Standard** (`Inter`, `var(--text-body)`, `line-height: 1.6`, sentence case).
  - Added `.modal-carousel-controls` (`#modalPrevBtn` / `#modalNextBtn`) directly below `.modal-tools-list` reusing `.carousel-nav-btn` borderless `56×56px` / `32×32px` SVG arrow styling and `#D4FF00` lime hover to jump between projects inside the modal.
- **Cache Busting (`index.html`):** Updated stylesheet and script query strings to `?v=0.7.1`.

---

## [0.7] - 2026-11-21

**Git Tag:** `v0.7` · **Archive:** [`./Versions/v0.7/`](./Versions/v0.7/VERSION_INFO.md)

### Changed
- **Project Case-Study Popups (`js/components/portfolio.js`, `js/data/projects.js`, `css/modal.css`):**
  - Replaced `CLOSE [ESC]` with the borderless bold `X` icon button (`.modal-close-icon-btn` + `.drawer-close-icon`).
  - Styled `.modal-index` in `Clash Display` (`--font-display`, matching `.modal-title`) in electric lime (`#D4FF00`).
  - Removed the `ROLE / YEAR / ERA / TOOLS` metadata grid (`.modal-meta-grid`), bottom subtitle/Behance CTA row (`.modal-cta-row`), and `PREV / NEXT` footer bar (`.modal-footer-nav`).
  - Consolidated `01 / CONTEXT`, `02 / DESIGN APPROACH`, and `03 / OUTCOME & CRAFT` into a single `01 / OVERVIEW` (`01 / VISÃO GERAL`) column spanning 2 of 3 columns (`grid-column: span 2`), paired with a dedicated `02 / TOOLS` (`02 / FERRAMENTAS`) column on the 3rd column.
- **Minimal Single-Line Footer (`index.html`, `css/components.css`):** Removed the footer bio and `MAIN` navigation columns, consolidating copyright (`© 2026 LUCAS IGREJA. ALL RIGHTS RESERVED.`) and inline contact links (`EMAIL`, `BEHANCE`, `LINKEDIN`) into a single compact `.footer-bar` with `#D4FF00` lime hover.
- **Cache Busting (`index.html`):** Updated all stylesheet and script query strings to `?v=0.7`.

---

## [0.6] - 2026-11-21

**Git Tag:** `v0.6` · **Archive:** [`./Versions/v0.6/`](./Versions/v0.6/VERSION_INFO.md)

### Changed
- **3-Column Footer Cleanup (`index.html`, `css/components.css`, `js/data/projects.js`, `js/components/portfolio.js`, `js/main.js`):**
  - Removed the `BRASÍLIA, BR · --:-- BRT` live clock indicator (`.footer-clock`, `updateClock()`) from the footer.
  - Removed the `PROJECTS` shortcuts column (`#footerProjectsList`, `renderFooterProjects()`) and updated `.footer-grid` from 4 columns to 3 (`1.5fr 0.85fr 0.95fr`).
  - Removed `WHATSAPP` and `DESIGN SYSTEM` links from the footer `CONTACT ME` column and removed `↗` arrows from `EMAIL` (`E-MAIL`), `BEHANCE`, and `LINKEDIN`.
  - Removed `#backToTopBtn` (`.footer-back-top`) and its scroll-to-top click handler.
- **Career Toggle & Cache Busting (`css/components.css`, `index.html`):** Included the `#2E2E2E` (`var(--text-dim)`) unselected Career toggle color refinement and updated all stylesheet/script query strings in `index.html` to `?v=0.6`.

---

## [0.5.1] - 2026-11-21

**Git Tag:** `v0.5.1` · **Archive:** [`./Versions/v0.5.1/`](./Versions/v0.5.1/VERSION_INFO.md)

### Changed
- **Borderless, Larger Carousel Swipe Buttons (`css/components.css`):** Removed the border/outline from `.carousel-nav-btn`, increased desktop button hit areas and SVG arrows to `56×56` / `32×32` (`44×44` / `26×26` on tablet & mobile `<= 1023px`), and changed hover color to electric lime (`var(--accent-lime)`, `#D4FF00`) with a `3px` directional glide.
- **Cache Busting:** Updated stylesheet and script query strings in `index.html` to `?v=0.5.1`.

---

## [0.5] - 2026-11-21

**Git Tag:** `v0.5` · **Archive:** [`./Versions/v0.5/`](./Versions/v0.5/VERSION_INFO.md)

### Added & Changed
- **Horizontal Projects Carousel (`index.html`, `css/components.css`, `js/motion/animations.js`, `js/components/portfolio.js`, `js/data/projects.js`):** Converted `.projects-stack` into a horizontal CSS scroll-snap carousel showing all 9 projects on a single row with a next-card edge peek, keeping `.projects-rail` (`01 / 09` index counter, `#D4FF00` progress bar, and active project title) on the left on desktop and at the top on tablet/mobile.
- **Architectural Carousel Controls:** Added sharp `0px` square `Prev` / `Next` arrow buttons (`#projectsPrevBtn` / `#projectsNextBtn`) inside `.projects-rail` with `#4A4A4A` borders, crisp white/black hover inversion, disabled boundary states, localized `EN / PT` `aria-label` strings, `ArrowLeft` / `ArrowRight` keyboard navigation, and `requestAnimationFrame`-synced horizontal scroll tracking.
- **Underline-Free Career Toggle (`css/components.css`):** Removed the bottom border underline and bottom padding overrides from `.career-option` and `.career-sep` while preserving the prominent `Clash Display` scale, secondary contrast, and `EN / PT` horizontal glide animation.
- **Cache Busting:** Updated stylesheet and script query strings in `index.html` to `?v=0.5`.

---

## [0.4.3] - 2026-11-21

**Git Tag:** `v0.4.3` · **Archive:** [`./Versions/v0.4.3/`](./Versions/v0.4.3/VERSION_INFO.md)

### Changed
- **About Section Cleanup (`index.html`):** Removed the `.about-actions` (`CAREER EVOLUTION`) CTA from `#about`.
- **High-Visibility Career Toggle (`index.html`, `css/components.css`, `js/components/portfolio.js`):** Upgraded the `PROFESSIONAL EXPERIENCE / SPECIALIZATIONS & DEGREES` (`EXPERIÊNCIA PROFISSIONAL / ESPECIALIZAÇÕES & FORMAÇÃO`) toggle to a prominent `Clash Display` scale (`clamp(1.15rem, 2.2vw, 2rem)`), raised inactive contrast (`--text-secondary`), and added a `2px` `--accent-lime` active underline alongside the `EN / PT` hover/active horizontal glide animation.
- **Disciplines Nested Inside Career & Top Nav `CONTACT` (`index.html`, `js/data/projects.js`, `css/components.css`):** Moved `#disciplines` inside `#career` while preserving its full-bleed ambient band layout, replaced `DISCIPLINES` (`DISCIPLINAS`) with `CONTACT` (`CONTATO`, `#contact`) in the top navigation bar, mobile drawer, and footer `MAIN` column, added `scroll-margin-top: var(--nav-height)` to `.closing-cta-section`, and bumped asset query strings to `?v=0.4.3`.

---

## [0.4.1] - 2026-11-20

**Git Tag:** `v0.4.1` · **Archive:** [`./Versions/v0.4.1/`](./Versions/v0.4.1/VERSION_INFO.md)

### Changed
- **Inline Career Section (`index.html`, `js/data/projects.js`, `js/components/portfolio.js`, `css/components.css`):** Replaced the `OTHER` (`#other` / `EXTRAS`) category and the `Career Evolution` popup modal (`openEvolutionModal`) with a dedicated inline `#career` (`CAREER` / `CARREIRA`) section positioned between **Projects** (`#projects`) and **Disciplines** (`#disciplines`), rendering `PROFESSIONAL EXPERIENCE` (`EXPERIÊNCIA PROFISSIONAL`, 4 roles) and `SPECIALIZATIONS & DEGREES` (`ESPECIALIZAÇÕES & FORMAÇÃO`, 2 entries).
- **Navigation, About CTA & Footer (`index.html`, `js/data/projects.js`):** Reordered top navigation, mobile drawer links, and footer `MAIN` links to `ABOUT`, `PROJECTS`, `CAREER`, `DISCIPLINES` (`SOBRE`, `PROJETOS`, `CARREIRA`, `DISCIPLINAS`), and converted the About `CAREER EVOLUTION` pill CTA into an `<a href="#career">` anchor link.
- **CSS Cleanup & Cache Busting (`css/components.css`, `css/modal.css`, `index.html`):** Moved timeline styling into `css/components.css` with responsive mobile stacking, removed `.disciplines-section` bottom double-border and unused `.other-*` / career modal styles, and bumped asset query strings to `?v=0.4.1`.

---

## [0.4] - 2026-11-20

**Git Tag:** `v0.4` · **Archive:** [`./Versions/v0.4/`](./Versions/v0.4/VERSION_INFO.md)

### Changed
- **Career Evolution Modal Close Button:** Replaced the `CLOSE [ESC]` pill text button with the borderless bold `X` icon (`.modal-close-icon-btn` + `.drawer-close-icon`) matching the slide-out navigation drawer.
- **Career Evolution Modal Header & Footer Cleanup:** Removed the top-left lime `2013—2026` badge (`.modal-index`), the `12+ years evolving...` subtitle, the bottom `LANGUAGES:` metadata label, and the bottom `LINKEDIN ↗` CTA row.
- **Separated Experience & Specializations Sections:** Categorized `DATA.evolution` entries (`experience` vs. `education`) and split the Career Evolution modal into two titled sections (`PROFESSIONAL EXPERIENCE` / `EXPERIÊNCIA PROFISSIONAL` with 4 roles, and `SPECIALIZATIONS & DEGREES` / `ESPECIALIZAÇÕES & FORMAÇÃO` placing `UI/UX & Digital Product Craft` `2026` alongside `B.A. in Advertising & Propaganda` `2010 — 2013`).
- **Cache Busting:** Updated stylesheet and script query strings in `index.html` to `?v=0.4`.

---

## [0.3.1] - 2026-11-20

- **Git Tag:** [`v0.3.1`](https://github.com/lucasigreja5/Design-Portfolio/releases/tag/v0.3.1)
- **Archived Snapshot:** [`Versions/v0.3.1/`](./Versions/v0.3.1/VERSION_INFO.md)

### Fixed
- **Monotonic Projects Counter Scrolling (`js/motion/animations.js`):** Replaced the threshold-based `IntersectionObserver` with a `requestAnimationFrame`-throttled monotonic scroll-anchor scan across all `.project-card` elements plus a `240ms` directional vertical glide on `#stickyCounterNum`, eliminating back-and-forth counter jumps on Tablet and Mobile.

### Changed
- **Projects Rail Cleanup (`index.html`, `css/components.css`, `js/components/portfolio.js`, `js/motion/animations.js`):** Removed the `.rail-era` subtitle (`"2026 · DIGITAL PRODUCT"`, `"2019–2022 · BRAND SYSTEMS"`, `"2015–2018 · CAMPAIGNS & PRINT"`) from the Projects index rail (preserving `era` inside Case-Study Modals), tuned desktop `--rail-block-h` to `190px`, compacted the tablet/mobile sticky HUD to 2 clean rows, and updated asset cache-bust query strings to `?v=0.3.1`.

---

## [0.3] - 2026-11-20

- **Git Tag:** [`v0.3`](https://github.com/lucasigreja5/Design-Portfolio/releases/tag/v0.3)
- **Archived Snapshot:** [`Versions/v0.3/`](./Versions/v0.3/VERSION_INFO.md)

### Changed
- **Borderless Hamburger & Clean Slide-Out Drawer (`<= 1023px`):** Removed the square outline from `#mobileMenuBtn` leaving a bold 3-bar icon, updated the right-to-left drawer close button to a matching borderless bold `X` icon, and removed the `NAVIGATION` header label and drawer Brasília/BRT footer.
- **Sticky Mobile Projects Index HUD (`<= 1023px`):** Kept `.projects-rail` pinned directly below `.site-header` while project cards scroll underneath, updating `01 / 09`, active era/title, and `#D4FF00` progress bar dynamically.
- **Contact & Language Switcher Refinements:** Removed the `COPY EMAIL` button from `#contact`, hardened `#langToggle` clicks across both options and `/`, and added `?v=0.3` cache-busting query strings to CSS/JS tags in `index.html`.
- **Cleaner Projects & Disciplines:** Removed the centered `VIEW CASE` hover badge inside project frames and the floating `VIEW CASE` custom cursor tooltip on project cards; removed `// DISCIPLINES //` and the deliverables subtext beneath `#disciplineCopy`.

### Added (Temporary Pre-v1.0 QA)
- Added [`js/dev/viewport-toggle.js`](./js/dev/viewport-toggle.js) (`QA | WEB | TABLET 820 | MOBILE 390` floating preview switcher) — scheduled for removal before `v1.0`.

---

## [0.2] - 2026-11-20

- **Git Tag:** [`v0.2`](https://github.com/lucasigreja5/Design-Portfolio/releases/tag/v0.2)
- **Archived Snapshot:** [`Versions/v0.2/`](./Versions/v0.2/VERSION_INFO.md)

### Changed
- **Top Nav `EN / PT` Switcher:** Styled the language toggle to match top navigation links (`Clash Display`, borderless) using the Disciplines transition—active language renders in `#D4FF00` with a subtle shift, inactive in `#2E2E2E`.
- **Hero Cleanup:** Removed the 4-column secondary metadata strip above the hero headline and the `SCROLL TO EXPLORE ↓` overlay CTA inside the hero image.
- **About Cleanup:** Removed the tool tag pills (`FIGMA`, `ILLUSTRATOR`, `INDESIGN`, `PHOTOSHOP`, `MOTION`) and `BEHANCE ARCHIVE ↗` button beneath the About statement, keeping `CAREER EVOLUTION`.
- **Projects Layout:** Removed the discipline category filter bar above the projects stack, removed the `ACTIVE INDEX` subtitle, and bottom-aligned the sticky `01–09` index rail with the project cards to match the Figma layout.

---

## [0.1] - 2026-11-19

- **Git Tag:** [`v0.1`](https://github.com/lucasigreja5/Design-Portfolio/releases/tag/v0.1)
- **Archived Snapshot:** [`Versions/v0.1/`](./Versions/v0.1/VERSION_INFO.md)

### Added — Phase 1: Design System v2.0
- Formalized **Design System v2.0** in [`design.md`](./design.md), [`css/tokens.css`](./css/tokens.css), and [`css/base.css`](./css/base.css) with pure `#000000` monochrome surfaces, `#282828` hairlines, `#2E2E2E` dim display text, `#FFFFFF` pill CTAs, single surgical `#D4FF00` accent, ALL-CAPS `Clash Display` (`Syne` fallback) + `Inter` + `JetBrains Mono`, and `0px` sharp frames vs `9999px` pills.
- Built [`design-system.html`](./design-system.html) interactive specimen with click-to-copy color swatches, 12-col/4-col Grid Overlay toggle, `EN / PT` language switcher, live `BRT` clock, and motion demos.

### Added — Phase 2: Full Portfolio & Cross-Machine Handoff
- Implemented [`index.html`](./index.html), [`css/components.css`](./css/components.css), [`css/modal.css`](./css/modal.css), [`js/data/projects.js`](./js/data/projects.js), [`js/components/portfolio.js`](./js/components/portfolio.js), [`js/motion/animations.js`](./js/motion/animations.js), and [`js/main.js`](./js/main.js) from Figma [`Desktop - 1` (`node-id=10:57`)](https://www.figma.com/design/RTPAVFPcYYvESGK77dI0XJ/Portfolio-Page?node-id=10-57&t=sjIMgLu0z6p0BB1K-1).
- Migrated all **9 Behance projects** (*Sonar BSB*, *Olivia's Coffee Beans*, *GDF UnDF*, *GDF Secretaria de Economia*, *GDF Clube de Desconto*, *GDF Fábrica Social*, *Champion Volvo Novo XC60*, *Champion Volvo Brasília Design*, *CAU/BR Informes Publicitários*) with bilingual `EN / PT-BR` parity, discipline filtering, sticky `01–09` rail, Case-Study Modal, Career Evolution Modal (6 milestones), and GSAP ScrollTrigger choreography.
- Downloaded local ambient hero artwork to [`assets/hero-ambient.png`](./assets/hero-ambient.png) (`146,551` bytes) with zero temporary external asset URLs.
- Added cross-machine handoff documentation ([`HANDOFF.md`](./HANDOFF.md), [`README.md`](./README.md), [`docs/`](./docs/CONVERSATION_HISTORY.md)), local preview servers ([`scripts/serve.sh`](./scripts/serve.sh), [`scripts/serve.ps1`](./scripts/serve.ps1)), and versioning automation ([`VERSION`](./VERSION), [`Versions/`](./Versions/README.md), [`scripts/release-version.sh`](./scripts/release-version.sh)).
