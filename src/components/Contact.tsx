import { useEffect, useState } from "react";
import { Check, Copy, Download, Linkedin, Mail, Phone } from "lucide-react";
import { profile } from "../data/profile";
import { AvailabilityBadges } from "./ui/AvailabilityBadges";
import { Reveal } from "./ui/Reveal";
import { Section } from "./ui/Section";

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  }
}

export function Contact() {
  const { email, phone, linkedin, resume } = profile.links;
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(t);
  }, [copied]);

  return (
    <Section id="contact" eyebrow="08 / contact" title="Let's build something.">
      <Reveal>
        <div className="card p-6 sm:p-10">
          <AvailabilityBadges />
          <p className="mt-5 text-lg text-muted">{profile.responseTime}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${email}?subject=Opportunity%20for%20Meeta`} className="btn-primary">
              <Mail size={16} aria-hidden="true" /> Email me
            </a>
            <button
              type="button"
              className="btn-outline"
              onClick={async () => setCopied(await copyText(email))}
            >
              {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />} Copy email
            </button>
            {linkedin && (
              <a href={linkedin} target="_blank" rel="noopener noreferrer" className="btn-outline">
                <Linkedin size={16} aria-hidden="true" /> LinkedIn
              </a>
            )}
            <a href={resume} download className="btn-outline">
              <Download size={16} aria-hidden="true" /> Download Resume
            </a>
          </div>

          <p className="mt-6 font-mono text-sm text-muted">{email}</p>
          <p className="mt-2">
            <a
              href={`tel:${phone.replace(/[^+\d]/g, "")}`}
              className="inline-flex items-center gap-2 font-mono text-sm text-accent-text hover:underline"
            >
              <Phone size={14} aria-hidden="true" /> {phone}
            </a>
          </p>
        </div>
      </Reveal>

      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2"
      >
        {copied && (
          <p className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-fg shadow-lg">Copied!</p>
        )}
      </div>
    </Section>
  );
}
