import { useReducedMotion } from "framer-motion";

const NODES = [
  { label: "Webhook", sub: "trigger", x: 20, y: 10 },
  { label: "Claude API", sub: "classify", x: 190, y: 110 },
  { label: "MongoDB", sub: "store", x: 20, y: 210 },
  { label: "Email", sub: "notify", x: 190, y: 310 },
];
const W = 150;
const H = 52;
const DURATION = 7;

// One continuous path that runs behind the nodes, so the pulse appears to pass through each one.
const PATH =
  "M95 10 L95 62 C95 86 265 86 265 110 L265 162 C265 186 95 186 95 210 L95 262 C95 286 265 286 265 310 L265 362";

// Approximate share of the path at which the pulse reaches each node.
const ARRIVE = [0, 0.31, 0.62, 0.93];

export function WorkflowGraph() {
  const reduce = useReducedMotion();
  return (
    <svg
      viewBox="0 0 360 372"
      role="img"
      aria-label="Automation workflow: a webhook triggers the Claude API, which stores data in MongoDB and sends an email."
      className="mx-auto h-auto w-full max-w-[22rem]"
    >
      <path d={PATH} fill="none" stroke="rgb(var(--border))" strokeWidth="2" />
      <path d={PATH} fill="none" stroke="rgb(var(--accent))" strokeOpacity="0.7" strokeWidth="2" className="wf-flow" />

      {NODES.map((n, i) => (
        <g key={n.label}>
          <rect
            x={n.x}
            y={n.y}
            width={W}
            height={H}
            rx="10"
            fill="rgb(var(--surface))"
            stroke="rgb(var(--border))"
            strokeWidth="1.5"
            className="wf-node"
            style={{ animationDelay: `${ARRIVE[i] * DURATION}s` }}
          />
          <circle cx={n.x + 18} cy={n.y + H / 2} r="4" fill="rgb(var(--accent))" />
          <text
            x={n.x + 32}
            y={n.y + 23}
            fill="rgb(var(--fg))"
            fontSize="14"
            fontWeight="600"
            fontFamily="'Inter Variable', sans-serif"
          >
            {n.label}
          </text>
          <text
            x={n.x + 32}
            y={n.y + 40}
            fill="rgb(var(--muted))"
            fontSize="11"
            fontFamily="'JetBrains Mono Variable', monospace"
          >
            {`0${i + 1} · ${n.sub}`}
          </text>
        </g>
      ))}

      {!reduce && (
        <circle r="5" fill="rgb(var(--accent))" style={{ filter: "drop-shadow(0 0 6px rgb(var(--accent)))" }}>
          <animateMotion dur={`${DURATION}s`} repeatCount="indefinite" path={PATH} />
        </circle>
      )}
    </svg>
  );
}
