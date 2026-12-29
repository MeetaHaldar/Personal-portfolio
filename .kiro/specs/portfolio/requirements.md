# Requirements: Meeta Haldar developer portfolio

Frontend-only static site. Vite + React + TypeScript + Tailwind CSS + Framer Motion + lucide-react.

## Goal
Within five seconds a visitor understands that Meeta (1) builds production MERN / Next.js apps and AI-powered automations, and (2) is available for full-time, part-time, freelance and remote work.

## Functional requirements (EARS)

### R1 Content source
1. All text, projects and links SHALL live in `src/data/profile.ts`, typed in `src/types.ts`.
2. Components SHALL read content only from `profile.ts`.
3. Unknown facts SHALL remain visible `TODO` placeholders with a `// TODO:` comment. No invented testimonials, logos, metrics or stats.

### R2 Sections, in order
Hero, About, Services, Skills, Projects, Experience, Education, Achievements, Contact, Footer.

### R3 Hero
1. WHEN the page loads THE SYSTEM SHALL show name, title, one-liner, availability badges (Full-time, Part-time, Freelance, Remote), three buttons (View Projects, Download Resume, Hire Me), social icons (LinkedIn, GitHub, LeetCode, Email) and the location line.
2. The hero SHALL show an animated SVG workflow graph (Webhook, Claude API, MongoDB, Email) with a pulse travelling along the connecting lines.
3. IF `photo` is empty THEN the system SHALL show initials "MH" in an accent circle.

### R4 Projects
1. Four project cards SHALL be filterable by All, MERN, Next.js, AI / Automation.
2. WHEN a card is activated THE SYSTEM SHALL open a modal with title, pitch, cover (placeholder if the image is missing), problem / built / result, stack chips and the AI / Automation tag only when the project has it.
3. IF `liveUrl` or `githubUrl` is empty THEN that button SHALL be hidden.

### R5 Experience
1. Timeline newest first, each item with company, role, dates, location, bullets and tech chips.
2. On mobile, only the first 3 bullets SHALL show, with a "Show more" toggle.

### R6 Contact (no backend)
1. `mailto:` button, "Copy email" button with a "Copied!" toast, LinkedIn link, resume download, `tel:` phone link. No form.

### R7 Navigation and theme
1. Sticky nav, active section highlighted while scrolling, mobile menu.
2. Dark by default, light/dark toggle persisted in `localStorage`, applied before first paint.

### R8 Motion
Fade/slide on scroll, hover lift on cards. WHEN `prefers-reduced-motion` is set THE SYSTEM SHALL disable these animations and the graph pulse.

### R9 SEO
Title, description, Open Graph, Twitter tags, `og-image.png`, "MH" favicon, JSON-LD `Person`.

### R10 Accessibility and performance
Semantic HTML, visible focus, AA contrast in both themes, alt text, keyboard-operable nav, toggle, modal and filters. Self-hosted fonts (no layout shift), lazy-loaded images, static build deployable to Vercel/Netlify with zero config.
