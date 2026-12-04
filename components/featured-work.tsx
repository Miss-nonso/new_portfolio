// Featured work in two groups:
//  - personal projects: public code, screenshots, live links
//  - professional work under NDA: what I did, no product visuals or internals
// Keep copy short: a one-line hook, two bullets, the stack. Facts come from
// each project's README and the CV.

type Link = { label: string; href: string };

type Project = {
  name: string;
  context: string;
  summary: string;
  points: string[];
  stack: string[];
  /** Hosted demo. Leave empty until deployed; the "Live site" link appears when set. */
  live: string;
  /** Short line under the live button that removes friction (e.g. demo login). */
  liveNote?: string;
  links: Link[];
  preview: "chart" | "pipeline";
  image?: string;
  imageAlt?: string;
};

type NdaWork = {
  name: string;
  context: string;
  summary: string;
  impact?: string;
  did: string[];
  stack: string[];
};

const projects: Project[] = [
  {
    name: "Quorum",
    context: "Job scheduler · workflow engine",
    summary:
      "Kill a worker mid-task and another one finishes it. Built on PostgreSQL alone.",
    points: [
      "Leases and fencing tokens stop a frozen worker from overwriting a result.",
      "Chaos-tested: CI kills real processes and every run still succeeds.",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "Next.js", "React Flow"],
    live: "https://quorum-woad-one.vercel.app/",
    liveNote: "No sign-in. Crash a worker and watch it recover.",
    links: [{ label: "Code", href: "https://github.com/Miss-nonso/Quorum" }],
    preview: "pipeline",
    image: "/work/quorum.jpg",
    imageAlt:
      "Quorum dashboard: a workflow graph, a timeline showing a worker lost mid-task and the step retried, and a list of healthy and dead workers.",
  },
  {
    name: "NexusFlow",
    context: "Event-driven order processing",
    summary:
      "Orders flow through inventory, payment and fulfilment over Kafka. A failed step can't double-charge or oversell.",
    points: [
      "Each service owns its database; an outbox and inbox make every step durable.",
      "Stripe payments with signed webhooks, idempotent refunds and an append-only ledger.",
    ],
    stack: ["Next.js", "TypeScript", "Kafka", "PostgreSQL", "Stripe"],
    live: "https://nexus-flow-liard.vercel.app/",
    liveNote: "One-click demo sign-in: the password is on the login screen.",
    links: [{ label: "Code", href: "https://github.com/Miss-nonso/NexusFlow" }],
    preview: "pipeline",
    image: "/work/nexusflow.jpg",
    imageAlt:
      "NexusFlow dashboard: 1,887 orders, 85.3% success rate, 4.97 s average processing time, and a live order-throughput chart.",
  },
  {
    name: "Markup Ventures",
    context: "Multi-tenant IoT platform",
    summary:
      "Provision devices, stream telemetry, raise alerts and plan maintenance across a fleet.",
    points: [
      "Telemetry runs Redis Stream → worker → TimescaleDB → live dashboard.",
      "Row-level security keeps each tenant's data apart, even from admins.",
    ],
    stack: ["Next.js", "FastAPI", "TimescaleDB", "Redis"],
    live: "https://markup-ventures.vercel.app/",
    liveNote:
      "One-click demo account. The first sign-in can take a minute while the server wakes.",
    links: [
      { label: "Code", href: "https://github.com/Miss-nonso/markup-ventures" },
    ],
    preview: "chart",
    image: "/work/markup.jpg",
    imageAlt:
      "Markup Ventures dashboard: live readings for rotational speed, flow rate and operating hours, and a 24-hour fleet telemetry chart flagging critical temperature and vibration.",
  },
];

