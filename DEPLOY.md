# NimbusFlow landing page: deployment manifest

## Service

GitHub Pages (free tier, no credit card, no paid plan).

- Repository: `https://github.com/TLNKhanh/nimbusflow` (public)
- Live URL: `https://tlnkhanh.github.io/nimbusflow/`
- Source: branch `main`, folder `/` (root)
- Build: none. The site is static HTML, CSS and JS, so no build command or output directory is needed.
- Environment variables: none.
- Config files: none required. GitHub Pages serves the files as-is.

## Reproduce from scratch

Requirements: `git`, `gh` (GitHub CLI) logged in as an account that can create public repos.

```bash
git clone https://github.com/TLNKhanh/nimbusflow.git
cd nimbusflow

# Option A: enable Pages through the API. Run once; a second POST returns an error
# because Pages already exists. Check first with: gh api repos/TLNKhanh/nimbusflow/pages
gh api -X POST repos/TLNKhanh/nimbusflow/pages -f 'source[branch]=main' -f 'source[path]=/'

# Option B: Settings > Pages > Build and deployment > Source: "Deploy from a branch",
# Branch: main, Folder: / (root), then Save.
```

Wait 30 to 90 seconds after the first push or Pages change, then check:

```bash
curl -sI https://tlnkhanh.github.io/nimbusflow/ | head -1   # expect: HTTP/2 200
```

## Local preview (testing only, not hosting)

```bash
python3 -m http.server 8731 --bind 127.0.0.1
# open http://127.0.0.1:8731/
```

## Files

| Path | Purpose |
| --- | --- |
| `index.html` | Markup, metadata, Open Graph, Twitter Card, canonical, JSON-LD (SoftwareApplication) |
| `styles.css` | Design tokens in `:root`, responsive layout, all interaction states |
| `script.js` | Mobile nav, chart (with empty state), scroll reveal, trial form with loading and error states |
| `fonts/inter-latin-wght-normal.woff2` | Self-hosted Inter variable font (SIL OFL 1.1, from `@fontsource-variable/inter` 5.3.0) |
| `assets/hero-640.webp`, `assets/hero-1280.webp` | Hero image, responsive `srcset` (WebP) |
| `assets/hero-1280.jpg` | JPEG fallback for the hero |
| `assets/og.png` | 1200x630 social card |
| `assets/favicon.svg` | Favicon |
| `assets/*-icon.svg` | Inline icons (not currently referenced by the markup) |

## Known configuration gaps

- The trial form posts `fetch` to `data-endpoint=""` in `index.html`. The endpoint is empty, so submissions fail and the visitor sees the error state with a retry. To connect a real backend, set `data-endpoint` to its URL. The backend must accept `POST` JSON `{ "email": "..." }` and return 2xx on success. This is not a static-hosting limit; it is a missing backend.
- Canonical and Open Graph URLs point at `https://tlnkhanh.github.io/nimbusflow/`. If the site moves to a custom domain, update those values in `index.html`.
- The `assets/missing-screenshot.png` file is intentionally absent. It exercises the broken-image fallback and should stay absent.

## Fallback if GitHub Pages is unavailable

Cloudflare Pages (free, no card):

1. Sign in at `dash.cloudflare.com`, then Workers & Pages > Create > Pages > Connect to Git.
2. Select `TLNKhanh/nimbusflow`.
3. Build command: leave empty. Build output directory: `/`. Framework preset: None.
4. Deploy. The site is served at `https://nimbusflow.pages.dev`.

Netlify (free tier) also works with the same settings: no build command, publish directory `.`. Add a `netlify.toml` only if headers are needed:

```toml
[build]
  publish = "."
```
