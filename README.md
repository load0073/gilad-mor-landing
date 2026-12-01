# Gilad Mor – personal landing page

A single static page (HTML + CSS + a little vanilla JavaScript). Bilingual: Hebrew (default, right-to-left) and English, switched with the button in the header. The choice is remembered in the browser's localStorage; `?lang=en` or `?lang=he` in the address also works. No cookies, trackers or external requests.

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

Put `index.html`, `styles.css` and `script.js` at the root of the repository (or in `/docs`), then enable Pages in the repository settings for that branch/folder.

Once the public address is known, you can add `<meta property="og:url" content="…">` and a `<link rel="canonical" href="…">` in `index.html`, and an `og:image` if you want a picture in link previews.
