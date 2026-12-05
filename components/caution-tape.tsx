// What I build, on a strip of caution tape that scrolls on its own.
// The moving copy is decorative (aria-hidden); screen readers get one plain list.

export const services = [
  "SaaS platforms",
  "Analytics dashboards",
  "Real-time monitoring",
  "Business websites",
  "Admin panels",
  "Internal tools",
  "IoT fleet platforms",
  "Payments & billing",
  "APIs & backends",
  "Multi-tenant apps",
  "Data pipelines",
  "Workflow automation",
  "Landing pages",
  "Energy trading systems",
];

type TapeProps = {
  items?: string[];
  /** Colour of the tape. */
  tone?: "gold" | "coral";
  /** Scroll right-to-left (default) or left-to-right. */
  reverse?: boolean;
  className?: string;
};

export function Tape({
  items = services,
  tone = "gold",
  reverse = false,
  className = "",
}: TapeProps) {
  return (
    <div
      className={`tape tape-${tone}${reverse ? " is-reverse" : ""} ${className}`}
      aria-hidden="true"
    >
      <div className="tape-track">
        {/* Two identical copies: the track slides by half its width, then loops. */}
        {[0, 1].map((copy) => (
          <ul key={copy}>
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/** Plain, readable version of the same list for assistive tech. */
export function ServicesList({ label = "What I build" }: { label?: string }) {
  return (
    <ul className="tape-sr" aria-label={label}>
      {services.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/** Two tapes crossed in an X, laid over the seam between two sections. */
export function TapeCrossing() {
  const shuffled = [...services.slice(7), ...services.slice(0, 7)];
  return (
    <div className="tape-crossing">
      <Tape tone="coral" reverse items={shuffled} className="tape-under" />
      <Tape tone="gold" className="tape-over" />
    </div>
  );
}
