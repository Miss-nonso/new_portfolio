"use client";

import { useRef, useState } from "react";

const groups = [
  {
    name: "Frontend",
    items: [
      "TypeScript",
      "JavaScript (ES6+)",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Bootstrap",
      "MobX",
      "Recharts",
      "Chart.js",
      "shadcn/ui",
      "React Flow",
    ],
  },
  {
    name: "Backend & data",
    items: [
      "Python",
      "FastAPI",
      "Node.js",
      "REST APIs",
      "Firebase Auth",
      "PostgreSQL",
      "TigerCloud DB",
      "TimescaleDB",
      "MongoDB",
      "Redis",
      "Kafka",
      "Stripe",
    ],
  },
  {
    name: "Practice",
    items: [
      "Accessible UI (WCAG)",
      "Performance",
      "Component architecture",
      "Figma to code",
      "Integration & chaos testing",
      "Docker",
      "Technical documentation",
      "Git · Agile",
      "AI-assisted development",
    ],
  },
  {
    name: "Domains",
    items: [
      "IoT dashboards",
      "Multi-tenant SaaS",
      "Enterprise apps",
      "Distributed systems",
      "Growth-stage startups",
    ],
  },
];

export function SkillOrbit() {
  const field = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  // The tilt is a mouse-only flourish: on touch, pointer events fire while
  // scrolling and would leave cards tilted or "stuck" in their hover state.
  const move = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    field.current?.style.setProperty(
      "--field-x",
      `${((event.clientX - bounds.left) / bounds.width - 0.5) * 7}deg`,
    );
    field.current?.style.setProperty(
      "--field-y",
      `${((event.clientY - bounds.top) / bounds.height - 0.5) * -7}deg`,
    );
  };

  return (
    <section className="skill-orbit-section" id="skills">
      <div className="skill-orbit-heading">
        <span>01 / SKILLS</span>
        <h2>
          What I
          <br />
          <em>work with.</em>
        </h2>
        <a className="capability-cta" href="#work">
          See the work <span>↓</span>
        </a>
      </div>
      <div
        className="skill-segment-field"
        ref={field}
        onPointerMove={move}
        onPointerLeave={() => {
          field.current?.style.setProperty("--field-x", "0deg");
          field.current?.style.setProperty("--field-y", "0deg");
        }}
      >
        <div className="field-grid" aria-hidden="true" />
        {groups.map((group, index) => (
          <article
            className={`skill-segment ${active === index ? "is-active" : ""}`}
            key={group.name}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setActive(index);
            }}
            onPointerLeave={() => setActive(null)}
            style={{ "--segment": index } as React.CSSProperties}
          >
            <span className="segment-number">0{index + 1}</span>
            <h3>{group.name}</h3>
            <div role="list">
              {group.items.map((item) => (
                <span className="skill-pill" role="listitem" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
