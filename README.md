# Ad Therapist — Portfolio

A hand-built, no-build portfolio site for **Ad Therapist** (`@adtherapist` on TikTok): an advertising therapist, voice artist and storyteller.

**Concept:** an editorial "ad clinic" zine. Warm paper, ink black, prescription cobalt, orange highlights and butter-yellow notes — built around the line *"Make them listen."*

---

## Live site

**<https://ad-therapist-portfolio.vercel.app>**

- GitHub repo: <https://github.com/Kafeedos/ad-therapist-portfolio> (public, `main`)
- Vercel project: <https://vercel.com/fidzs-projects/ad-therapist-portfolio>

Every push to `main` on GitHub triggers a new production deployment on Vercel automatically (no build step, static files served from the repo root).

### Open it locally

**Option 1 — double-click `index.html`.** Everything (fonts, images, clips, scripts) is local and relative, and the page was tested opening directly from disk in Chrome.

**Option 2 — serve it locally** (closest to production):

```powershell
cd C:\Users\Fidz\Projects\ad-therapist-portfolio
python -m http.server 4173
```

Then open <http://localhost:4173>. No build step, no dependencies, no network access needed to view the site (outbound links to TikTok and `mailto:` links are the only external destinations).

---

## What's on the page

| Section | What it does |
| --- | --- |
| **Hero** | "Make them *listen.*" headline, rotating bio sticker, portraiture, "Now playing" clip button |
| **Marquee** | Cobalt ticker: Voiceovers ✦ Advertising ✦ Storytelling ✦ Make them listen |
| **01 / Selected Work** | Eight clips with category filters, view counts, badges, descriptions and full-clip playback |
| **02 / The Prescription** | Three service cards: Advertising, Voiceovers, Storytelling ("Rx / 01–03") |
| **03 / The Session** | Three-step process: Diagnose → Prescribe → Deliver |
| **04 / The Therapist** | About Damilola Abigail, with portrait + "DON'T SCROLL" polaroid collage, a quote from her own work and TikTok stats |
| **05 / Next Session** | Email CTA, one-click copy-email button and a "What to bring" enquiry checklist |
| **Footer** | Contact/nav links, giant outlined wordmark, back-to-top |

### Interactions

- **Filters** — All / Voiceovers / Advertising / Storytelling, with live card count (08 / 06 / 05 / 02) and a staggered entrance animation. Works with keyboard (`Tab`, `Enter`/`Space`).
- **Clip lightbox** — click any card or the hero's "Now playing" button. Native `<dialog>` with a local MP4, clip details, view count, a link to the original TikTok post, Prev/Next and arrow-key navigation. Prev/Next step through the clips in the **currently filtered** set.
- **Hover previews** — on desktop pointers, hovering a card for ~0.26s starts a muted, looping preview. Only one plays at a time; leaving stops and resets it.
- **Mobile menu** — full-screen menu under 980px; locks the page behind it, moves focus into the menu, closes on `Esc`, link click or resize, and returns focus to the toggle when closed with `Esc`.
- **Copy email** — copies `youradtherapist@gmail.com` with a live-region confirmation and a legacy fallback.
- **Reduced motion** — animations, reveals, auto-rotating sticker, marquee and hover previews are disabled; content is shown immediately.
- **No JavaScript** — every card and section stays visible; inert filter and overlay controls are hidden.

Tested in Chrome at 320, 360, 375, 390, 414, 480, 600, 601, 720, 768, 834, 900, 980, 981, 1024, 1180, 1280, 1366, 1440 and 1920px widths, with no horizontal overflow. Axe (WCAG 2.1 A/AA + best practices) reports zero violations on desktop and mobile.

---

## Content: what's real and what's framing

Everything about Ad Therapist's identity, work, words, stats and contact details comes from the public TikTok profile **<https://www.tiktok.com/@adtherapist>**, captured on **28 December 2026** and stored in `data.json`.

