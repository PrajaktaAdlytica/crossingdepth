import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { products, track, download } from "./data";
import { Label } from "./ui";
export default function Intake({ kind = "pilot" }) {
  const started = useRef(false);
  const [status, setStatus] = useState("idle"),
    [draft, setDraft] = useState("");
  const isPilot = kind === "pilot",
    guided = kind === "demo";
  const enabled = import.meta.env.VITE_INQUIRIES_ENABLED === "true";
  async function submit(e) {
    e.preventDefault();
    if (status === "sending") return;
    const data = new FormData(e.currentTarget);
    const record = {
      kind,
      organization: data.get("organization"),
      email: data.get("email"),
      role: data.get("role"),
      recordTypes: data.getAll("records"),
      product: data.get("product"),
      context: data.get("context"),
      followUp: data.has("consent"),
    };
    if (!enabled) {
      setDraft(JSON.stringify(record, null, 2));
      setStatus("prepared");
      track("intake_prepared", kind);
      return;
    }
    setStatus("sending");
    try {
      let r = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
      if (!r.ok) throw Error();
      setStatus("sent");
      track("intake_delivered", kind);
    } catch {
      setStatus("error");
    }
  }
  return (
    <section className="intake pad" id="intake">
      <div data-scroll-copy="">
        <Label>
          {isPilot
            ? "Paid pilot / Scope request"
            : guided
              ? "Product walkthrough"
              : "Contact CrossingDepth"}
        </Label>
        <h2>
          {isPilot
            ? "Scope a paid evaluation."
            : guided
              ? "Walk through a crossing with us."
              : "What held up your last review?"}
        </h2>
        <p>
          {isPilot
            ? "Start with the records you can share. Agree on a reviewer, a baseline and 60 closed crossings together."
            : guided
              ? "Choose a product or the whole platform. We use fictional records to demonstrate the review."
              : "Describe the decision and which closed cases your team would use to evaluate it."}
        </p>
        {isPilot && (
          <ul className="scope-list">
            <li>Authorized sample</li>
            <li>Named reviewer</li>
            <li>Agreed scoring plan</li>
          </ul>
        )}
      </div>
      <form
        className="intake-form"
        onSubmit={submit}
        onChange={() => {
          if (status === "prepared" || status === "sent") {
            setStatus("idle");
            setDraft("");
          }
        }}
        onFocus={() => {
          if (!started.current) {
            track("form_open", kind);
            started.current = true;
          }
        }}
      >
        <h3>
          {isPilot
            ? "Tell us about your corridor."
            : guided
              ? "Request a guided demo."
              : "Send an inquiry."}
        </h3>
        <div className="form-pair">
          <label>
            Your role
            <input
              name="role"
              required
              maxLength="100"
              placeholder="Coordination lead"
            />
          </label>
          <label>
            Organization
            <input
              name="organization"
              autoComplete="organization"
              required
              maxLength="140"
              placeholder="Company name"
            />
          </label>
        </div>
        <label>
          Work email
          <input
            type="email"
            autoComplete="email"
            name="email"
            required
            maxLength="200"
            placeholder="name@company.com"
          />
        </label>
        {isPilot ? (
          <fieldset>
            <legend>Available records</legend>
            <div className="checks">
              {[
                "Design exports",
                "Survey exports",
                "Field notes",
                "Test-hole photos",
                "Drawings",
              ].map((s) => (
                <label key={s}>
                  <input type="checkbox" name="records" value={s} />
                  {s}
                </label>
              ))}
            </div>
          </fieldset>
        ) : guided ? (
          <label>
            Product
            <select name="product" aria-label="Product">
              <option>Full platform</option>
              {products.map((p) => (
                <option key={p.slug}>{p.name}</option>
              ))}
            </select>
          </label>
        ) : null}
        <label>
          {isPilot
            ? "Scope, owners and current workflow (optional)"
            : "What would you like to discuss? (optional)"}
          <textarea name="context" rows="2" maxLength="1200" />
        </label>
        <label className="check">
          <input type="checkbox" name="consent" required />
          You may contact me about this request.
        </label>
        <p className="fine">
          Describe the records here. Share project files after authorization.{" "}
          <Link to="/privacy">Privacy</Link>
        </p>
        <button className="btn" disabled={status === "sending"}>
          {status === "sending"
            ? "Sending…"
            : enabled
              ? isPilot
                ? "Request a paid pilot"
                : guided
                  ? "Request a guided demo"
                  : "Send inquiry"
              : "Prepare " +
                (isPilot
                  ? "pilot request"
                  : guided
                    ? "demo request"
                    : "inquiry")}{" "}
          →
        </button>
        {!enabled && (
          <small className="local-note">
            Preview mode · Prepare a downloadable request locally.
          </small>
        )}
        <div aria-live="polite">
          {status === "prepared" && (
            <p>
              Your request is ready.{" "}
              <button
                type="button"
                className="under"
                onClick={() =>
                  download(
                    "CrossingDepth-" + kind + "-request.json",
                    draft,
                    "application/json",
                  )
                }
              >
                Download the draft
              </button>
              . No inquiry has been sent.
            </p>
          )}
          {status === "sent" && (
            <p>Request received. We’ll follow up at your work email.</p>
          )}
          {status === "error" && (
            <p>
              Delivery failed. Your entries are still here. Please try again.
            </p>
          )}
        </div>
      </form>
    </section>
  );
}
