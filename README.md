# Indah Tri Hartini — Accounting, with intention.

A self-contained, responsive CV website in warm brown and blush pink. Includes an original interactive SVG study, an afternoon/evening theme, gentle animations, a career timeline, project links, filterable publications, education, skills, and the original downloadable CV.

See **[BACA_DULU.md](BACA_DULU.md)** for the full Indonesian setup and editing guide.

## GitHub Pages

Place `index.html`, `styles.css`, `script.js` and `assets/` at the repository root. In **Settings → Pages**, choose **Deploy from a branch → main → / (root)**, then save. No build or dependency installation is needed. All asset URLs are relative, supporting both user sites and project sites.

## Local preview

```bash
python3 -m http.server 8000
```

Or, with Node.js:

```bash
npm run dev
```

## Content and design

Professional facts are adapted from `CV_Indah_Tri_Hartini.pdf` supplied in November 2026, with the Best Graduate Award added from the owner’s subsequent instruction. Research publication status and prototype status are explicitly distinguished. Project illustrations are conceptual. The room/editorial direction is inspired by [Sara Chrouf’s website](https://sarachrouf.com/), with an original accounting-specific SVG scene, copy, layout and brown–pink palette. No source site's code or visual assets are bundled.

Fonts are locally bundled subsets of Latin Modern Roman and Noto Sans Symbols; their license notices are in `assets/`. The remaining interface uses system fonts. There are no external runtime libraries, analytics, autoplay audio, authentication requirements or API keys. Contact uses mailto and clipboard actions; it is not a backend contact form.

Motion can be paused, operating-system reduced-motion preferences are respected, details work without JavaScript, and all CV text remains available without JavaScript. Theme and motion preferences use optional browser local storage.
