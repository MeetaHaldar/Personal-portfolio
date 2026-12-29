import { profile } from "../data/profile";

export function JsonLd() {
  const { linkedin, github, leetcode } = profile.links;
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.seo.jobTitle,
    email: `mailto:${profile.links.email}`,
    sameAs: [linkedin, github, leetcode].filter(Boolean),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
