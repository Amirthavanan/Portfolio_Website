# Amirthavanan N — AI Engineer Portfolio

A single-page portfolio built with **HTML, CSS, and Bootstrap 5** (no React/build step required) — plus a
few lightweight JS libraries for polish: AOS (scroll reveals), Typed.js (hero typing effect), Chart.js
(skills radar), and a hand-rolled Canvas neural-network background.

## How to run it

No build step needed. Either:
- Open `index.html` directly in a browser, or
- Serve it locally (recommended, avoids some browser file:// restrictions):
  ```
  cd portfolio
  python3 -m http.server 8080
  ```
  then visit `http://localhost:8080`.

## File structure

```
portfolio/
  index.html          → all 14 sections
  css/style.css        → design system (glass, neon, tokens, responsive rules)
  js/script.js          → all data (projects, tech stack) + interactions
  assets/
    Amirthavanan-Resume.pdf  → placeholder — replace with your real resume
README.md
```

## Things to personalize before publishing

1. **Resume** — replace `assets/Amirthavanan-Resume.pdf` with your real resume (same filename, or update
   the `href` in `index.html` if you rename it).
2. **Social links** — in `index.html`, search for `href="#"` in the social-icon rows (hero, contact,
   footer) and swap in your real LinkedIn / GitHub / Medium / LeetCode / Hugging Face / Kaggle URLs.
3. **Email** — replace `amirthavanan@example.com` (hero footer + contact section) with your real email.
4. **Photo** — the hero currently shows a glowing "AN" monogram (`.avatar-inner` in `index.html`). To use a
   real photo instead, replace that div's content with an `<img>` tag pointing to a photo in `assets/`.
5. **GitHub live stats** — open `js/script.js` and set `GITHUB_USERNAME = "yourusername"` near the top to
   pull real public-repo/follower stats from the GitHub API.
6. **Contact form** — the form is EmailJS-ready but currently simulates sending locally. To wire it up:
   - Create a free account at emailjs.com, set up a service + template.
   - Add the EmailJS SDK script tag to `index.html` (`<script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"></script>`).
   - Fill in `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `EMAILJS_PUBLIC_KEY` at the top of `js/script.js`.
7. **Project links** — each project card in `js/script.js` (the `projects` array) has `github`/`demo`
   fields currently set to `"#"` — point these at your real repos/demos.

## Notes on the build

- Everything (Hero, About, Tech Stack, Projects, Architecture, Experience, Certifications, Education,
  Skills Radar, GitHub Stats, Testimonials, Blog, Contact, Footer) lives in `index.html`, driven by data
  objects in `js/script.js` — update content there rather than hand-editing repeated markup.
- Testimonials and Blog sections are clearly marked as placeholders — swap in real content when you have it.
- Dark mode is the default; the navbar toggle switches to a simplified light palette (not a full redesign).
- Respects `prefers-reduced-motion` and keeps visible focus states for keyboard navigation.
