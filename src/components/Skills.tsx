import { Brain, Cloud, Database, Layout, Server, Terminal, Workflow } from "lucide-react";
import type { SkillIcon } from "../types";
import { profile } from "../data/profile";
import { Reveal } from "./ui/Reveal";
import { Section } from "./ui/Section";

const ICONS: Record<SkillIcon, typeof Layout> = {
  layout: Layout,
  server: Server,
  brain: Brain,
  workflow: Workflow,
  database: Database,
  cloud: Cloud,
  terminal: Terminal,
};

export function Skills() {
  return (
    <Section id="skills" eyebrow="03 / stack" title="Skills & tech stack">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {profile.skills.map((g, i) => {
          const Icon = ICONS[g.icon];
          return (
            <Reveal key={g.group} delay={(i % 3) * 0.06} className="h-full">
              <section className="card h-full p-5" aria-labelledby={`skills-${i}`}>
                <h3 id={`skills-${i}`} className="flex items-center gap-2 font-semibold">
                  <Icon size={18} className="text-accent-text" aria-hidden="true" />
                  {g.group}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <li key={item} className="chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
