import { profile } from "../data/profile";
import { Reveal } from "./ui/Reveal";
import { Section } from "./ui/Section";

export function About() {
  return (
    <Section id="about" eyebrow="01 / about" title="About me">
      <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
        <Reveal className="space-y-4 text-lg text-muted">
          {profile.about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
        <Reveal delay={0.1}>
          <dl className="grid gap-3">
            {profile.about.facts.map((f) => (
              <div key={f.label} className="card flex items-baseline gap-4 px-5 py-4">
                <dt className="sr-only">{f.label}</dt>
                <dd className="shrink-0 whitespace-nowrap font-mono text-2xl font-bold text-accent-text">{f.value}</dd>
                <span className="text-sm text-muted" aria-hidden="true">
                  {f.label}
                </span>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
