import { Globe, Sparkles, Workflow } from "lucide-react";
import type { ServiceIcon } from "../types";
import { profile } from "../data/profile";
import { Reveal } from "./ui/Reveal";
import { Section } from "./ui/Section";

const ICONS: Record<ServiceIcon, typeof Globe> = { globe: Globe, sparkles: Sparkles, workflow: Workflow };

export function Services() {
  const { items, closing } = profile.services;
  return (
    <Section id="services" eyebrow="02 / services" title="What I can do for you">
      <ul className="grid gap-5 md:grid-cols-3">
        {items.map((s, i) => {
          const Icon = ICONS[s.icon];
          return (
            <li key={s.title}>
              <Reveal delay={i * 0.08} className="h-full">
                <article className="card card-hover h-full p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-bg text-accent-text">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-muted">{s.description}</p>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ul>
      <Reveal className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-lg">{closing}</p>
        <a href="#contact" className="btn-primary shrink-0">
          Let&apos;s talk
        </a>
      </Reveal>
    </Section>
  );
}
