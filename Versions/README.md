# Portfolio Version Archive (`Versions/`)

This folder preserves immutable, runnable snapshots of every released version of **Lucas Igreja — Portfolio** so you can preview past builds or revert changes cleanly at any time.

---

## How Versioning Works

- **Repository Root (`/`):** Always holds the active, deployable website so `http://localhost:4173/` and GitHub Pages (`/`) always serve the latest release.
- **Current Version File ([`../VERSION`](../VERSION)):** Stores the active version string (`1.0`).
- **Release History ([`../CHANGELOG.md`](../CHANGELOG.md)):** Records what changed in each version.
- **Version Archives (`Versions/vX.Y/`):** Frozen snapshots of the deployable site at each release milestone.
- **GitHub Sync (Annotated Tags):** Every release has a matching Git tag (`v0.1`, `v0.2`, ...) visible in GitHub's **Tags / Releases** view.

### What Each Archive Contains
Each `Versions/vX.Y/` folder includes only the self-contained site files needed to preview or restore that release:
- `index.html`, `design-system.html`, `design.md`
- `assets/`, `css/`, `js/`
- `VERSION_INFO.md` (release metadata, base commit, preview URLs, and restore commands)

Excluded from snapshots: `.git/`, `Versions/` (prevents recursion), `docs/`, `scripts/`, and `.DS_Store`. Because Git is content-addressed, unchanged files inside `Versions/vX.Y/` are deduplicated automatically and do not bloat repository storage.

---

## Archive Index

