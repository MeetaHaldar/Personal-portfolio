import { ArrowDown, Download, MapPin, Send } from "lucide-react";
import { profile } from "../data/profile";
import { AvailabilityBadges } from "./ui/AvailabilityBadges";
import { SocialLinks } from "./ui/SocialLinks";
import { WorkflowGraph } from "./WorkflowGraph";

export function Hero() {
  const { photo, resume } = profile.links;
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(rgb(var(--border)) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(ellipse at 30% 40%, black 20%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(ellipse at 30% 40%, black 20%, transparent 70%)",
        }}
      />
      <div className="relative mx-auto grid max-w-page items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.25fr_1fr] lg:py-24">
        <div>
            <div className="mb-6 flex items-center gap-3">
              {photo ? (
                <img
                  src={photo}
                  alt={`Portrait of ${profile.name}`}
                  width={56}
                  height={56}
                  className="h-14 w-14 rounded-full border border-accent object-cover"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="flex h-14 w-14 items-center justify-center rounded-full bg-accent font-mono text-lg font-bold text-accent-fg"
                >
                  {profile.initials}
                </span>
              )}
              <p className="label-mono">Available for work</p>
            </div>

            <h1 id="hero-title" className="text-4xl font-extrabold tracking-tight sm:text-6xl">
              {profile.name}
            </h1>
            <p className="mt-3 font-mono text-sm text-accent-text sm:text-base">{profile.title}</p>
            <p className="mt-5 max-w-xl text-lg text-muted sm:text-xl">{profile.oneLiner}</p>

            <div className="mt-6">
              <AvailabilityBadges />
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="btn-primary">
                <ArrowDown size={16} aria-hidden="true" /> View Projects
              </a>
              <a href={resume} download className="btn-outline">
                <Download size={16} aria-hidden="true" /> Download Resume
              </a>
              <a href="#contact" className="btn-outline">
                <Send size={16} aria-hidden="true" /> Hire Me
              </a>
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
              <SocialLinks />
              <p className="flex items-start gap-2 text-sm text-muted">
                <MapPin size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                {profile.location}
              </p>
            </div>
        </div>

        <WorkflowGraph />
      </div>
    </section>
  );
}
