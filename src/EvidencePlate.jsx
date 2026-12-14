import { useInView } from "framer-motion";
import React, { useRef, useState } from "react";
import { Label, Sim, TextLink } from "./ui";

const steps = [
  [
    "Gather the sources",
    "Drawing, photo and field note",
    "Field photograph",
    "P09-1",
    "The field note identifies the exposed utility as Line B.",
  ],
  [
    "Locate the crossing",
    "Candidate line and position",
    "Design drawing",
    "D-04 · Rev C",
    "CD-017 is on Line A. TH-09 is on the parallel line.",
  ],
  [
    "Check the reference",
    "Units, datum and tolerance",
    "Clearance basis",
    "D-04 · Rev C",
    "The drawing gives 0.48 m. A measurement at CD-017 is still missing.",
  ],
  [
    "Record the decision",
    "Owner, reason and history",
    "Reviewer record",
    "CD-017",
    "A. Vale keeps the crossing unresolved until a field record supports Line A.",
  ],
];

function CorridorDrawing() {
  return (
    <svg
      className="folio-plan"
      viewBox="0 0 440 330"
      role="img"
      aria-label="Crossing CD-017 on Line A and field exposure TH-09 on Line B"
    >
      <g className="parcel-lines" fill="none">
        <path d="M-10 32l96 19 17-62m10 0L92 56l78 18 24-85m18 0-26 90 67 14 33-106m16 0-36 109 73 16 35-126m20 0-39 131 97 18M-8 245l75 18-20 80m24 0 19-72 85 18-13 51m28 0 13-48 79 16-8 33m48 0 4-26 64 14" />
        <path d="M-20 79Q164 86 459 173M-20 87Q164 94 459 181M-20 216Q125 214 452 294M-20 226Q125 224 452 304" />
      </g>
      <path className="folio-alignment" d="M287 -10 184 345" fill="none" />
      <g className="folio-utilities" fill="none">
        <path d="M-10 111 450 183M-10 178 450 250" />
      </g>
      <g fill="none" stroke="#ffbd96" strokeWidth="1.6">
        <circle cx="239" cy="150" r="6" />
        <path d="m244 145 37-33h39" />
        <circle cx="219" cy="214" r="4" fill="#ffbd96" />
        <path d="m223 219 29 32h45" />
      </g>
      <g className="folio-ids">
        <text x="282" y="103">
          CD-017
        </text>
        <text x="254" y="270">
          TH-09
        </text>
      </g>
      <g className="folio-lines-label">
        <text x="36" y="109">
          LINE A
        </text>
        <text x="36" y="177">
          LINE B
        </text>
      </g>
    </svg>
  );
}
export function Workflow() {
  const host = useRef(null);
  const visible = useInView(host, { once: true, amount: "some" });
  const [active, setActive] = useState(0);
  const [, , title, source, note] = steps[active];
  return (
    <section id="evidence-review" className="workflow pad">
      <header className="folio-heading" data-scroll-copy="right">
        <div>
          <Label>Shared platform</Label>
          <h2>Follow the evidence back.</h2>
        </div>
        <p>
          Photos, notes and drawings meet at one candidate crossing. A reviewer
          decides what they support.
        </p>
      </header>
      <div className="folio-layout">
        <figure
          ref={host}
          data-scroll-copy="left"
          className={"evidence-folio" + (visible ? " folio-visible" : "")}
          aria-label="North Reach crossing evidence"
        >
          <div className="folio-title">
            <span>
              North Reach <i>/</i> CD-017
            </span>
            <Sim />
          </div>
          <div className={"folio-art folio-view-" + active} key={active}>
            <div className="folio-map">
              <CorridorDrawing />
            </div>
            <div className="mounted-source">
              <div className="source-mat">
                {active < 2 ? (
                  <img
                    src={
                      active === 0
                        ? "/assets/exposure.webp"
                        : "/assets/inventory.webp"
                    }
                    alt={
                      active === 0
                        ? "Simulated field photograph of the exposed utility"
                        : "Illustrative overlay of design drawing revisions"
                    }
                  />
                ) : (
                  <div className="folio-record">
                    <span>
                      {active === 2 ? "Drawing claim" : "Survey review"}
                    </span>
                    <strong>{active === 2 ? "0.48 m" : "Open"}</strong>
                    <small>
                      {active === 2
                        ? "Measured separation unavailable"
                        : "Reason · Wrong utility line"}
                    </small>
                  </div>
                )}
                <div className="mat-caption">
                  <span>{title}</span>
                  <b>{source}</b>
                </div>
              </div>
            </div>
          </div>
          <figcaption aria-live="polite">
            <span className="folio-key" />
            {note}
          </figcaption>
        </figure>
        <ol className="folio-index" data-scroll-copy="right" aria-label="Evidence review steps">
          {steps.map(([name, desc], i) => (
            <li key={name}>
              <button
                type="button"
                aria-pressed={i === active}
                onClick={() => setActive(i)}
              >
                <span className="folio-index-title">{name}</span>
                <span className="folio-index-desc">{desc}</span>
                <span className="folio-index-arrow" aria-hidden="true">
                  ↗
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div className="section-end">
        <span>Document + geospatial alignment</span>
        <TextLink to="/platform">Explore the platform</TextLink>
      </div>
    </section>
  );
}
