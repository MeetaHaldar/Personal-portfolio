import { ArrowUp } from "lucide-react";
import { profile } from "../data/profile";
import { SocialLinks } from "./ui/SocialLinks";

export function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto flex max-w-page flex-col items-start justify-between gap-5 px-5 sm:flex-row sm:items-center sm:px-8">
        <p className="text-sm text-muted">
          © 2026 {profile.name} · Built with React, TypeScript and Tailwind
        </p>
        <div className="flex items-center gap-2">
          <SocialLinks />
          <a
            href="#top"
            aria-label="Back to top"
            title="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-muted transition hover:border-accent hover:text-accent-text"
          >
            <ArrowUp size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
