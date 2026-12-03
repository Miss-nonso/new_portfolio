"use client";

import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { Decisions } from "@/components/decisions";
import { FeaturedWork } from "@/components/featured-work";
import { ScrollFootprints } from "@/components/scroll-footprints";
import { SkillOrbit } from "@/components/skill-orbit";

type GalleryProject = {
  name: string;
  type: string;
  kind: "Side project" | "Earlier work";
  result: string;
  detail: string;
  href: string;
};

// Personal / repo projects go first. Add new ones here, e.g.
// { name: "…", type: "…", kind: "Side project", result: "…", detail: "…", href: "https://…" },
const sideProjects: GalleryProject[] = [];

const earlierWork: GalleryProject[] = [
  {
    name: "Kanban Dashboard",
    type: "WORKFLOW SYSTEM",
    kind: "Earlier work",
    result: "Task board with status and priority.",
    detail: "Next.js · TypeScript · Tailwind CSS",
    href: "https://purple-kanban.netlify.app/",
  },
  {
    name: "Techember",
    type: "BOOKING FLOW",
    kind: "Earlier work",
    result: "Multi-step ticket booking with validation.",
    detail: "Next.js · React · Tailwind CSS",
    href: "https://conference-ticket-generator-rolr.vercel.app/",
  },
  {
    name: "Photosnap",
    type: "CONTENT PLATFORM",
    kind: "Earlier work",
    result: "Responsive photo-sharing marketing site.",
    detail: "Next.js · React · Tailwind CSS",
    href: "https://perfecto-photosnap.netlify.app/",
  },
  {
    name: "FourDevs",
    type: "PRODUCT SITE",
    kind: "Earlier work",
    result: "Product landing page with motion.",
    detail: "Next.js · React · Tailwind CSS",
    href: "https://professionalll.netlify.app/",
  },
  {
    name: "WhatsApp Clone",
    type: "INTERFACE STUDY",
    kind: "Earlier work",
    result: "Desktop chat interface rebuilt in detail.",
    detail: "Next.js · React · Tailwind CSS",
    href: "https://whatsapp-vanilla.vercel.app/",
  },
];

const work = [...sideProjects, ...earlierWork].map((project, index) => ({
  ...project,
  number: String(index + 1).padStart(2, "0"),
}));

