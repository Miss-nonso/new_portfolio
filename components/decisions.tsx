// Problems solved, in plain terms: what was wrong, what I did, what changed.
// Facts come from the CV and Quorum's ADR 0006.
type Problem = {
  project: string;
  result: string;
  resultLabel: string;
  problem: string;
  did: string;
};

const problems: Problem[] = [
  {
    project: "Dashboards · Powerlabs",
    result: "98.61%",
    resultLabel: "faster data loads",
    problem: "Dashboards were slow to load their data.",
    did: "Benchmarked AWS S3, InfluxDB and TigerCloud DB, then moved the data layer to TigerCloud DB.",
  },
  {
    project: "Yourekaa",
    result: "92",
    resultLabel: "Lighthouse score, 25% faster first load",
    problem: "The landing page and competition sign-up needed to load faster.",
    did: "Optimised assets, deferred non-critical scripts, and fixed the LCP and INP bottlenecks.",
  },
  {
    project: "Quorum",
    result: "190×",
    resultLabel: "faster job pickup than the obvious fix",
    problem:
      "Low-priority jobs could wait forever behind urgent ones. The obvious fix made every job pickup take 36 ms with 50,000 jobs queued.",
    did: "Benchmarked both designs and moved priority aging into a background pass. Pickup stays at 0.19 ms, and a test proves no job starves.",
  },
];

export function Decisions() {
  return (
    <section className="playroom decisions" id="decisions">
      <div className="playroom-heading">
        <span>04 / PROBLEMS SOLVED</span>
        <h2>
          Problems I&rsquo;ve
          <br />
          <em>solved.</em>
        </h2>
        <p>What was wrong, what I did, and the measured result.</p>
      </div>
      <div className="game-grid">
        {problems.map((item) => (
          <article className="game decision" key={item.project}>
            <span className="decision-project">{item.project}</span>
            <p className="decision-result">
              <b>{item.result}</b>
              <span>{item.resultLabel}</span>
            </p>
            <dl>
              <div>
                <dt>Problem</dt>
                <dd>{item.problem}</dd>
              </div>
              <div>
                <dt>What I did</dt>
                <dd>{item.did}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}
