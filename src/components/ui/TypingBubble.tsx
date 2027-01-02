/**
 * Lucide's chat bubble with three dots inside. When the nearest `.group` ancestor is hovered or
 * focused, the dots appear and bounce like someone typing a reply (`.typing-dots` in globals.css).
 * Static under reduced motion.
 */
export function TypingBubble({ size = 15 }: { size?: number }) {
  return (
    <svg
      aria-hidden
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
    >
      <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
      <g className="typing-dots" fill="currentColor" stroke="none">
        <circle cx="8" cy="12" r="1.3" />
        <circle cx="12" cy="12" r="1.3" />
        <circle cx="16" cy="12" r="1.3" />
      </g>
    </svg>
  );
}