- **Real / captured**
  - Display name, handle, bio (`Your message deserves a voice worth hearing. / Advertising | Voiceovers | Storytelling / youradtherapist@gmail.com`) and avatar.
  - The name **Damilola Abigail**, taken from the email address in the bio.
  - The 8 selected clips: cover images, original audio/video files (as served by TikTok's embed), captions/descriptions, view counts at capture (427, 135, 206, 624, 208, 247, 212, 354) and links to the original posts.
  - Profile stats: **1.4K+ likes** (1,407 at capture) and **20+ clips** (21 videos on the profile at capture; 11 entries were individually captured into `data.json`, and 8 of those appear in Selected Work).
  - The quotes in the About section and the "Know your audience" card are her own words from her videos.
- **Deliberately qualified**
  - **Peak Milk is a spec piece**, not a client. The card badge says "Spec voiceover" and the lightbox says "self-initiated … spec piece".
  - **Ninni's Touch Cakes** is labelled "Festive voiceover" (from her caption: *"Here's a voiceover I did for Ninni's Touch Cakes"*), without asserting a client relationship.
  - **Tab Glossify** is labelled "Brand content" / an honest review, matching her caption.
  - TikTok view counts are dated **"captured Dec 2026"** and are not live. The footer links to TikTok for current numbers.
- **Written as portfolio framing (edit to taste)**
  - The services lists, process steps ("Diagnose / Prescribe / Deliver"), enquiry checklist and most connective copy are sample positioning written for this site — not claims of credentials, clients, awards or results. Adjust them to match how Cleogene actually works.

No invented testimonials, client logos, metrics or credentials appear on the page.

---

## Project structure

```text
ad-therapist-portfolio/
├── index.html              # Semantic markup + work cards + lightbox
├── styles.css              # Design tokens, layout, animation, responsive rules
├── script.js               # Filters, previews, lightbox, menu, reveal, copy-email
├── data.json               # Raw captured TikTok profile + video metadata (reference)
├── README.md
└── assets/
    ├── fonts/              # Self-hosted WOFF2: Bricolage Grotesque, Instrument Serif,
    │                       # Instrument Sans, DM Mono
    ├── img/
    │   ├── avatar.jpg      # Profile photo (528×528)
    │   ├── about.jpg       # About portrait (800×1067)
    │   ├── polaroid.jpg    # "DON'T SCROLL" polaroid (720×1080)
    │   ├── work-0,2,4,6,7,8,9,10.jpg   # Optimised clip covers (720×960)
    │   └── og-image.jpg    # 1200×630 social share card
    └── video/
        └── work-0,2,4,6,7,8,9,10.mp4  # Local clips for the 8 selected works
```

Total size: ~27 MB, mostly the eight MP4 clips (all load lazily — only posters load with the page).

### Mapping: clip → card → files

| # | Card / lightbox title | Work ID | TikTok video ID | Cover | Video | Views |
| --- | --- | --- | --- | --- | --- | --- |
| 01 | If I voiced Peak Milk | `peak-milk` | 7718763557759896838 | `work-8.jpg` | `work-8.mp4` | 427 |
| 02 | Ninni's Touch Cakes | `ninnis` | 7719857658307562773 | `work-7.jpg` | `work-7.mp4` | 135 |
| 03 | A voice worth stopping for | `manifesto` | 7718358916798696725 | `work-0.jpg` | `work-0.mp4` | 206 |
| 04 | The voice reel | `voice-reel` | 7718383934983261460 | `work-10.jpg` | `work-10.mp4` | 624 |
| 05 | More than a nice voice | `more-than-nice-voice` | 7722451943137889557 | `work-2.jpg` | `work-2.mp4` | 208 |
| 06 | Tab Glossify lip oil | `tab-glossify` | 7720973452798119188 | `work-4.jpg` | `work-4.mp4` | 247 |
| 07 | Know your audience | `know-audience` | 7720576215286811905 | `work-6.jpg` | `work-6.mp4` | 212 |
| 08 | Can you put a face to these voices? | `voices` | 7718753559348825365 | `work-9.jpg` | `work-9.mp4` | 354 |

---

## Editing guide

- **Clip info lives in two places.** Card markup (cover, badge, views, title, line, `data-category`) is in `index.html`; lightbox details (title, kicker, categories, views, video, poster, TikTok URL, description) are in the `WORKS` object at the top of `script.js`. The `data-work` / `data-work-trigger` IDs must match. Keep view counts in sync in both places.
- **Filters** read `data-category` on each card (`voiceovers`, `advertising`, `storytelling`). If you add or remove a category from a card, update the matching filter button `.filter[data-filter="…"] span` counts in `index.html`.
- **Contact details** (`youradtherapist@gmail.com`, `@adtherapist`) and the TikTok URL appear in several `mailto:`, `href`, `data-copy` and `WORKS` locations — search and replace across `index.html` and `script.js`.
- **Colours and type tokens** live at the top of `styles.css` (`--paper`, `--ink`, `--blue`, `--orange`, `--butter`, font stacks, easing).
- **Date-sensitive copy**: the "08" clip count, hard-coded filter counts, "20+ clips" stat and "© 2026" are static text. Update them when the catalogue changes.
- **OG image / social meta**: `assets/img/og-image.jpg` is 1200×630. `og:url`, `og:image`, `twitter:image` and `<link rel="canonical">` point at the absolute production URL `https://ad-therapist-portfolio.vercel.app/`. If the site moves to a custom domain, search and replace that origin in `index.html` (5 places in `<head>`).

---

## Deploying

Already deployed: **GitHub → Vercel** (Vercel GitHub App installed on the `Kafeedos/ad-therapist-portfolio` repo only).

- **To update the site**: commit and `git push` to `main`. Vercel builds and promotes the new deployment in a few seconds.
- **To deploy elsewhere**: it is a plain static folder — GitHub Pages, Netlify, Cloudflare Pages or any web server works. No build command; publish directory is the repo root (`index.html` at the root). HTTPS is recommended so the Clipboard API path is used (the `execCommand` fallback still works on `file://` and plain HTTP).
- **Custom domain**: add it in Vercel under the project's Domains settings, then update the absolute URLs in `index.html` as noted above.

---

## Credits & practical notes

- **Fonts**: Bricolage Grotesque, Instrument Serif, Instrument Sans and DM Mono, self-hosted from WOFF2 files under the SIL Open Font License (via Google Fonts). No external font requests at runtime.
- **Images and clips**: sourced from the public `@adtherapist` TikTok profile on 28 Dec 2026. All rights remain with Ad Therapist / the respective creators and brands (Peak Milk, Ninni's Touch Cakes, Tab Glossify are referenced only as subjects of the clips). Replace or remove them if the owner asks.
- **Videos**: 8 of the 11 captured entries are used. The other three were left out of the work grid: one intro/photo entry had no video file, and two were teaser posts (*"I'll tell you later"* and *"Stay tuned, something is coming"*). TikTok's CDN URLs are signed and expire, which is why the clips are stored locally.
- **No analytics, tracking or third-party embeds** are included.
- `script.js` uses only browser APIs (`IntersectionObserver`, native `<dialog>`, `<video>`, `navigator.clipboard` with fallback); no libraries or framework.