const careerJourney = [
  {
    number: "01",
    period: "INTERNSHIP / FlexiSAF",
    dates: "",
    title: "Frontend Developer Intern",
    impact: "WCAG-COMPLIANT UI",
    did: [
      "Built accessible React components to WCAG standards.",
      "Built validated multi-step forms with React Hook Form and Yup.",
    ],
    tags: ["React", "Tailwind CSS", "React Hook Form"],
  },
  {
    number: "02",
    period: "CONTRACT / Myllash",
    dates: "",
    title: "Frontend Developer",
    impact: "LEGACY JS → REACT",
    did: [
      "Shipped client sites and landing pages wired to REST APIs.",
      "Moved legacy JavaScript to modern React.",
    ],
    tags: ["React", "JavaScript", "PHP", "REST APIs"],
  },
  {
    number: "03",
    period: "FOUNDING TEAM / Yourekaa",
    dates: "",
    title: "Founding Frontend Developer",
    impact: "LIGHTHOUSE 92 · −25% LOAD TIME",
    did: [
      "Architected the Next.js front end and a shared component library.",
      "Tuned assets, scripts, LCP and INP for a faster first load.",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    number: "04",
    period: "NOW / Powerlabs",
    dates: "SEP 2025 – PRESENT",
    title: "Software Engineer",
    impact: "98.61% FASTER DATA LOADS",
    did: [
      "Built Sentinel and led the Energy Trading module.",
      "Extended the multi-tenant Admin Dashboard and Customer Support.",
    ],
    tags: ["React", "TypeScript", "FastAPI", "PostgreSQL"],
  },
];

function DoodleArrow() {
  return (
    <span className="doodle-arrow" aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  );
}

export function MasteryPortfolio() {
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(0);
  const [view, setView] = useState<"grid" | "carousel">("grid");
  const [carouselIndex, setCarouselIndex] = useState(0);
  const swipe = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const swiped = useRef(false);

  // In the carousel the visible project is also the open one, so its details
  // and live link are always shown, whichever way the visitor navigates.
  const goTo = (next: number) => {
    const index = (next + work.length) % work.length;
    setCarouselIndex(index);
    setOpen(index);
  };
  const carouselHandlers =
    view === "carousel"
      ? {
          onPointerDown: (event: React.PointerEvent) => {
            swiped.current = false;
            swipe.current = {
              x: event.clientX,
              y: event.clientY,
              moved: false,
            };
          },
          onPointerUp: (event: React.PointerEvent) => {
            const start = swipe.current;
            swipe.current = null;
            if (!start) return;
            const dx = event.clientX - start.x;
            const dy = event.clientY - start.y;
            if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
              swiped.current = true;
              goTo(carouselIndex + (dx < 0 ? 1 : -1));
            }
          },
          onPointerCancel: () => {
            swipe.current = null;
          },
          onKeyDown: (event: React.KeyboardEvent) => {
            if (event.key === "ArrowRight") goTo(carouselIndex + 1);
            else if (event.key === "ArrowLeft") goTo(carouselIndex - 1);
            else return;
            event.preventDefault();
          },
        }
      : {};

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.18,
      easing: (progress) => 1 - Math.pow(1 - progress, 4),
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.92,
      anchors: true,
    });
    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = window.requestAnimationFrame(raf);
    };
    frame = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);
  useEffect(() => {
    const move = (event: PointerEvent) => {
      root.current?.style.setProperty("--mx", `${event.clientX}px`);
      root.current?.style.setProperty("--my", `${event.clientY}px`);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const progress = Math.min(
        1,
        window.scrollY / Math.max(window.innerHeight, 1),
      );
      root.current?.style.setProperty(
        "--scroll-turn",
        `${window.scrollY * 0.06}deg`,
      );
      root.current?.style.setProperty("--scroll-lift", `${progress * -48}px`);
      root.current?.style.setProperty("--scroll-fade", `${1 - progress * 0.3}`);
    };
    const scroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", scroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const candidates = Array.from(
      root.current?.querySelectorAll<HTMLElement>(
        [
          ".skill-orbit-section",
          ".fusion-work",
          ".mastery-proof",
          ".playroom",
          ".mastery-contact",
          ".skill-orbit-heading > *",
          ".skill-segment",
          ".fusion-project",
          ".case-study",
          ".exp-row",
          ".game",
          ".mastery-contact > *",
        ].join(","),
      ) ?? [],
    );

    candidates.forEach((element, index) => {
      element.classList.add("scroll-reveal");
      element.style.setProperty("--reveal-order", String(index % 5));
    });

    // Reveal once: re-hiding content as it leaves the viewport made sections
    // flash blank when jumping between them via the nav.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in-view");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08 },
    );
    candidates.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      candidates.forEach((element) => {
        element.classList.remove("scroll-reveal", "is-in-view");
        element.style.removeProperty("--reveal-order");
      });
    };
  }, []);
  return (
    <div className="mastery" ref={root}>
      <ScrollFootprints />
      <a className="mastery-skip" href="#work">
        Skip to work
      </a>
      <header className="mastery-nav">
        <a
          href="#top"
          className="mastery-mark"
          aria-label="Chinonso Daniels home"
        >
          CD
          <DoodleArrow />
        </a>
        <p>CHINONSO DANIELS / SOFTWARE ENGINEER</p>
        <nav>
          <a href="#skills">Skills</a>
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main id="top">
        <section className="mastery-hero fusion-hero">
          <div className="hero-orbit" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <div className="code-construct" aria-hidden="true">
            <div className="code-rotor">
              <span>&lt;/&gt;</span>
              <span>{`{ }`}</span>
              <span>fn()</span>
              <span>01</span>
              <span>API</span>
              <span>→</span>
            </div>
          </div>
          <div className="hero-sticker sticker-one">
            FULL-STACK
            <br />
            ENGINEER
          </div>
          <div className="hero-sticker sticker-two">
            FOLLOW
            <br />
            THE PROBLEM <DoodleArrow />
          </div>
          <div className="mastery-statement">
            <p>CHINONSO DANIELS </p>
            <h1>
              BUILDING SOFTWARE
              <br />
              FOR <em>REAL-WORLD</em>
              <br />
              DECISIONS.
            </h1>
          </div>
          <div className="hero-foot">
            <ul className="hero-focus" aria-label="What I work on">
              <li>SaaS platforms</li>
              <li>Analytics dashboards</li>
              <li>Real-time monitoring</li>
              <li>Business websites</li>
            </ul>
            {/* <div className="hero-actions">
              <a className="hero-work-link" href="#work">
                See selected work <span>↓</span>
              </a>
              <a
                className="hero-email-link"
                href="mailto:chinonsodaniels2020@gmail.com"
              >
                Email Chinonso <DoodleArrow />
              </a>
              <a className="hero-contact-link" href="#contact">
                Start a conversation <DoodleArrow />
              </a>
            </div> */}
          </div>
        </section>
        <SkillOrbit />
        <section className="mastery-work fusion-work" id="work">
          <div className="section-label">02 / WORK</div>
          <h2>
            What &nbsp; I&rsquo;ve
            <br />
            <em>built.</em>
          </h2>
          <FeaturedWork />
          <div className="gallery-heading">
            <h3>{sideProjects.length ? "More work" : "Earlier work"}</h3>
          </div>
          <div className="work-viewbar" aria-label="Project gallery view">
            <span>VIEW</span>
            {(["grid", "carousel"] as const).map((option) => (
              <button
                key={option}
                onClick={() => {
                  if (option === "carousel") setCarouselIndex(open);
                  setView(option);
                }}
                aria-pressed={view === option}
              >
                {option}
              </button>
            ))}
            <i>{String(work.length).padStart(2, "0")} PROJECTS</i>
          </div>
          <div
            className={`work-list work-view-${view}`}
            {...carouselHandlers}
            {...(view === "carousel" && {
              role: "region",
              "aria-roledescription": "carousel",
              "aria-label": "Selected projects. Swipe or use arrow keys.",
            })}
          >
            {work.map((item, index) => (
              <article
                key={item.name}
                className={`fusion-project fusion-project-${index} ${open === index ? "is-open" : ""} ${carouselIndex === index ? "is-current" : ""}`}
              >
                <button
                  onClick={() => {
                    if (swiped.current) {
                      swiped.current = false;
                      return;
                    }
                    setOpen(index);
                    if (view === "carousel") setCarouselIndex(index);
                  }}
                  aria-expanded={open === index}
                  tabIndex={
                    view === "carousel" && carouselIndex !== index
                      ? -1
                      : undefined
                  }
                >
                  <div className="project-ornament" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </div>
                  <span>
                    {item.number} /{" "}
                    {item.kind === "Earlier work" ? "EARLIER · " : ""}
                    {item.type}
                  </span>
                  <strong>{item.name}</strong>
                  <small>{item.result}</small>
                  <DoodleArrow />
                </button>
                {open === index && (
                  <div className="work-detail">
                    <span>{item.detail}</span>
                    <a
                      className="project-live"
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Open live project <DoodleArrow />
                    </a>
                  </div>
                )}
              </article>
            ))}
          </div>
          {view === "carousel" && (
            <div className="carousel-nav">
              <button
                onClick={() => goTo(carouselIndex - 1)}
                aria-label="Previous project"
              >
                ←
              </button>
              <span aria-live="polite">
                {String(carouselIndex + 1).padStart(2, "0")} /{" "}
                {String(work.length).padStart(2, "0")}
              </span>
              <button
                onClick={() => goTo(carouselIndex + 1)}
                aria-label="Next project"
              >
                →
              </button>
            </div>
          )}
          <a className="work-cta" href="#contact">
            Got something to build? Let’s talk. <DoodleArrow />
          </a>
        </section>
        <section className="mastery-proof" id="experience">
          <div className="proof-title">
            <span>03 / EXPERIENCE</span>
            <h2>
              Where I&rsquo;ve
              <br />
              <em>worked.</em>
            </h2>
          </div>
          <ol className="exp-list">
            {[...careerJourney].reverse().map((stop) => {
              const [kind, company] = stop.period.split(" / ");
              return (
                <li className="exp-row" key={stop.number}>
                  <div className="exp-when">
                    <b>{company}</b>
                    {stop.dates && <span>{stop.dates}</span>}
                  </div>
                  <article className="nda-card exp-card">
                    <div className="nda-card-head">
                      <span className="case-context">
                        {kind.toLowerCase()}
                      </span>
                      <b>{stop.impact}</b>
                    </div>
                    <h3>{stop.title}</h3>
                    <ul>
                      {stop.did.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                    <div className="case-stack" role="list" aria-label="Tools">
                      {stop.tags.map((tag) => (
                        <span role="listitem" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </section>
        <Decisions />
        <section className="mastery-contact" id="contact">
          <span>05 / LET’S TALK</span>
          <h2>
            When it has
            <br />
            to <em>ship,</em>
            <br />
            bring me in.
          </h2>
          <a href="mailto:chinonsodaniels2020@gmail.com">
            Email me <DoodleArrow />
          </a>
          <div>
            <a href="https://github.com/Miss-nonso">GitHub</a>
            <a href="https://linkedin.com/in/nonso-daniels">LinkedIn</a>
            <a href="/Chinonso-Daniels-CV.txt" download>
              Download CV
            </a>
            <a href="mailto:chinonsodaniels2020@gmail.com">
              chinonsodaniels2020@gmail.com
            </a>
          </div>
          <footer className="mastery-footer">
            <a
              className="mastery-footer-mark"
              href="#top"
              aria-label="Back to top"
            >
              CD
              <DoodleArrow />
            </a>
            <small>© 2026 CHINONSO DANIELS </small>
          </footer>
        </section>
      </main>
    </div>
  );
}
