import { Award, Trophy } from "lucide-react";
import { profile } from "../data/profile";
import { Reveal } from "./ui/Reveal";
import { Section } from "./ui/Section";

export function Achievements() {
  return (
    <Section id="achievements" eyebrow="07 / achievements" title="Achievements">
      <ul className="grid gap-5 md:grid-cols-2">
        {profile.achievements.map((a, i) => {
          const href = a.linkKey ? profile.links[a.linkKey] : "";
          const Icon = i === 0 ? Trophy : Award;
          return (
            <li key={a.highlight}>
              <Reveal delay={i * 0.08} className="h-full">
                <div className="card card-hover flex h-full items-start gap-4 p-5">
                  <Icon size={24} className="mt-0.5 shrink-0 text-accent-text" aria-hidden="true" />
                  <p className="text-lg">
                    {a.text}{" "}
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-accent-text underline underline-offset-4"
                      >
                        {a.highlight}
                      </a>
                    ) : (
                      <strong>{a.highlight}</strong>
                    )}{" "}
                    {a.suffix}
                  </p>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
