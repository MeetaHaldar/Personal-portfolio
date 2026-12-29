import { useState } from "react";
import { MapPin } from "lucide-react";
import { profile } from "../data/profile";
import type { ExperienceItem } from "../types";
import { Reveal } from "./ui/Reveal";
import { Section } from "./ui/Section";

const MOBILE_BULLETS = 3;

function Item({ item, index }: { item: ExperienceItem; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const hasMore = item.bullets.length > MOBILE_BULLETS;
  const listId = `exp-bullets-${index}`;

  return (
    <li className="relative pl-8 sm:pl-10">
      <span
        aria-hidden="true"
        className="absolute left-0 top-2 h-3 w-3 -translate-x-[5px] rounded-full border-2 border-accent bg-bg"
      />
      <Reveal>
        <article className="card p-5 sm:p-6">
          <header>
            <h3 className="text-lg font-semibold">{item.role}</h3>
            <p className="font-medium text-accent-text">{item.company}</p>
            <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted">
              <span>{item.period}</span>
              <span className="flex items-center gap-1">
                <MapPin size={12} aria-hidden="true" />
                {item.location}
              </span>
            </p>
          </header>

          <ul id={listId} className="mt-4 space-y-2 text-sm text-muted">
            {item.bullets.map((b, i) => (
              <li
                key={b}
                className={`flex gap-2 ${i >= MOBILE_BULLETS && !expanded ? "hidden md:flex" : ""}`}
              >
                <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                <span>{b}</span>
              </li>
            ))}
          </ul>

          {hasMore && (
            <button
              type="button"
              onClick={() => setExpanded((e) => !e)}
              aria-expanded={expanded}
              aria-controls={listId}
              className="mt-3 text-sm font-semibold text-accent-text underline-offset-4 hover:underline md:hidden"
            >
              {expanded ? "Show less" : `Show more (${item.bullets.length - MOBILE_BULLETS})`}
            </button>
          )}

          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
            {item.tech.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>
        </article>
      </Reveal>
    </li>
  );
}

export function Experience() {
  return (
    <Section id="experience" eyebrow="05 / experience" title="Experience">
      <ol className="ml-1.5 space-y-6 border-l border-line">
        {profile.experience.map((item, i) => (
          <Item key={item.company} item={item} index={i} />
        ))}
      </ol>
    </Section>
  );
}
