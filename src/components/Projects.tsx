import { useCallback, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { profile } from "../data/profile";
import type { Project, ProjectTag } from "../types";
import { Reveal } from "./ui/Reveal";
import { Section } from "./ui/Section";
import { ProjectCover, ProjectModal } from "./ProjectModal";

type Filter = "All" | ProjectTag;
const FILTERS: Filter[] = ["All", "MERN", "Next.js", "AI / Automation"];

export function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const close = useCallback(() => setSelected(null), []);

  const projects = profile.projects
    .filter((p) => p.featured)
    .filter((p) => filter === "All" || p.tags.includes(filter));

  return (
    <Section id="projects" eyebrow="04 / work" title="Featured projects">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded-full border px-4 py-1.5 font-mono text-xs transition ${
              filter === f
                ? "border-accent bg-accent text-accent-fg"
                : "border-line bg-surface text-muted hover:border-accent hover:text-fg"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {projects.length === 0 ? (
        <p className="mt-8 text-muted">No projects in this category yet.</p>
      ) : (
        <ul className="mt-8 grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <li key={p.slug}>
              <Reveal delay={(i % 2) * 0.08} className="h-full">
                <button
                  type="button"
                  onClick={() => setSelected(p)}
                  aria-haspopup="dialog"
                  className="card card-hover group flex h-full w-full flex-col overflow-hidden text-left"
                >
                  <ProjectCover project={p} className="aspect-video w-full border-b border-line" />
                  <span className="flex flex-1 flex-col p-5">
                    <span className="flex flex-wrap items-center gap-2">
                      {p.tags.includes("AI / Automation") && (
                        <span className="rounded-full bg-accent px-2.5 py-0.5 font-mono text-xs font-semibold text-accent-fg">
                          AI / Automation
                        </span>
                      )}
                      {p.tags
                        .filter((t) => t !== "AI / Automation")
                        .map((t) => (
                          <span key={t} className="font-mono text-xs text-accent-text">
                            {t}
                          </span>
                        ))}
                    </span>
                    <span className="mt-2 flex items-start justify-between gap-3">
                      <span className="text-xl font-semibold">{p.title}</span>
                      <ArrowUpRight
                        size={20}
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-muted transition group-hover:text-accent-text"
                      />
                    </span>
                    <span className="mt-1 text-muted">{p.pitch}</span>
                    <span className="mt-4 flex flex-wrap gap-2">
                      {p.stack.map((s) => (
                        <span key={s} className="chip">
                          {s}
                        </span>
                      ))}
                    </span>
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      )}

      <AnimatePresence>{selected && <ProjectModal project={selected} onClose={close} />}</AnimatePresence>
    </Section>
  );
}
