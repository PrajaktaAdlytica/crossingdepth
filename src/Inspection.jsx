import React, { useState } from "react";
import { cases, download, SIM } from "./data";
import { Label, Sim, Plan, TextLink, Receipt } from "./ui";
import Demo from "./Demo";
export function Inspection({ p }) {
  const [rev, setRev] = useState("C"),
    [ref, setRef] = useState("CD-024"),
    [filter, setFilter] = useState("All");
  const cap = "/assets/capture-" + p.slug + ".webp";
  const filtered = cases.filter(
    (s) => filter === "All" || s.classification === filter,
  );
  return (
    <section className="inspection pad" id="prototype">
      <div className="inspect-title" data-scroll-copy="right">
        <div>
          <Label>Product preview</Label>
          <h2>{p.question}</h2>
        </div>
        <Sim />
      </div>
      <div className="inspect-surface">
        {p.slug === "depth-evidence" ? (
          <Demo embedded />
        ) : p.slug === "crossing-inventory" ? (
          <div className="inspect-split">
            <div>
              <Label>Drawing D-04 / Revision history</Label>
              <div className="toggle-set">
                {["B", "C"].map((x) => (
                  <button
                    key={x}
                    aria-pressed={rev === x}
                    onClick={() => setRev(x)}
                  >
                    Rev {x}
                  </button>
                ))}
              </div>
              <h3>CD-017</h3>
              <dl className="facts">
                <div>
                  <dt>Drawing</dt>
                  <dd>D-04 · Rev {rev}</dd>
                </div>
                <div>
                  <dt>Candidate exposure</dt>
                  <dd>
                    {rev === "C"
                      ? "TH-09 · Review needed"
                      : "No exposure linked"}
                  </dd>
                </div>
                <div>
                  <dt>Data owner</dt>
                  <dd>Subsurface data manager</dd>
                </div>
              </dl>
            </div>
            <div>
              <Plan />
              <small>
                {rev === "C"
                  ? "Rev C cites the adjacent exposure. Inspect the association before verification."
                  : "Rev B identifies the crossing. The adjacent exposure is shown for context."}
              </small>
            </div>
          </div>
        ) : p.slug === "datum-review" ? (
          <div className="inspect-split">
            <img src="/assets/datum.webp" alt={p.alt} />
            <div>
              <Label>Reference worksheet</Label>
              <label>
                Crossing
                <select value={ref} onChange={(e) => setRef(e.target.value)}>
                  <option>CD-024</option>
                  <option>CD-031</option>
                </select>
              </label>
              <h3>{ref === "CD-024" ? "Conversion held" : "0.42 m"}</h3>
              <dl className="facts">
                <div>
                  <dt>Source</dt>
                  <dd>{ref === "CD-024" ? "FN-24 Rev 1" : "TH-31 Rev 1"}</dd>
                </div>
                <div>
                  <dt>Reference</dt>
                  <dd>
                    {ref === "CD-024"
                      ? "Missing vertical reference"
                      : "NR-local / m / TB-1"}
                  </dd>
                </div>
                <div>
                  <dt>Basis</dt>
                  <dd>
                    {ref === "CD-024"
                      ? "Clarification required"
                      : "101.22 m − 100.80 m"}
                  </dd>
                </div>
              </dl>
              <small>Engineer approval pending.</small>
            </div>
          </div>
        ) : (
          <>
            <div className="inspect-title">
              <Label>Sample register / North Reach</Label>
              <label>
                Evidence class{" "}
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                >
                  {["All", "Surveyed", "Inferred", "Unresolved"].map((k) => (
                    <option key={k}>{k}</option>
                  ))}
                </select>
              </label>
            </div>
            <div className="reg-table">
              {filtered.length ? (
                filtered.map((c) => (
                  <div key={c.id}>
                    <b>{c.id}</b>
                    <span>{c.classification}</span>
                    <span>{c.gap}</span>
                    <TextLink to={"/demo?case=" + c.id}>Inspect</TextLink>
                  </div>
                ))
              ) : (
                <p>No inferred cases in this sample.</p>
              )}
            </div>
            <button
              className="btn"
              onClick={() =>
                download(
                  "north-reach-sample-register.json",
                  JSON.stringify(
                    {
                      label: SIM,
                      approval: "Engineer pending",
                      filter,
                      records: filtered.map((c) => ({
                        id: c.id,
                        class: c.classification,
                        source: c.source,
                        reason: c.gap,
                        owner: c.owner,
                      })),
                    },
                    null,
                    2,
                  ),
                  "application/json",
                )
              }
            >
              Export sample register ↓
            </button>
          </>
        )}
      </div>
      <div className="section-end">
        <span>{p.output}</span>
        <a className="under" href={cap} target="_blank" rel="noreferrer">
          View prototype capture ↗
        </a>
      </div>
    </section>
  );
}