| Version | Date | Archive | Git Tag | Summary |
| :--- | :--- | :--- | :--- | :--- |
| **v1.0** | 2026-12-09 | [`./v1.0/`](./v1.0/VERSION_INFO.md) | `v1.0` | Public v1.0 launch: added high-contrast B&W `4:5` `#about` portrait (`assets/about-portrait.jpg`), removed dev QA viewport toggle (`js/dev/viewport-toggle.js`), and bumped production `?v=1.0` bundle |
| **v0.13.1** | 2026-12-09 | [`./v0.13.1/`](./v0.13.1/VERSION_INFO.md) | `v0.13.1` | Upgraded `60 fps` 3D isometric Hero showreels (`13/17` animated desktop / `12/16` mobile cards w/ Light-Mode Sonar & latest covers/boards), UI/UX-first EN/PT positioning, and `LUCAS-IGREJA.ME` header wordmark |
| **v0.13** | 2026-12-09 | [`./v0.13/`](./v0.13/VERSION_INFO.md) | `v0.13` | Widened `1280px` editorial modal, `#galleryLightbox` fullscreen zoom/pan/swipe viewer, `15` responsive `1080×1350` (`4:5`) mobile portrait boards (`*-mobile.png`), and `3` re-rendered `720×900` `60 fps` mobile reels (`gdf-cic`, `gdf-undf`, `champion-volvo`) |
| **v0.12.2** | 2026-12-08 | [`./v0.12.2/`](./v0.12.2/VERSION_INFO.md) | `v0.12.2` | Human-voice bilingual (`EN / PT-BR`) copy overhaul, Light-Mode Sonar BSB `60 fps` reels, 6 unified `1920×1080` product editorial boards (`Sonar BSB` & `Olivia's Coffee Beans`), and updated `TOOLS` lists across all 5 active projects |
| **v0.12.1** | 2026-12-08 | [`./v0.12.1/`](./v0.12.1/VERSION_INFO.md) | `v0.12.1` | Upgraded UnDF (brand evolution, manual, merch, brand-first cover & 60 fps reels), consolidated Champion Volvo into `01–05` (`01–03` boards & 60 fps reels), upgraded CIC 2022 (brand-first cover, concept/system/rollout boards & 60 fps reels), and introduced Cover-First + Hover-to-Play video UX |
| **v0.12** | 2026-12-08 | [`./v0.12/`](./v0.12/VERSION_INFO.md) | `v0.12` | Product-first bilingual (`EN / PT-BR`) copy overhaul across Hero, About, all 10 Case Studies, Disciplines, Closing CTA, and 4-row `SPECIALIZATIONS & DEGREES` (Google UX, AI CERTs, IBM GenAI, 2x Gran Faculdade postgrads), plus `.hero-headline` 2-line Desktop clamp fix |
| **v0.11** | 2026-12-07 | [`./v0.11/`](./v0.11/VERSION_INFO.md) | `v0.11` | Dual desktop (`1280×720`) & mobile (`720×900` `4:5`) `12.00s` · `60 fps` 3D isometric multi-screen Hero Banner showreels (all 6 live projects animated) with `object-fit: cover`, `(max-width: 767px)` switching, and `IntersectionObserver` control |
| **v0.10** | 2026-12-07 | [`./v0.10/`](./v0.10/VERSION_INFO.md) | `v0.10` | Editorial MP4 showcase reels for Sonar BSB and Olivia's Coffee Beans, smart carousel/modal playback, reduced-motion fallback, and HTTP 206 Range server support |
| **v0.9.6** | 2026-11-25 | [`./v0.9.6/`](./v0.9.6/VERSION_INFO.md) | `v0.9.6` | Usability, stability, accessibility, PT parity, scroll-lock, and mobile modal/touch polish ahead of v0.10 |
| **v0.9.5** | 2026-11-25 | [`./v0.9.5/`](./v0.9.5/VERSION_INFO.md) | `v0.9.5` | Contact `EMAIL / BEHANCE / LINKEDIN` dimmed typographic row with lime hover/click highlight and centered copyright footer |
| **v0.9.4** | 2026-11-24 | [`./v0.9.4/`](./v0.9.4/VERSION_INFO.md) | `v0.9.4` | Discipline-only project subtitles, single-line desktop titles, GDF CIC 2022 project + stationery mockup, and active nav lime highlight |
| **v0.9.3** | 2026-11-24 | [`./v0.9.3/`](./v0.9.3/VERSION_INFO.md) | `v0.9.3` | Pulled Behance assets (`03–09`) + stationery (`03–06`) & print campaign (`07–08`) studio mockups across all 9 projects |
| **v0.9.2** | 2026-11-24 | [`./v0.9.2/`](./v0.9.2/VERSION_INFO.md) | `v0.9.2` | Disambiguated modal project (`PREV/NEXT PROJECT`, mobile `01/09`) vs. hover/swipe gallery chevrons & Arrow/Shift+Arrow shortcuts |
| **v0.9.1** | 2026-11-24 | [`./v0.9.1/`](./v0.9.1/VERSION_INFO.md) | `v0.9.1` | Modal gallery inside-image carousel buttons, removed gallery caption/counter & Behance CTA, and moved EN/PT-styled demo link into Tools column |
| **v0.9** | 2026-11-24 | [`./v0.9/`](./v0.9/VERSION_INFO.md) | `v0.9` | Behance assets, custom 3D mockups, and interactive modal gallery + demo CTAs for projects 01–02 |
| **v0.8.2** | 2026-11-24 | [`./v0.8.2/`](./v0.8.2/VERSION_INFO.md) | `v0.8.2` | Improved readability of unselected Disciplines text over full-bleed background images |
| **v0.8.1** | 2026-11-23 | [`./v0.8.1/`](./v0.8.1/VERSION_INFO.md) | `v0.8.1` | Single-line ellipsis truncation on mobile Projects carousel card titles |
| **v0.8** | 2026-11-23 | [`./v0.8/`](./v0.8/VERSION_INFO.md) | `v0.8` | Bespoke Hero UI/brand collage PNG, 3-layer crossfading Disciplines PNGs, and silent EN/PT switching |
| **v0.7.2** | 2026-11-23 | [`./v0.7.2/`](./v0.7.2/VERSION_INFO.md) | `v0.7.2` | Consistent `PREV / NEXT` rolling-text stepper in modal header & Projects carousel (Desktop/Tablet) |
| **v0.7.1** | 2026-11-21 | [`./v0.7.1/`](./v0.7.1/VERSION_INFO.md) | `v0.7.1` | Card Title H3 lime Overview/Tools titles, Body Standard tools list, and carousel-style modal navigation buttons |
| **v0.7** | 2026-11-21 | [`./v0.7/`](./v0.7/VERSION_INFO.md) | `v0.7` | Single-line contact footer and redesigned project case-study popups |
| **v0.6** | 2026-11-21 | [`./v0.6/`](./v0.6/VERSION_INFO.md) | `v0.6` | Clean 3-column footer without BRT clock, project shortcuts, WhatsApp/Design System links, arrow icons, or Back-to-Top button |
| **v0.5.1** | 2026-11-21 | [`./v0.5.1/`](./v0.5.1/VERSION_INFO.md) | `v0.5.1` | Borderless larger Projects carousel swipe buttons with electric lime hover |
| **v0.5** | 2026-11-21 | [`./v0.5/`](./v0.5/VERSION_INFO.md) | `v0.5` | Horizontal Projects carousel with architectural nav buttons and underline-free Career toggle |
| **v0.4.3** | 2026-11-21 | [`./v0.4.3/`](./v0.4.3/VERSION_INFO.md) | `v0.4.3` | Remove About Career CTA, elevate Career toggle visibility, nest Disciplines inside Career, and switch top nav Disciplines to Contact |
| **v0.4.1** | 2026-11-20 | [`./v0.4.1/`](./v0.4.1/VERSION_INFO.md) | `v0.4.1` | Replaced Other section and Career Evolution modal with inline Career section between Projects and Disciplines |
| **v0.4** | 2026-11-20 | [`./v0.4/`](./v0.4/VERSION_INFO.md) | `v0.4` | Redesigned Career Evolution modal with experience/specializations split and bold X close |
| **v0.3.1** | 2026-11-20 | [`./v0.3.1/`](./v0.3.1/VERSION_INFO.md) | `v0.3.1` | Monotonic project index scrolling and removal of era subtitle from projects rail |
| **v0.3** | 2026-11-20 | [`./v0.3/`](./v0.3/VERSION_INFO.md) | `v0.3` | Borderless hamburger & drawer, sticky mobile index, QA viewport switcher, and cleaner projects/disciplines |
| **v0.2** | 2026-11-20 | [`./v0.2/`](./v0.2/VERSION_INFO.md) | `v0.2` | Refined nav `EN / PT` toggle, minimal hero/about, and bottom-aligned projects index |
| **v0.1** | 2026-11-19 | [`./v0.1/`](./v0.1/VERSION_INFO.md) | `v0.1` | Initial portfolio baseline — Design System v2.0 + Phase 2 (all 9 Behance projects, `EN / PT-BR`) |

