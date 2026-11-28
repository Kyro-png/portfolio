[README.md](https://github.com/user-attachments/files/35551110/README.md)
# Adrian Calderon — Portfolio

Portfolio of Adrian Calderon, Physical Therapist · Healthcare Technology.
It is a static, single-page website: plain HTML, CSS, and JavaScript with no build step needed to publish it.
Each page is a view of `index.html`, chosen by the address hash:

| View | Address | Highlights |
| --- | --- | --- |
| Home | `#home` | Interactive network graph (3D on desktop, a lighter 2D version on phones and slow connections) |
| Projects | `#skills` (also `#projects`) | NorSked and Norti Learning Lab showcases, a Bento grid of five more projects, a progress bar |
| Purpose | `#purpose` | Three illustrated chapters: Clinical Practice, Clinical Education, Healthcare Technology |
| Experience | `#experience` | Roles and selected contributions |
| About | `#about` | The roaming character (click or tap it to play) |
| Contact | `#contact` | Email, copy address, and profile links |

Individual projects and sections have their own links too, for example `#norsked`, `#opd-hub`, or `#professional-development`.

## What's in this folder

| Path | Purpose |
| --- | --- |
| `index.html` | All page content |
| `portfolio.css` | All styles. Colours, fonts, and sizes are set as tokens at the top of the file |
| `portfolio.js` | Switching views, scroll reveals, the project progress bar, the copy-email button, and the local editor |
| `about-character.js`, `about-character-contours.js` | The About page character and its clickable outlines |
| `hero-graph-core.js`, `hero-graph-renderer.js`, `hero-motion.js`, `hero-motion-lite.js` | The home graph, **built** from `src/`. Don't edit these by hand |
| `src/` | Source for the home graph bundles |
| `Pictures/` | Every image the site shows (WebP and JPG) |
| `favicon.ico`, `icon-192.png`, `apple-touch-icon.png` | Browser tab and home-screen icons |
| `.nojekyll` | Tells GitHub Pages to serve the files exactly as they are |

Folder and file names are **case-sensitive** on GitHub (`Pictures`, not `pictures`). Keep them exactly as they are.

## Preview on your computer

From this folder, start any static web server, for example:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Opening `index.html` directly also works.

## Publish with GitHub Pages

1. Put the files in a GitHub repository, keeping the folder structure (see **Uploading** below).
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, then branch **main** and folder **/ (root)**, and select **Save**.
4. After a minute or two the site is live at `https://<your-username>.github.io/<repository-name>/`.

All links inside the site are relative, so it works at that address or on a custom domain.

## Uploading

- **GitHub Desktop or the `git` command line (recommended).** Files listed in `.gitignore` stay out automatically:
  `node_modules/`, the large original artwork (`assets/`, the PNG originals in `Pictures/`), and system files.
- **Web upload (Add file → Upload files).** The web uploader does not read `.gitignore`, and it accepts at most 100 files per upload.
  Drag in everything **except** `node_modules`, `assets`, `.DS_Store`, and the originals inside `Pictures`: the `.png` files and `IMG_1011.WEBP` (the site uses the other `.webp` copies). Keep the two `.png` icons next to `index.html`.
  Keep `Pictures` and `src` as folders. Your Mac may hide `.gitignore`, `.gitattributes`, and `.nojekyll`; press **Cmd + Shift + .** in Finder to show them so they get uploaded too.

## After the site has its address

- **Link previews** (LinkedIn, Messenger, Slack, X): most apps need a full image address. In `index.html`, change
  `og:image` to `https://<your-username>.github.io/<repository-name>/Pictures/og-preview.jpg` and add
  `<meta property="og:url" content="https://<your-username>.github.io/<repository-name>/">`.
- **Résumé:** add the PDF to this folder as `Adrian-Calderon-Resume.pdf` (same spelling and capitals). The Résumé links appear automatically once the file is online.
- **LinkedIn:** paste your profile address into `<meta name="portfolio:linkedin" content="">` in `index.html`. The links stay hidden until it is filled in.

## Making changes

- After changing `portfolio.css` or any `.js` file, raise the `?v=` number on the four `<link>`/`<script>` tags in `index.html` (for example `?v=20261128-4` to `?v=20261128-5`) so returning visitors get the new files.
- **Editing text in the browser:** preview locally and open `http://localhost:8000/?edit=1`. Click any outlined text to edit it. **Save** keeps the edits in that browser, **Download HTML** saves a copy of the page with your edits, and **Reset** clears them. The editor only runs on your own computer, never on the published site.
- **Device previews:** the NorSked phone and the Norti laptop show illustrated screens. Comments in `index.html` mark where a real screenshot can replace each one.

## Rebuilding the home graph

Only needed after changing files in `src/`. Requires [Node.js](https://nodejs.org/) 22 or newer.

```bash
npm ci
npm run build
```

This rewrites the four `hero-*.js` files. `npm ci` installs the exact versions recorded in `package-lock.json`.

## Accessibility

The site supports keyboard navigation and screen readers, and respects the **Reduce motion** setting: scroll animations, the drifting device previews, the character scenes, and the roaming character all stay still when it is on.
