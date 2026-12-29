# Design

## Architecture
Single-page app. `App.tsx` renders sections in order. Each section reads from `profile` (`src/data/profile.ts`).

```
src/
  data/profile.ts        all content (typed)
  types.ts               Profile, Project, Experience types
  hooks/                 useTheme, useActiveSection
  components/
    ui/                  Section, Reveal, AvailabilityBadges, SocialLinks, Chip
    Navbar, Hero, WorkflowGraph, About, Services, Skills,
    Projects, ProjectModal, Experience, Education, Achievements,
    Contact, Footer, JsonLd
  index.css              theme tokens + Tailwind layers
```

## Theme
CSS variables hold RGB triplets (`--bg`, `--surface`, `--border`, `--fg`, `--muted`, `--accent`, `--accent-text`, `--accent-fg`). Tailwind maps them to named colors. `.dark` class on `<html>` is set by an inline script in `index.html` before paint. Accent: teal (dark `#2DD4BF`, light `#0F766E` for AA contrast).

## Type
Inter Variable for headings and body, JetBrains Mono Variable for small technical labels. Both self-hosted via `@fontsource-variable` so there is no external request.

## Workflow graph
Inline SVG, viewBox 360x372, four nodes in a zigzag. One continuous path runs behind the nodes. A dashed stroke flows via CSS. A circle follows the path with SMIL `animateMotion`. Nodes glow in sequence via CSS delays. With reduced motion the circle is not rendered and CSS animation is off.

## Projects
Filter state in `Projects`. Modal is a `role="dialog"` with focus moved to the close button, Escape to close, scroll lock and focus restore. Cover image `/projects/<slug>/cover.png`; on load error a styled placeholder shows.

## Experience
Bullets past index 2 get `hidden md:list-item` unless expanded, so the mobile truncation needs no JS media query.

## Active section
`IntersectionObserver` with a root margin that marks the section crossing the upper third of the viewport.

## Deploy
`vite build` outputs `dist/`. No env vars, no server code.
