import { Code2, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../../data/profile";

/** Icons for links that are still empty in profile.ts are hidden, so there are no dead links. */
export function SocialLinks({ className = "" }: { className?: string }) {
  const { linkedin, github, leetcode, email } = profile.links;
  const items = [
    { label: "LinkedIn", href: linkedin, Icon: Linkedin, external: true },
    { label: "GitHub", href: github, Icon: Github, external: true },
    { label: "LeetCode", href: leetcode, Icon: Code2, external: true },
    { label: "Email", href: `mailto:${email}`, Icon: Mail, external: false },
  ].filter((i) => i.href);

  return (
    <ul className={`flex items-center gap-2 ${className}`} aria-label="Social links">
      {items.map(({ label, href, Icon, external }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            title={label}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-muted transition hover:border-accent hover:text-accent-text"
          >
            <Icon size={18} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
