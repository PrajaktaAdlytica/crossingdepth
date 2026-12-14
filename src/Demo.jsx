import React, { useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, useReducedMotion, useInView } from "framer-motion";
import { cases, SIM, download, track } from "./data";
import { Plan, Sim, Label, TextLink } from "./ui";
const storeKey = "crossingdepth.reviews.v1";
function restore() {
  try {
    return JSON.parse(sessionStorage.getItem(storeKey) || "{}") || {};
  } catch {
    return {};
  }
}
function TracedMap({ item, source }) {
  const host = useRef(null);
  const visible = useInView(host, { once: true, amount: "some" });
  const reduced = useReducedMotion();
  const [run, setRun] = useState(0);
  return (
    <div ref={host}>
      <div className="map-title">
        <h3>
          {item.id} / {item.target}
        </h3>
        {!reduced && (
          <button
            type="button"
            className="replay-trace"
            aria-label="Replay map trace"
            onClick={() => setRun((n) => n + 1)}
          >
            <span aria-hidden="true">↻</span> Replay trace
          </button>
        )}
      </div>
      <div
        key={item.id + source + run}
        className={visible ? "map-tracing" : ""}
      >
        <Plan id={item.id} trace source={source} />
      </div>
    </div>
  );
}
export default function Demo({ embedded = false }) {
  const reduced = useReducedMotion();
  const [params, setParams] = useSearchParams();
  const [local, setLocal] = useState(cases[0].id);
  const [reviews, setReviews] = useState(restore);
  const [source, setSource] = useState("Field record");
  const [reason, setReason] = useState("");
  const [msg, setMsg] = useState("");
  const [reset, setReset] = useState(false);
  const item =
    cases.find((c) => c.id === (embedded ? local : params.get("case"))) ||
    cases[0];
  const review = reviews[item.id];
  const reviewed = !!review?.at;
  function select(id) {
    if (embedded) setLocal(id);
    else setParams({ case: id }, { replace: true, preventScrollReset: true });
    setSource("Field record");
    setReason("");
    setMsg("");
    setReset(false);
  }
  function save(all) {
    setReviews(all);
    try {
      sessionStorage.setItem(storeKey, JSON.stringify(all));
    } catch {
      /* Session-only memory fallback. */
    }
  }
  function decide() {
    if (reviewed) return;
    const at = new Date().toISOString();
    save({
      ...reviews,
      [item.id]: { at, reason: reason.trim() || item.gap, exported: null },
    });
    setMsg("Decision saved to this demo session.");
    track("demo_decision", item.id === "CD-031" ? "direct" : "exception");
  }
  function output() {
    if (!reviewed) return;
    const ts = review.exported || new Date().toISOString();
    const payload = {
      label: SIM,
      workspace: "North Reach (fictional)",
      crossing: item.id,
      drawing: item.drawing,
      sources: item.sources,
      sourceDate: item.date,
      reference: item.reference,
      evidenceClass: item.classification,
      decision: item.decision,
      reason: review.reason,
      reviewer: item.owner,
      reviewedAt: review.at,
      engineerApproval: "Pending",
      exportStatus: item.exportStatus,
      exportedAt: ts,
      history: [
        { event: "Candidate field record linked", source: item.source },
        { event: item.decision, at: review.at },
        { event: "Review exported", at: ts },
      ],
    };
    download(
      "CrossingDepth-" + item.id + "-review.json",
      JSON.stringify(payload, null, 2),
      "application/json",
    );
    save({ ...reviews, [item.id]: { ...review, exported: ts } });
    setMsg("Labeled review record downloaded.");
    track("demo_export");
  }
  return (
    <section
      className={"demo-section pad " + (embedded ? "" : "standalone")}
      id="workbench"
    >
      <Label>Depth Evidence / Demo workbench</Label>
      {embedded ? (
        <h2 data-scroll-copy="">Take the reviewer’s seat.</h2>
      ) : (
        <h1 data-scroll-copy="">Take the reviewer’s seat.</h1>
      )}
      <div className="workbench">
        <div className="workbar" data-scroll-copy="right">
          <b>
            North Reach <span>/</span> Review workspace
          </b>
          <Sim />
        </div>
        <div className="workspace">
          <aside className="queue">
            <Label>Crossings</Label>
            {cases.map((c) => (
              <button
                className={c.id === item.id ? "picked" : ""}
                key={c.id}
                onClick={() => select(c.id)}
                aria-pressed={c.id === item.id}
              >
                <b>{c.id}</b>
                <small>{c.short}</small>
              </button>
            ))}
            <p>{cases.filter((c) => reviews[c.id]?.at).length} of 3 reviewed</p>
          </aside>
          <section className="map-panel">
            <TracedMap item={item} source={source} />
            <Label>Decision history</Label>
            <ol className="history">
              <li>Candidate source linked · {item.source}</li>
              {reviewed && (
                <li>
                  {item.owner} · {item.decision}
                  <small>
                    {new Date(review.at).toLocaleString()} · {review.reason}
                  </small>
                </li>
              )}
              {review?.exported && <li>Reviewed snapshot exported</li>}
            </ol>
          </section>
          <section className="source" aria-label="Source panel">
            <div className="source-heading">
              <Label>Source panel</Label>
              <Sim />
            </div>
            <div className="switch">
              <button
                aria-pressed={source === "Field record"}
                onClick={() => {
                  setSource("Field record");
                  track("source_open", "field");
                }}
              >
                Field record
              </button>
              <button
                aria-pressed={source === "Drawing"}
                onClick={() => {
                  setSource("Drawing");
                  track("source_open", "drawing");
                }}
              >
                Drawing
              </button>
            </div>
            <motion.div
              key={item.id + source}
              initial={reduced ? false : { opacity: 0.88 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.16 }}
            >
              <h3>{source === "Drawing" ? item.drawing : item.source}</h3>
              {source === "Field record" ? (
                <>
                  <small>{item.date}</small>
                  {item.id === "CD-017" && (
                    <img
                      className="source-photo"
                      src="/assets/exposure.webp"
                      loading="lazy"
                      alt="Simulated exposure photograph from TH-09"
                    />
                  )}
                  <p>{item.note}</p>
                  <small>Reference · {item.reference}</small>
                </>
              ) : (
                <>
                  <p>{item.suggest}</p>
                  <p>Design target · {item.target}</p>
                </>
              )}
            </motion.div>
            <p className="owner">Assigned to {item.owner}</p>
            <div className="decision">
              {!reviewed ? (
                <>
                  {item.id !== "CD-031" && (
                    <label>
                      Decision reason
                      <select
                        value={reason || item.gap}
                        onChange={(e) => setReason(e.target.value)}
                      >
                        <option>{item.gap}</option>
                        <option>Additional source evidence needed</option>
                      </select>
                    </label>
                  )}
                  <button className="btn" onClick={decide}>
                    {item.action}
                  </button>
                </>
              ) : (
                <>
                  <strong>{item.decision}</strong>
                  <button className="btn" onClick={output}>
                    Export demo record ↓
                  </button>
                </>
              )}
            </div>
          </section>
        </div>
        <div className="workfoot">
          <span role="status">
            {msg || "Local demo session · Engineer approval pending"}
          </span>
          {reset ? (
            <span>
              Reset all three cases?{" "}
              <button
                onClick={() => {
                  save({});
                  setReset(false);
                  setMsg("Demo reset.");
                }}
              >
                Reset now
              </button>{" "}
              <button onClick={() => setReset(false)}>Cancel</button>
            </span>
          ) : (
            <button onClick={() => setReset(true)}>Reset demo</button>
          )}
        </div>
      </div>
      {embedded && (
        <div className="section-end">
          <span>Source → decision → export</span>
          <TextLink to="/demo">Open the full workbench</TextLink>
        </div>
      )}
    </section>
  );
}
