import { profile } from "../../data/profile";

export function AvailabilityBadges() {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Availability">
      {profile.availability.map((label) => (
        <li
          key={label}
          className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-sm font-medium"
        >
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60 motion-safe:animate-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          {label}
        </li>
      ))}
    </ul>
  );
}
