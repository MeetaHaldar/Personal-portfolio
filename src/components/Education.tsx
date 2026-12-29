import { GraduationCap } from "lucide-react";
import { profile } from "../data/profile";
import { Reveal } from "./ui/Reveal";
import { Section } from "./ui/Section";

export function Education() {
  return (
    <Section id="education" eyebrow="06 / education" title="Education">
      <ul className="grid gap-5 md:grid-cols-3">
        {profile.education.map((e, i) => (
          <li key={e.degree}>
            <Reveal delay={i * 0.08} className="h-full">
              <article className="card card-hover h-full p-5">
                <GraduationCap size={22} className="text-accent-text" aria-hidden="true" />
                <h3 className="mt-3 font-semibold">{e.degree}</h3>
                <p className="mt-1 text-sm text-muted">{e.institution}</p>
                <p className="mt-3 font-mono text-sm text-accent-text">{e.detail}</p>
                <p className="mt-1 font-mono text-xs text-muted">{e.period}</p>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
