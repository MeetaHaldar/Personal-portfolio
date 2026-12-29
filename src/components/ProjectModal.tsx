import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink, Github, X } from "lucide-react";
import type { Project } from "../types";

export function ProjectCover({ project, className = "" }: { project: Project; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        role="img"
        aria-label={`Cover placeholder for ${project.title}`}
        className={`flex items-center justify-center bg-bg font-mono text-xs text-muted ${className}`}
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgb(var(--accent) / 0.14), transparent 60%), radial-gradient(rgb(var(--border)) 1px, transparent 1px)",
          backgroundSize: "auto, 18px 18px",
        }}
      >
        public/projects/{project.slug}/cover.png
      </div>
    );
  }
  return (
    <img
      src={`/projects/${project.slug}/cover.png`}
      alt={`Screenshot of ${project.title}`}
      loading="lazy"
      width={1280}
      height={720}
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}

export function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        const focusable = document.querySelectorAll<HTMLElement>("#project-dialog a[href], #project-dialog button");
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, [onClose]);

  const blocks = [
    { label: "Problem", text: project.problem },
    { label: "What I built", text: project.built },
    { label: "Result", text: project.result },
  ];

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 sm:items-center sm:p-6"
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduce ? undefined : { opacity: 0 }}
      transition={{ duration: 0.15 }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        id="project-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-2xl border border-line bg-surface sm:rounded-2xl"
        initial={reduce ? false : { y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={reduce ? undefined : { y: 24, opacity: 0 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface/90 hover:border-accent"
        >
          <X size={18} aria-hidden="true" />
        </button>

        <ProjectCover project={project} className="aspect-video w-full" />

        <div className="space-y-6 p-6 sm:p-8">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              {project.tags.includes("AI / Automation") && (
                <span className="rounded-full bg-accent px-2.5 py-0.5 font-mono text-xs font-semibold text-accent-fg">
                  AI / Automation
                </span>
              )}
            </div>
            <h3 id="project-dialog-title" className="mt-2 text-2xl font-bold">
              {project.title}
            </h3>
            <p className="mt-1 text-muted">{project.pitch}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {blocks.map((b) => (
              <div key={b.label} className="rounded-xl border border-line bg-bg p-4">
                <h4 className="label-mono">{b.label}</h4>
                <p className="mt-2 text-sm text-muted">{b.text}</p>
              </div>
            ))}
          </div>

          <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
            {project.stack.map((s) => (
              <li key={s} className="chip">
                {s}
              </li>
            ))}
          </ul>

          {(project.liveUrl || project.githubUrl) && (
            <div className="flex flex-wrap gap-3">
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  <ExternalLink size={16} aria-hidden="true" /> Live demo
                </a>
              )}
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
                  <Github size={16} aria-hidden="true" /> GitHub
                </a>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