const ndaWork: NdaWork[] = [
  {
    name: "Sentinel",
    context: "Fleet monitoring · production",
    summary: "Real-time monitoring for a fleet of energy systems.",
    impact: "98.61% faster data loads",
    did: [
      "Built it end to end: live metrics, charts, layouts stakeholders present as-is.",
      "Moved the data layer to TigerCloud DB after benchmarking S3 and InfluxDB.",
    ],
    stack: ["React", "TypeScript", "FastAPI", "TigerCloud DB"],
  },
  {
    name: "Energy Trading",
    context: "Pai Enterprise · module lead",
    summary: "Buyer management, billing and energy data management.",
    impact: "Led full stack",
    did: [
      "Led the module from data model to UI.",
      "Designed the backend integration across PostgreSQL and analytics services.",
    ],
    stack: ["React", "FastAPI", "PostgreSQL", "MongoDB"],
  },
  {
    name: "Admin Dashboard",
    context: "Multi-tenant platform",
    summary: "One platform for many organisations, their sites and assets.",
    did: [
      "Built the enterprise, location and asset models and their migrations.",
      "Implemented role-based access control for managing sites and assets.",
    ],
    stack: ["React", "FastAPI", "PostgreSQL", "shadcn/ui"],
  },
  {
    name: "Customer Support",
    context: "Pai Enterprise",
    summary: "Support tooling inside Pai Enterprise.",
    did: ["Delivered the UI, API integration and role-based access."],
    stack: ["React", "TypeScript", "FastAPI"],
  },
];

function Preview({ kind }: { kind: Project["preview"] }) {
  if (kind === "chart") {
    return (
      <div className="case-preview case-preview-chart" aria-hidden="true">
        <div className="case-preview-stats">
          <i />
          <i />
          <i />
        </div>
        <svg viewBox="0 0 200 80" preserveAspectRatio="none">
          <polyline points="0,62 20,55 40,58 60,40 80,44 100,28 120,34 140,20 160,26 180,14 200,18" />
          <polyline points="0,70 20,68 40,64 60,66 80,58 100,60 120,52 140,55 160,48 180,50 200,44" />
        </svg>
      </div>
    );
  }
  return (
    <div className="case-preview case-preview-pipeline" aria-hidden="true">
      {["order", "inventory", "payment", "fulfilment"].map((step) => (
        <span key={step}>{step}</span>
      ))}
    </div>
  );
}

export function FeaturedWork() {
  return (
    <>
      <div className="gallery-heading">
        <h3>Personal projects</h3>
        <p>Designed and built end to end. Code is public.</p>
      </div>
      <div className="case-studies">
        {projects.map((project, index) => (
          <article
            className={`case-study case-study-${index + 1}`}
            key={project.name}
          >
            {(() => {
              const visual = project.image ? (
                // eslint-disable-next-line @next/next/no-img-element -- static export, no image optimisation
                <img
                  src={project.image}
                  alt={project.imageAlt ?? ""}
                  loading="lazy"
                />
              ) : (
                <Preview kind={project.preview} />
              );
              return project.live ? (
                <a
                  className="case-visual is-live"
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open the ${project.name} live demo`}
                >
                  {visual}
                  <span className="case-live-tag" aria-hidden="true">
                    <i /> Live demo
                  </span>
                  <span className="case-live-open" aria-hidden="true">
                    Open the dashboard ↗
                  </span>
                </a>
              ) : (
                <div className="case-visual">{visual}</div>
              );
            })()}
            <div className="case-copy">
              <span className="case-context">
                {String(index + 1).padStart(2, "0")} / {project.context}
              </span>
              <h3>{project.name}</h3>
              <p className="case-summary">{project.summary}</p>
              <ul>
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className="case-stack" role="list" aria-label="Stack">
                {project.stack.map((tool) => (
                  <span role="listitem" key={tool}>
                    {tool}
                  </span>
                ))}
              </div>
              <div className="case-links">
                {project.live && (
                  <a
                    className="case-live-button"
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Try the live demo ↗
                  </a>
                )}
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {link.label} ↗
                  </a>
                ))}
              </div>
              {project.live && project.liveNote && (
                <p className="case-live-note">{project.liveNote}</p>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="gallery-heading">
        <h3>Projects under NDA</h3>
        <p>
          The code and screens are confidential, so here is what I did and how.
        </p>
      </div>
      <div className="nda-grid">
        {ndaWork.map((item) => (
          <article className="nda-card" key={item.name}>
            <div className="nda-card-head">
              <span className="case-context">{item.context}</span>
              {item.impact && <b>{item.impact}</b>}
            </div>
            <h3>{item.name}</h3>
            <p>{item.summary}</p>
            <h4>What I did</h4>
            <ul>
              {item.did.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <div className="case-stack" role="list" aria-label="Tools">
              {item.stack.map((tool) => (
                <span role="listitem" key={tool}>
                  {tool}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
