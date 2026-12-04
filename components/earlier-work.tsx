"use client";

// Earlier work: smaller projects, each with a screenshot (links to the live
// site), what was built and how, and links to the live site and the code.
// Facts come from each repo's README and package.json.

import { useEffect, useRef, useState } from "react";

type EarlierProject = {
  name: string;
  type: string;
  summary: string;
  built: string[];
  stack: string[];
  live: string;
  code: string;
  image: string;
  imageAlt: string;
};

const projects: EarlierProject[] = [
  {
    name: "Kanban Dashboard",
    type: "Project management",
    summary: "Multi-board task manager with drag and drop.",
    built: [
      "Cards and columns drag across statuses with dnd-kit; status updates as you drop.",
      "Boards, tasks and subtasks persist in localStorage; light and dark themes.",
    ],
    stack: ["Next.js", "TypeScript", "dnd-kit", "shadcn/ui"],
    live: "https://purple-kanban.netlify.app/",
    code: "https://github.com/Miss-nonso/kanban-dashboard",
    image: "/work/kanban.jpg",
    imageAlt:
      "Kanban board titled Platform Launch with Todo, Doing and Done columns of task cards.",
  },
  {
    name: "Techember",
    type: "Event ticketing",
    summary: "Three-step ticket booking that ends in a downloadable ticket.",
    built: [
      "Validated multi-step form with React Hook Form; progress is saved to localStorage, so a refresh loses nothing.",
      "Drag-and-drop avatar upload; the finished ticket downloads as a PNG via html2canvas.",
    ],
    stack: ["React", "Vite", "React Hook Form", "html2canvas"],
    live: "https://conference-ticket-generator-rolr.vercel.app/",
    code: "https://github.com/Miss-nonso/conference-ticket-generator",
    image: "/work/techember.jpg",
    imageAlt:
      "Ticket selection step for Techember Fest 25 with Free, VIP and VVIP ticket options.",
  },
  {
    name: "Photosnap",
    type: "Marketing site",
    summary: "Four-page site for a photo-sharing platform.",
    built: [
      "Home, stories, features and pricing as App Router pages built from shared components.",
      "Interactive pricing toggle, plus an accessible nav and mobile drawer from Radix/shadcn.",
    ],
    stack: ["Next.js", "Tailwind CSS", "shadcn/ui", "Framer Motion"],
    live: "https://perfecto-photosnap.netlify.app/",
    code: "https://github.com/Miss-nonso/photosnap",
    image: "/work/photosnap.jpg",
    imageAlt:
      "Photosnap home page: 'Create and share your photo stories' beside a photo of a man on a pier.",
  },
  {
    name: "FourDevs",
    type: "Agency landing page",
    summary: "Landing page for a team of senior developers.",
    built: [
      "Hero, services, portfolio and contact sections on a custom colour and type system.",
      "Framer Motion entrance animations, responsive from phone to desktop.",
    ],
    stack: ["Next.js", "Tailwind CSS", "Framer Motion"],
    live: "https://professionalll.netlify.app/",
    code: "https://github.com/Miss-nonso/fourDevsTask",
    image: "/work/fourdevs.jpg",
    imageAlt:
      "4Devs hero: 'Building exceptional digital solutions with expert precision' over a blurred code background.",
  },
  {
    name: "WhatsApp Clone",
    type: "Interface study",
    summary: "WhatsApp Web's chat screen, rebuilt without a framework.",
    built: [
      "Chat list, conversation, quoted replies and read ticks in plain HTML and CSS.",
      "Vanilla JavaScript sends messages into the thread with a live timestamp.",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    live: "https://whatsapp-vanilla.vercel.app/",
    code: "https://github.com/Miss-nonso/whatsapp_vanilla",
    image: "/work/whatsapp.jpg",
    imageAlt:
      "WhatsApp-style dark chat screen with a contact list and a conversation thread.",
  },
];

export function EarlierWork() {
  const [view, setView] = useState<"carousel" | "grid">("carousel");
  const [current, setCurrent] = useState(0);
  const track = useRef<HTMLDivElement>(null);

  // Keep the counter in sync with native (touch, trackpad, keyboard) scrolling.
  useEffect(() => {
    const el = track.current;
    if (!el || view !== "carousel") return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const cards = [...el.children] as HTMLElement[];
        const left = el.getBoundingClientRect().left;
        let best = 0;
        let bestDist = Infinity;
        cards.forEach((card, index) => {
          const dist = Math.abs(card.getBoundingClientRect().left - left);
          if (dist < bestDist) {
            bestDist = dist;
            best = index;
          }
        });
        setCurrent(best);
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [view]);

  const goTo = (index: number) => {
    const el = track.current;
    if (!el) return;
    const next = Math.max(0, Math.min(projects.length - 1, index));
    const card = el.children[next] as HTMLElement | undefined;
    if (!card) return;
    el.scrollTo({
      left: card.offsetLeft - el.offsetLeft,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <div className="ew">
      <div className="ew-head">
        <div className="gallery-heading">
          <h3>Earlier work</h3>
          <p>Smaller builds. Swipe through, tap a screenshot to open it live.</p>
        </div>
        <div className="ew-controls">
          <div className="ew-toggle" role="group" aria-label="Gallery view">
            {(["carousel", "grid"] as const).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={view === option}
                onClick={() => setView(option)}
              >
                {option}
              </button>
            ))}
          </div>
          {view === "carousel" && (
            <div className="ew-nav">
              <button
                type="button"
                onClick={() => goTo(current - 1)}
                disabled={current === 0}
                aria-label="Previous project"
              >
                ←
              </button>
              <span aria-live="polite">
                {String(current + 1).padStart(2, "0")} /{" "}
                {String(projects.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => goTo(current + 1)}
                disabled={current === projects.length - 1}
                aria-label="Next project"
              >
                →
              </button>
            </div>
          )}
        </div>
      </div>

      <div
        ref={track}
        className={`ew-track is-${view}`}
        data-lenis-prevent-touch
        {...(view === "carousel" && {
          role: "region",
          "aria-roledescription": "carousel",
          "aria-label": "Earlier projects. Swipe or scroll sideways.",
          tabIndex: 0,
        })}
      >
        {projects.map((project, index) => (
          <article className="ew-card" key={project.name}>
            <a
              className="ew-shot"
              href={project.live}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open the ${project.name} live site`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- static export, no image optimisation */}
              <img src={project.image} alt={project.imageAlt} loading="lazy" />
              <span className="ew-shot-cta" aria-hidden="true">
                Open live site ↗
              </span>
            </a>
            <div className="ew-body">
              <span className="case-context">
                {String(index + 1).padStart(2, "0")} / {project.type}
              </span>
              <h4>{project.name}</h4>
              <p className="ew-summary">{project.summary}</p>
              <ul>
                {project.built.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <div className="case-stack" role="list" aria-label="Stack">
                {project.stack.map((tool) => (
                  <span role="listitem" key={tool}>
                    {tool}
                  </span>
                ))}
              </div>
              <div className="ew-links">
                <a href={project.live} target="_blank" rel="noreferrer">
                  Live site ↗
                </a>
                <a href={project.code} target="_blank" rel="noreferrer">
                  View code ↗
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
