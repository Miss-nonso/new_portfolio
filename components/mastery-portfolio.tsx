"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { setLenis } from "@/lib/lenis";
import { BackToTop } from "@/components/back-to-top";
import { ServicesList, Tape, TapeCrossing } from "@/components/caution-tape";
import { CodeMark } from "@/components/code-mark";
import { Decisions } from "@/components/decisions";
import { EarlierWork } from "@/components/earlier-work";
import { Experience } from "@/components/experience";
import { FeaturedWork } from "@/components/featured-work";
import { ScrollFootprints } from "@/components/scroll-footprints";
import { SkillOrbit } from "@/components/skill-orbit";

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
    setLenis(lenis);
    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = window.requestAnimationFrame(raf);
    };
    frame = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(frame);
      setLenis(null);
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
          ".ew",
          ".xp-console",
          ".case-study",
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
      <BackToTop />
      <a className="mastery-skip" href="#work">
        Skip to work
      </a>
      <header className="mastery-nav">
        <a
          href="#top"
          className="mastery-mark"
          aria-label="Chinonso Daniels home"
        >
          <CodeMark />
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
              FOR THE <em>REAL</em>
              <br />
              <em>WORLD.</em>
            </h1>
            <div className="hero-cta">
              <a
                className="hero-cta-primary"
                href="mailto:chinonsodaniels2020@gmail.com"
              >
                Email me <span aria-hidden="true">↗</span>
              </a>
              <a
                className="hero-cta-secondary"
                href="/Chinonso-Daniels-CV.pdf"
                download="Chinonso-Daniels-CV.pdf"
              >
                Download CV <span aria-hidden="true">↓</span>
              </a>
              <div className="hero-social" role="list" aria-label="Socials">
                <a
                  role="listitem"
                  href="https://github.com/Miss-nonso"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
                  </svg>
                </a>
                <a
                  role="listitem"
                  href="https://linkedin.com/in/nonso-daniels"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
          <div className="hero-foot hero-tape">
            <ServicesList label="What I work on" />
            <Tape />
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
          <EarlierWork />
          <a className="work-cta" href="#contact">
            Got something to build? Let’s talk. <DoodleArrow />
          </a>
        </section>
        <TapeCrossing />
        <section className="mastery-proof xp" id="experience">
          <div className="proof-title">
            <span>03 / EXPERIENCE</span>
            <h2>
              Where I&rsquo;ve
              <br />
              <em>worked.</em>
            </h2>
            <p className="xp-intro">
              Intern to full-stack engineer in four steps. Today I&rsquo;m at{" "}
              <strong>Powerlabs</strong>.
            </p>
          </div>
          <Experience />
        </section>
        <Decisions />
        <section className="mastery-contact" id="contact">
          <span>05 / LET’S TALK</span>
          <h2>
            Have something
            <br />
            to <em>build?</em>
            <br />
            I&rsquo;ll ship it.
          </h2>
          <a href="mailto:chinonsodaniels2020@gmail.com">
            Email me <DoodleArrow />
          </a>
          <div>
            <a href="https://github.com/Miss-nonso">GitHub</a>
            <a href="https://linkedin.com/in/nonso-daniels">LinkedIn</a>
            <a href="/Chinonso-Daniels-CV.pdf" download="Chinonso-Daniels-CV.pdf">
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
              <CodeMark />
            </a>
            <small>© 2026 CHINONSO DANIELS </small>
          </footer>
        </section>
      </main>
    </div>
  );
}
