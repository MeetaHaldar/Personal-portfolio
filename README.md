# Meeta Haldar · Portfolio

Personal portfolio built with Vite, React, TypeScript, Tailwind CSS, Framer Motion and lucide-react. Frontend only: no backend, database or env vars.

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build
npm run lint
```

## Edit content: `src/data/profile.ts`

All text, links and projects live in this one typed file. Components only read from it, so you never need to touch them to update content. TypeScript (`src/types.ts`) will flag a typo or missing field when you run `npm run build`.

| What | Where in `profile.ts` |
| --- | --- |
| Name, title, one-liner, location | top-level fields |
| Availability chips | `availability` |
| Email, phone, LinkedIn, GitHub, LeetCode, resume, photo | `links` |
| About text and "at a glance" facts | `about` |
| Service cards | `services` |
| Skill groups | `skills` |
| Projects | `projects` |
| Jobs (newest first) | `experience` |
| Education, achievements | `education`, `achievements` |

Behaviour driven by the data:

- An empty `linkedin`, `github` or `leetcode` link hides that icon and button, so there are no dead links.
- An empty `liveUrl` or `githubUrl` on a project hides that button in the project modal.
- Adding `"AI / Automation"` to a project's `tags` shows the AI / Automation badge and includes it in that filter.
- An empty `photo` shows the "MH" initials circle in the hero.
- Search `TODO` in `profile.ts` to find every placeholder.

## Files you drop in

| File | Path |
| --- | --- |
| Resume | `public/Meeta_Haldar_Resume.pdf` |
| Photo (optional) | `public/me.jpg`, then set `links.photo: "/me.jpg"` |
| Project covers | `public/projects/<slug>/cover.png` (16:9, e.g. 1280×720). `<slug>` must match the project's `slug`. Until the file exists, a styled placeholder shows. |
| Social preview image | `public/og-image.png` (1200×630). A generated placeholder is already there; replace it with a real one. |

## Deploy to Vercel

1. Push this repo to GitHub.
2. In Vercel, choose **Add New → Project** and import the repo.
3. Framework preset: **Vite**. Build command `npm run build`, output directory `dist` (both auto-detected).
4. No environment variables needed. Click **Deploy**.

Netlify works the same way: build command `npm run build`, publish directory `dist`.

After you have a domain, add absolute URLs to `og:image` and `twitter:image` in `index.html` (for example `https://your-domain.com/og-image.png`). Some social networks ignore relative image URLs.

## Project structure

```
src/
  data/profile.ts     all content
  types.ts            content types
  hooks/              useTheme (localStorage), useActiveSection (nav highlight)
  components/         one file per section, plus ui/ primitives
  index.css           theme colour tokens (light + dark) and Tailwind layers
public/               favicon.svg, og-image.png, robots.txt, your resume/photo/covers
.kiro/specs/portfolio requirements, design and task list
```

To change the accent colour, edit `--accent` and `--accent-text` in `src/index.css`. Keep the light-theme value dark enough for AA contrast on white.
