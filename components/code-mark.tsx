// The site mark: a </> tile, same artwork as app/icon.svg (the favicon).
export function CodeMark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`code-mark ${className}`}
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="64" height="64" rx="15" fill="#241917" />
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="13"
        fill="none"
        stroke="#f0c35a"
        strokeOpacity=".22"
        strokeWidth="2"
      />
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="6.5"
      >
        <path className="code-mark-left" d="M22 19 9.5 32 22 45" stroke="#f0c35a" />
        <path className="code-mark-right" d="M42 19 54.5 32 42 45" stroke="#f0c35a" />
        <path className="code-mark-slash" d="M36.5 14.5 27.5 49.5" stroke="#ef6848" />
      </g>
    </svg>
  );
}
