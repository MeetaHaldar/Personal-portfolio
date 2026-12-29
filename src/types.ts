export type ProjectTag = "MERN" | "Next.js" | "AI / Automation";

export type Project = {
  slug: string;
  title: string;
  pitch: string;
  problem: string;
  built: string;
  result: string;
  stack: string[];
  tags: ProjectTag[];
  /** Leave empty to hide the "Live demo" button. */
  liveUrl: string;
  /** Leave empty to hide the "GitHub" button. */
  githubUrl: string;
  featured: boolean;
};

export type ExperienceItem = {
  company: string;
  role: string;
  location: string;
  period: string;
  bullets: string[];
  tech: string[];
};

export type ServiceIcon = "globe" | "sparkles" | "workflow";
export type SkillIcon = "layout" | "server" | "brain" | "workflow" | "database" | "cloud" | "terminal";

export type Profile = {
  name: string;
  initials: string;
  title: string;
  oneLiner: string;
  location: string;
  availability: string[];
  responseTime: string;
  links: {
    email: string;
    phone: string;
    linkedin: string;
    github: string;
    leetcode: string;
    resume: string;
    photo: string;
  };
  about: {
    paragraphs: string[];
    facts: { value: string; label: string }[];
  };
  services: {
    items: { icon: ServiceIcon; title: string; description: string }[];
    closing: string;
  };
  skills: { group: string; icon: SkillIcon; items: string[] }[];
  projects: Project[];
  experience: ExperienceItem[];
  education: { degree: string; institution: string; detail: string; period: string }[];
  achievements: { text: string; highlight: string; suffix: string; linkKey?: "leetcode" }[];
  seo: { siteName: string; jobTitle: string };
};
