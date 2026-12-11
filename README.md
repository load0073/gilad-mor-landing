# Gilad Mor – personal landing page

A single static page (HTML + CSS + a little vanilla JavaScript: `lang-init.js` sets the language before first paint, `script.js` does the rest). Bilingual: Hebrew (default, right-to-left) and English, switched with the button in the header. The choice is remembered in the browser's localStorage; `?lang=en` or `?lang=he` in the address also works. No cookies, trackers or external requests.

## Build

None. There is no build step and nothing to install.

## Run locally

Serve this folder with any static web server, for example:

```
npx serve .
# or
python3 -m http.server 8000
```

then open the address it prints.

## Publish on GitHub Pages

`.github/workflows/pages.yml` deploys `index.html`, `styles.css`, `script.js` and `lang-init.js` on every push to `main`. One-time setup: Settings → Pages → Source: **GitHub Actions**. The site URL will be `https://load0073.github.io/gilad-mor-landing/` (already used in the canonical, hreflang, og:url and JSON-LD tags; update them if you use a custom domain).

A Content-Security-Policy meta tag allows only same-origin scripts and styles, so keep scripts in separate files (no inline `<script>` or `style=""`).

Optional: add a 1200×630 `og:image` and switch `twitter:card` to `summary_large_image` for link previews with a picture.
