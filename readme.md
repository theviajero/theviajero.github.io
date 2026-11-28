# theviajero.com: home page, CV and projects of Victor Hernandez

**Live:** https://theviajero.com (English) · https://theviajero.com/es/ (Spanish) · CV at `/cv/` and `/cv/es/`

## What is where

| Path | Purpose |
|---|---|
| `index.html`, `es/index.html` | Home page (EN/ES): intro, CV buttons, project cards. Styles in `home.css`. |
| `projects.json` | **The project list.** `home.js` renders one card per entry. Images go in `img/projects/`. |
| `cv/index.html`, `cv/es/index.html` | The CV (EN/ES). One self-contained page each; keep both in sync. |
| `CVVic.pdf`, `CVVices.pdf` | Print exports of the CV (`./make-pdfs.sh`). Kept at the root so old links still work. |
| `index_es.html` | Redirect from the old Spanish CV address to `/cv/es/`. |
| `wrangler.jsonc`, `.assetsignore` | Cloudflare Worker that serves the site; files listed in `.assetsignore` are not published. |
| `blog/`, `calculator/`, `pomodoro/`, `quotes/`, `weather/`, `css/`, `js/`, `img/` | Legacy content from 2015, not linked. |

## Add a project

1. Add an entry to `projects.json` (`name`, `year`, `url`, `code`, `image`, `tags`, `description.en` / `description.es`).
2. Put a 1200×630 image in `img/projects/` (the project's link-preview image works well).
3. Deploy.

## Update the CV

Edit `cv/index.html` and `cv/es/index.html`, then `./make-pdfs.sh` (each PDF should stay at 2 pages).

## Deploy

```bash
npx wrangler@4.169.0 deploy      # publishes to theviajero.com and www.theviajero.com
git push origin master
```

GitHub Pages still publishes `master` at theviajero.github.io; every page there redirects to theviajero.com.