---

## Creating a New Version (e.g., `0.2`)

Whenever root changes are ready to freeze as a new release:

```bash
./scripts/release-version.sh 0.2 "Short summary of changes"
```

Then:
1. Add a `## [0.2]` entry in [`../CHANGELOG.md`](../CHANGELOG.md) and a row in the **Archive Index** table above.
2. Commit, tag, and push both branch and tag to GitHub:

```bash
git add -A
git commit -m "v0.2: Short summary of changes"
git tag -a v0.2 -m "Version 0.2 — Short summary of changes"
git push origin main --follow-tags
```

> **Note:** `scripts/release-version.sh` refuses to overwrite an existing `Versions/vX.Y/` directory so archived versions remain immutable.

---

## Previewing an Archived Version Locally

Because all CSS, JS, and asset paths are relative, any archived version runs directly from the local preview server (`./scripts/serve.sh`):

- **v0.7.1 Portfolio:** http://localhost:4173/Versions/v0.7.1/
- **v0.7.1 Design System:** http://localhost:4173/Versions/v0.7.1/design-system.html
- **v0.3 Portfolio:** http://localhost:4173/Versions/v0.3/
- **v0.3 Design System:** http://localhost:4173/Versions/v0.3/design-system.html
- **v0.2 Portfolio:** http://localhost:4173/Versions/v0.2/
- **v0.2 Design System:** http://localhost:4173/Versions/v0.2/design-system.html
- **v0.1 Portfolio:** http://localhost:4173/Versions/v0.1/
- **v0.1 Design System:** http://localhost:4173/Versions/v0.1/design-system.html

---

## Reverting to a Previous Version

### Option A — Quick Folder Restore (Recommended)
Copy a snapshot directly back into the repository root, inspect `git diff`, and commit:

```bash
cp -R Versions/v0.1/{index.html,design-system.html,design.md,assets,css,js} .
```

### Option B — Restore via Git Tag
Restore the exact deployable files recorded on tag `v0.1`:

```bash
git checkout v0.1 -- index.html design-system.html design.md assets css js
```
