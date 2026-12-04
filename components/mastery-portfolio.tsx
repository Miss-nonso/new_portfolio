"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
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
          <EarlierWork />
          <a className="work-cta" href="#contact">
            Got something to build? Let’s talk. <DoodleArrow />
          </a>
        </section>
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
