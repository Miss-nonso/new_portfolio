"use client";

// Experience as a journey: four stops from internship to today, ending at the
// current role. Pick a stop and the role opens with its headline result
// counting up. Facts from the CV.

import { useEffect, useRef, useState } from "react";

type Role = {
  company: string;
  kind: string;
  dates: string;
  title: string;
  metric: string;
  metricLabel: string;
  did: string[];
  tags: string[];
  /** The role I am in today: marked "Now" at the end of the journey. */
  current?: boolean;
};

// Oldest first: the journey reads left to right and ends where I am now.
const roles: Role[] = [
  {
    company: "FlexiSAF",
    kind: "Internship",
    dates: "",
    title: "Frontend Developer Intern",
    metric: "WCAG",
    metricLabel: "accessible components and validated multi-step forms",
    did: [
      "Built accessible React and Tailwind CSS components to WCAG standards.",
      "Built secure multi-step forms with React Hook Form and Yup.",
    ],
    tags: ["React", "Tailwind CSS", "React Hook Form"],
  },
  {
    company: "Myllash",
    kind: "Contract",
    dates: "",
    title: "Frontend Developer",
    metric: "JS → React",
    metricLabel: "legacy client code moved to modern React",
    did: [
      "Shipped corporate sites and landing pages wired to REST APIs.",
      "Extended premium templates to fit each client's needs.",
    ],
    tags: ["React", "JavaScript", "PHP", "REST APIs"],
  },
  {
    company: "Yourekaa",
    kind: "Founding team",
    dates: "",
    title: "Founding Frontend Developer",
    metric: "92",
    metricLabel: "Lighthouse score, with a 25% faster first load",
    did: [
      "Architected the Next.js front end and a shared component library.",
      "Tuned assets, scripts, LCP and INP on the landing page and sign-up.",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    company: "Powerlabs",
    kind: "Now",
    current: true,
    dates: "Sep 2025 – present",
    title: "Software Engineer",
    metric: "98.61%",
    metricLabel: "faster data loads after moving the data layer to TigerCloud DB",
    did: [
      "Built Sentinel, the production fleet-monitoring dashboard, and led the Energy Trading module.",
      "Extended the multi-tenant Admin Dashboard and delivered Customer Support in Pai Enterprise.",
    ],
    tags: ["React", "TypeScript", "FastAPI", "PostgreSQL"],
  },
];

/** Counts a leading number up from zero; non-numeric metrics render as-is. */
function Metric({ value }: { value: string }) {
  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (!match) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const target = parseFloat(match[1]);
    const decimals = match[1].split(".")[1]?.length ?? 0;
    const suffix = match[2];
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 900);
      const eased = 1 - Math.pow(1 - t, 3);
      setShown((target * eased).toFixed(decimals) + suffix);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- restart only when the value changes
  }, [value]);

  return <b>{shown}</b>;
}

export function Experience() {
  const last = roles.length - 1;
  const [active, setActive] = useState(last);
  const stops = useRef<(HTMLButtonElement | null)[]>([]);
  const role = roles[active];

  const select = (index: number, focus = false) => {
    const next = Math.max(0, Math.min(last, index));
    setActive(next);
    if (focus) stops.current[next]?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const keys: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowDown: active + 1,
      ArrowLeft: active - 1,
      ArrowUp: active - 1,
      Home: 0,
      End: last,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    select(keys[event.key], true);
  };

  // Soft spotlight that follows the pointer across the panel.
  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--px", `${event.clientX - box.left}px`);
    event.currentTarget.style.setProperty("--py", `${event.clientY - box.top}px`);
  };

  return (
    <div className="xp-console">
      <div
        className="xp-route"
        role="tablist"
        aria-label="Career journey, oldest to current"
        onKeyDown={onKeyDown}
        style={{ "--xp-progress": active / last } as React.CSSProperties}
      >
        <span className="xp-route-line" aria-hidden="true">
          <i />
        </span>
        {roles.map((item, index) => (
          <button
            key={item.company}
            ref={(el) => {
              stops.current[index] = el;
            }}
            type="button"
            role="tab"
            id={`xp-tab-${index}`}
            aria-selected={active === index}
            aria-controls="xp-panel"
            tabIndex={active === index ? 0 : -1}
            className={[
              "xp-stop",
              index < active && "is-passed",
              item.current && "is-current",
            ]
              .filter(Boolean)
              .join(" ")}
            onClick={() => select(index)}
          >
            <span className="xp-dot" aria-hidden="true" />
            {item.current ? (
              <span className="xp-now">
                <i aria-hidden="true" /> Now
              </span>
            ) : (
              <span className="xp-stop-kind">{item.kind}</span>
            )}
            <b>{item.company}</b>
          </button>
        ))}
      </div>

      <div
        className={`xp-panel${role.current ? " is-current" : ""}`}
        id="xp-panel"
        role="tabpanel"
        aria-labelledby={`xp-tab-${active}`}
        onPointerMove={onPointerMove}
      >
        <div className="xp-panel-inner" key={role.company}>
          <div className="xp-meta">
            {role.current ? (
              <span className="xp-live">
                <i aria-hidden="true" /> Currently at {role.company}
              </span>
            ) : (
              <span>
                {role.company} · {role.kind}
              </span>
            )}
            {role.dates && <span>{role.dates}</span>}
          </div>
          <h3>{role.title}</h3>
          <p className="xp-metric">
            <Metric value={role.metric} />
            <span>{role.metricLabel}</span>
          </p>
          <ul>
            {role.did.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <div className="xp-tags" role="list" aria-label="Stack">
            {role.tags.map((tag) => (
              <span role="listitem" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="xp-steps">
          <button
            type="button"
            onClick={() => select(active - 1)}
            disabled={active === 0}
          >
            ← {active > 0 ? roles[active - 1].company : "Start"}
          </button>
          <button
            type="button"
            onClick={() => select(active + 1)}
            disabled={active === last}
          >
            {active < last ? `${roles[active + 1].company} →` : "You're up to date"}
          </button>
        </div>
      </div>
    </div>
  );
}
