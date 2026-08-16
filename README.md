# Monish Thamba — Photography & Film Portfolio

A static, motion-led portfolio built with Vite, React, TypeScript and hand-written CSS. It uses hash-based routes, so every page works reliably from a GitHub Pages repository URL without server rewrites.

## Run locally

Requirements: Node.js 22+ and pnpm 11+.

```bash
pnpm install
VITE_BASE_PATH=/ pnpm dev
```

Open the local URL shown in the terminal. The `VITE_BASE_PATH=/` value makes local asset paths simple. The production workflow supplies the GitHub repository name automatically.

Create a production build with:

```bash
VITE_BASE_PATH=/portfolio/ pnpm build
```

The complete static site is generated in `dist/`.

## Edit photographer details

Update `src/data/site.ts` to change:

- Name and role
- Location and availability
- Email address
- Instagram link
- Short biography and site description
- Established year
- Canonical GitHub Pages URL

The production URL is configured as `https://monishthamba.github.io/portfolio/` in `canonicalUrl` and `package.json`.

## Add a project

1. Create a folder at `public/media/project-name/`.
2. Add an optimized cover image and the project media.
3. Add one object to `src/data/projects.ts`.
4. Commit and push to `main`; GitHub Actions deploys the update.

No component editing is required. Every project supports a cover, metadata, a description, still images, one or more videos and an editorial layout style.

Example:

```ts
{
  id: 7,
  slug: "project-name",
  title: "Project Name",
  category: "Editorial",
  year: "2026",
  location: "Mumbai",
  cover: "/media/project-name/cover.webp",
  hero: "/media/project-name/cover.webp",
  description: "A short, specific description of the work.",
  images: [
    "/media/project-name/01.webp",
    "/media/project-name/02.webp"
  ],
  video: "/media/project-name/film.mp4",
  videos: [
    {
      src: "/media/project-name/film.mp4",
      poster: "/media/project-name/poster.webp",
      alt: "A useful description of the film"
    }
  ],
  layout: "wide",
  coverAlt: "A useful description of the cover image"
}
```

Available layout values are `wide`, `portrait`, `full`, `offset` and `pair`. The work archive filters automatically from the `category` value.

## Images

Put all images in `public/media/`. Prefer WebP or AVIF:

- Covers and thumbnails: 1000–1400 px wide
- Portfolio stills: 1600–2200 px wide
- Full-screen images: 2200–2800 px wide

Keep the first visible cover reasonably small; all later images are lazy-loaded. If a path is wrong, the layout keeps its aspect ratio and shows `MEDIA UNAVAILABLE`.

## Videos

Put all videos in `public/media/` or `public/media/videos/`. Use MP4/H.264 for the broadest support, with a separate poster image. Aim for 720p or 1080p web exports, enable fast start, and avoid uploading camera originals.

Project films load metadata only; secondary films do not preload. Autoplay sequences are muted and use `playsinline`.

## Routes

The site uses GitHub Pages-safe hash routes:

```text
/#/
/#/work
/#/work/project-name
/#/about
/#/contact
```

Unknown routes show the editorial 404 screen. Refreshes never depend on an SPA rewrite.

## Deploy to GitHub Pages

1. Create a GitHub repository and push this project to its `main` branch.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **GitHub Actions**.
4. Push to `main` or run the workflow manually from the Actions tab.

`.github/workflows/deploy.yml` installs dependencies, builds the project, uploads `dist/`, and deploys it with official GitHub Pages actions. It reads the repository name automatically, so the site works at:

```text
https://monishthamba.github.io/portfolio/
```

## Change the base path

The default local fallback in `vite.config.ts` is:

```ts
base: process.env.VITE_BASE_PATH || "/portfolio/"
```

The GitHub Actions workflow overrides it with the actual repository name. To use a custom domain, change the workflow build variable to:

```yaml
VITE_BASE_PATH: /
```

## Connect a custom domain

1. Add the domain in **Settings → Pages → Custom domain**.
2. Configure the DNS records GitHub displays.
3. Add `public/CNAME` containing only the domain name.
4. Change the workflow base path to `/` as shown above.
5. Update `site.canonicalUrl`, `package.json` and the Open Graph URLs for the final domain.

## Social preview and favicon

- Replace `public/og-image.jpg` with a 1200 × 630 export when final campaign artwork is ready.
- Replace `public/favicon.svg` if a finished monogram or logo becomes available.
- Update the metadata in `index.html` when the final public URL is known.

## Supplied media

The original source files in the project root remain untouched and are excluded from Git by the anchored media rules in `.gitignore`. Web-ready H.264 copies and extracted poster frames live under `public/media/`. The optimized copies are small enough for normal GitHub storage and substantially lighter than the originals.

## Accessibility and motion

The site includes semantic headings, descriptive media labels, keyboard focus states, a skip link, an accessible mobile menu, high-contrast colours and resilient fallbacks. Scroll reveals, parallax and marquee movement are disabled or effectively removed when `prefers-reduced-motion` is enabled.
