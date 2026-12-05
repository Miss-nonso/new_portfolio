"use client";

// Professional work under NDA, styled as case files: a numbered folder tab,
// a "Classified" stamp and a redaction strip that lifts to invite a call.
// On phones only the first two files show; "View more" reveals the rest.

import { useState } from "react";

export type NdaWork = {
  name: string;
  context: string;
  summary: string;
  impact?: string;
  did: string[];
  stack: string[];
};

const VISIBLE_ON_MOBILE = 2;

export function NdaFiles({ items }: { items: NdaWork[] }) {
  const [open, setOpen] = useState(false);
  const hidden = items.length - VISIBLE_ON_MOBILE;

  return (
    <>
      <div className={`nda-grid${open ? " is-open" : ""}`} id="nda-files">
        {items.map((item, index) => (
          <article className="nda-card" key={item.name}>
            <span className="nda-tab" aria-hidden="true">
              Case file {String(index + 1).padStart(2, "0")}
            </span>
            <span className="nda-stamp" aria-hidden="true">
              Classified
            </span>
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
            <a className="nda-redacted" href="#contact">
              <span className="nda-bars" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="nda-reveal">
                Details on request ↗
              </span>
            </a>
          </article>
        ))}
      </div>
      {hidden > 0 && (
        <button
          type="button"
          className="nda-more"
          aria-expanded={open}
          aria-controls="nda-files"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Show fewer files" : `Open ${hidden} more case files`}
          <span aria-hidden="true">{open ? "↑" : "↓"}</span>
        </button>
      )}
    </>
  );
}
