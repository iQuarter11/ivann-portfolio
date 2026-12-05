# Ian Vann — Portfolio

Static personal website for GitHub Pages. No build step or dependencies.

## Publish
In repository Settings → Pages, select **Deploy from a branch**, choose **main** and **/(root)**, then Save.

## How it's organized
- `index.html`: intro, experience timeline, project library, about
- `data/projects.js`: **every project lives here**: title, organization, timeline, category, skills, YouTube ID, thumbnail, written sections, figures with captions, links, featured status
- `assets/js/portfolio.js`: renders the project cards, discipline filters, case-study pages, video embeds and the figure lightbox from the data file
- `projects/<slug>.html`: small identical shells that the script fills in (they keep the existing URLs working)
- `projects/?p=<slug>`: renders any project without a dedicated shell
- `assets/projects/<slug>/`: thumbnails and figures for each project
- `style.css`: shared design

## Add a project
1. Add an object to `PORTFOLIO.projects` in `data/projects.js` (copy an existing one).
2. Put its images in `assets/projects/<slug>/`.
3. Optional: run `python3 tools/make_pages.py` to give it a pretty URL (`projects/<slug>.html`) with its own title and link preview. Without this step it's still reachable at `projects/?p=<slug>`.

Videos are embedded with privacy-enhanced YouTube (`youtube-nocookie.com`), lazy-loaded, with no autoplay. A project with `video.id: null` shows a "coming soon" placeholder.

All internal links are relative so the site works under `/ivann-portfolio/`.

Preview with `python3 -m http.server 8000`.
