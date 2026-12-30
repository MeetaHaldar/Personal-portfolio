import type { Profile } from "../types";

/**
 * Single source of truth for all site content.
 * Edit text, links and projects here. Components only read from this file.
 * Anything marked TODO is a placeholder that is still visible on the site.
 */
export const profile: Profile = {
  name: "Meeta Haldar",
  initials: "MH",
  title: "Full Stack Developer · MERN & Next.js · AI Automation",
  oneLiner: "I build production web apps and AI-powered automations that remove manual work.",
  location: "Based in Delhi NCR, India · Open to remote and relocation",
  availability: ["Full-time", "Part-time", "Freelance", "Remote"],
  responseTime: "Usually replies within 24 hours.",

  links: {
    email: "meetahaldar1001@gmail.com",
    phone: "+91-8076436600",
    linkedin: "", // TODO: full LinkedIn profile URL, e.g. https://www.linkedin.com/in/your-id
    github: "", // TODO: full GitHub profile URL
    leetcode: "", // TODO: full LeetCode profile URL
    resume: "/Meeta_Haldar_Resume.pdf",
    photo: "", // TODO: optional. Put the file at public/me.jpg and set "/me.jpg". Empty shows "MH" initials.
  },

  about: {
    paragraphs: [
      "I'm a Full Stack Developer with hands-on experience building and maintaining web applications with the MERN stack and Next.js.",
      "I build RESTful APIs, responsive interfaces, and workflow automation: scheduled jobs, payment webhooks, automated email and push notifications, and AI integrations with n8n and the Claude/OpenAI APIs.",
      "I have shipped real systems such as booking, attendance and payroll platforms, and I care about clean, maintainable code.",
    ],
    facts: [
      { value: "1.5+ yrs", label: "full stack development" },
      { value: "500+", label: "LeetCode problems" },
      { value: "1800+", label: "technical articles reviewed" },
    ],
  },

  services: {
    items: [
      {
        icon: "globe",
        title: "MERN / Next.js web apps",
        description: "From idea to deployed product: UI, REST APIs, MongoDB, auth, payments.",
      },
      {
        icon: "sparkles",
        title: "AI integrations",
        description:
          "Claude / OpenAI APIs inside your product: content generation, summarisation, classification, structured JSON outputs.",
      },
      {
        icon: "workflow",
        title: "Workflow automation",
        description:
          "n8n / Zapier workflows, webhooks, cron jobs, email and push notifications that run your busywork for you.",
      },
    ],
    closing: "Available for full-time roles, part-time contracts and freelance projects, remote or on-site.",
  },

  skills: [
    {
      group: "Frontend",
      icon: "layout",
      items: ["React.js", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
    },
    { group: "Backend", icon: "server", items: ["Node.js", "Express.js", "REST APIs", "JWT", "bcrypt"] },
    {
      group: "AI & LLM",
      icon: "brain",
      items: [
        "Claude API",
        "OpenAI API",
        "Prompt engineering",
        "Structured JSON outputs",
        "Tool calling",
        "AI agents",
        "RAG basics",
      ],
    },
    {
      group: "Automation",
      icon: "workflow",
      items: ["n8n", "Zapier", "Webhooks", "Cron jobs", "Nodemailer/SMTP", "Web push notifications", "Razorpay"],
    },
    { group: "Database", icon: "database", items: ["MongoDB", "SQL"] },
    {
      group: "Cloud & tools",
      icon: "cloud",
      items: ["AWS (S3, EC2, Lambda)", "Vercel", "Cloudinary", "Cloudflare R2", "Git", "GitHub", "Postman"],
    },
    { group: "AI dev tools", icon: "terminal", items: ["Claude Code", "GitHub Copilot", "ChatGPT"] },
  ],

  // TODO: fill in all 4 projects. Cover images go in public/projects/<slug>/cover.png
  projects: [
    {
      slug: "room-scholars",
      title: "Room Scholars",
      pitch: "A global student accommodation platform with verified listings across the UK, Australia, New Zealand, Canada and Europe.",
      problem:
        "International students struggle to find safe, affordable housing near their university, often dealing with long email chains, hidden charges and unverified listings.",
      built:
        "A booking platform where students browse verified properties, compare room types (studios, en-suite rooms, shared and private apartments), and secure a place in three steps. It also includes a blog, a referral program with account credit, and 24/7 support chat.",
      result:
        "Live in production, with a 4.8 rating from 10K+ students across multiple countries.",
      stack: ["React", "Node.js", "MongoDB"], // TODO: confirm the actual stack
      tags: ["MERN"], // any of: "MERN" | "Next.js" | "AI / Automation"
      liveUrl: "https://www.roomscholars.com/",
      githubUrl: "", // TODO
      featured: true,
    },
    {
      slug: "dayflow",
      title: "DayFlow",
      pitch: "An all-in-one daily planner that combines tasks, habits, goals, health, notes, diary and reminders in one installable app.",
      problem:
        "People juggle separate apps for to-dos, habit tracking, journaling and reminders, which scatters their data and makes it hard to see progress.",
      built:
        "Eight connected tools: tasks (list, Kanban and calendar views), habits with streaks and a yearly heatmap, goals that update from linked habits and tasks, health tracking, rich-text notes, a PIN-protected diary, timezone-aware reminders (push, email, in-app), and reports with PDF/CSV export. It is a Progressive Web App with Google sign-in, bcrypt-hashed passwords, per-account data scoping, and data export and delete.",
      result:
        "Deployed and free to use, installable on iOS, Android and desktop, with an offline fallback page.",
      stack: ["Next.js", "React", "PWA"], // TODO: confirm the actual stack (database, auth, etc.)
      tags: ["Next.js"],
      liveUrl: "https://dayflow-neon-two.vercel.app/",
      githubUrl: "", // TODO
      featured: true,
    },
    {
      slug: "stockly",
      title: "Stockly",
      pitch: "An inventory management system for purchases, sales, warehouses, barcodes and invoices in one place.",
      problem:
        "Businesses that track stock, purchases, sales and invoices in separate spreadsheets and tools end up with mismatched counts and slow billing.",
      built:
        "A web app that manages purchases and sales, stock across warehouses, barcodes and invoices from a single dashboard.",
      result: "Deployed and live on Render.", // TODO: add real usage numbers or outcomes if you have them
      stack: ["React", "Vite", "Node.js"], // TODO: confirm the actual stack (backend, database, etc.)
      tags: ["MERN"], // any of: "MERN" | "Next.js" | "AI / Automation"
      liveUrl: "https://inventory-management-system-1-hk2p.onrender.com/",
      githubUrl: "", // TODO
      featured: true,
    },
    {
      slug: "hrms",
      title: "HRMS",
      pitch: "A multi-company HR management system covering employees, attendance, leave, payroll and payslips in one dashboard.",
      problem:
        "Small and mid-sized companies run attendance, leave and salary in spreadsheets and chat threads, which leads to manual errors, delayed payslips and no single view of the workforce.",
      built:
        "A web app with role-based access (platform admin, company admin, employee) and company-level multi-tenancy with plans and subscriptions. It includes employee, department and designation management, daily check-in/check-out with monthly summaries and attendance regularization, leave types, balances and approval workflows, holiday calendars, salary components, payroll with payslip generation and mark-as-paid, a document manager with folders and trash/restore, and light/dark themes. Authentication uses login with token refresh, forgot/reset password and change password.",
      result: "Deployed and live on Render.", // TODO: add real usage numbers or outcomes if you have them
      stack: ["React", "Vite", "Node.js", "REST APIs", "JWT"], // TODO: confirm the actual stack (backend, database, etc.)
      tags: ["MERN"],
      liveUrl: "https://hrms-z5xq.onrender.com/",
      githubUrl: "", // TODO
      featured: true,
    },
  ],

  // Newest first.
  experience: [
    {
      company: "RoomScholars",
      role: "Associate Full Stack Developer",
      location: "Noida",
      period: "Mar 2026 – Nov 2026",
      bullets: [
        "Built the student accommodation platform from scratch using Next.js, TypeScript, Tailwind CSS and MongoDB.",
        "Developed end-to-end features: property listings, room management, search and admin workflows.",
        "Designed backend APIs, database schemas and application logic for property and room data.",
        "Automated booking and payments with Razorpay payment links and signature-verified webhooks.",
        "Built scheduled background jobs (daily birthday emails, automatic cleanup of deleted records), email alerts (Nodemailer/SMTP) and browser push notifications for new leads.",
        "Built n8n workflows that capture leads via webhooks, classify them with the Claude API and route the alerts.",
        "Integrated Claude / OpenAI APIs to generate property descriptions and draft enquiry replies as validated JSON.",
        "Added an on-demand page revalidation API so public pages refresh when admins update content.",
        "Integrated Cloudinary for images, plus authentication with OTP-based login.",
        "Sole developer: development, deployment, production debugging, database management and maintenance.",
      ],
      tech: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "MongoDB",
        "Razorpay",
        "Nodemailer",
        "n8n",
        "Claude API",
        "OpenAI API",
        "Cloudinary",
      ],
    },
    {
      company: "Infosware Private Limited",
      role: "Associate Full Stack Developer",
      location: "Noida",
      period: "Mar 2025 – Feb 2026",
      bullets: [
        "Developed and maintained enterprise web apps (attendance, payroll, inventory) on the MERN stack.",
        "Built and optimised RESTful APIs with Node.js and Express.js for core business operations and real-time integrations.",
        "Built responsive React.js components that improved usability and workflow efficiency.",
        "Implemented secure authentication (JWT, bcrypt) and integrated biometric attendance systems/APIs; handled production debugging, performance tuning and MongoDB optimisation.",
      ],
      tech: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT", "bcrypt"],
    },
    {
      company: "GeeksforGeeks",
      role: "Member of Technical Staff (Content & Engineering)",
      location: "Noida",
      period: "Aug 2023 – Mar 2025",
      bullets: [
        "Authored technical content on React.js, Next.js, TypeScript, Three.js, JavaScript and DSA.",
        "Reviewed 1800+ articles for quality, accuracy and SEO.",
        "Ran SEO and keyword research to find high-demand topics.",
        "Mentored interns and worked with design and marketing teams.",
      ],
      tech: ["React.js", "Next.js", "TypeScript", "Three.js", "JavaScript", "DSA"],
    },
    {
      company: "Bismillah Enterprises",
      role: "Full Stack Developer Intern",
      location: "Delhi",
      period: "Jul 2022 – Dec 2022",
      bullets: [
        "Built RESTful APIs in Node.js/Express for cart and order management on a scrap e-commerce platform.",
        "Built React.js components for product listings, cart and order flows.",
        "Integrated frontend with backend APIs and fixed bugs in a live application.",
      ],
      tech: ["Node.js", "Express.js", "React.js"],
    },
  ],

  education: [
    {
      degree: "B.Tech, Information Technology",
      institution: "Netaji Subhas University of Technology (NSUT), New Delhi",
      detail: "CGPA 8.90",
      period: "TODO: start year – graduation year", // TODO: e.g. "2019 – 2023"
    },
    {
      degree: "Class XII (PCMB)",
      institution: "RSKV Laxmi Nagar, Delhi", // TODO: add board, e.g. "· CBSE"
      detail: "82%",
      period: "TODO: year", // TODO
    },
    {
      degree: "Class X",
      institution: "SKV Geeta Colony, Block 13, New Delhi 110031", // TODO: add board, e.g. "· CBSE"
      detail: "80%",
      period: "TODO: year", // TODO
    },
  ],

  achievements: [
    { text: "Solved", highlight: "500+ DSA problems", suffix: "on LeetCode", linkKey: "leetcode" },
    { text: "Contributor,", highlight: "GirlScript Summer of Code (GSSoC)", suffix: "" },
  ],

  seo: {
    siteName: "Meeta Haldar",
    jobTitle: "Full Stack Developer",
  },
};
