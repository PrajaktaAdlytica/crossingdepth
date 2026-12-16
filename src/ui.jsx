import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { SIM, products, faqs } from "./data";
export function Arrow({ down = false }) {
  return (
    <svg
      className={"arrow" + (down ? " down" : "")}
      viewBox="0 0 24 16"
      fill="none"
      aria-hidden="true"
    >
      <path d="M1 8h19M14 2l7 6-7 6" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
export function Mark() {
  return (
    <svg
      width="34"
      height="33"
      viewBox="0 0 38 36"
      fill="none"
      aria-hidden="true"
    >
      <path
        pathLength="1"
        d="M1 19h27l9-8M13 1v12m0 12v10"
        stroke="currentColor"
        strokeWidth="3.2"
      />
    </svg>
  );
}
export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="CrossingDepth home">
      <Mark />
      CrossingDepth
    </Link>
  );
}
export function CTA({ to, children, light = false }) {
  return (
    <Link className={"btn" + (light ? " light" : "")} to={to}>
      {children}
      <Arrow />
    </Link>
  );
}
export function TextLink({ to, children }) {
  return (
    <Link className="textlink" to={to}>
      {children}
      <Arrow />
    </Link>
  );
}
export function Label({ children }) {
  return <p className="label">{children}</p>;
}
export function Sim() {
  return <span className="sim">{SIM}</span>;
}
export function Header() {
  const [menu, setMenu] = useState(null);
  const ref = useRef(null),
    last = useRef(null);
  const loc = useLocation();
  useEffect(() => setMenu(null), [loc.key]);
  useEffect(() => {
    if (!menu) return;
    const close = (e) => {
      if (e.type === "keydown" && e.key === "Escape") {
        setMenu(null);
        last.current?.focus();
      }
      if (e.type === "pointerdown" && !ref.current?.contains(e.target))
        setMenu(null);
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", close);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", close);
    };
  }, [menu]);
  const toggle = (k, e) => {
    last.current = e.currentTarget;
    setMenu(menu === k ? null : k);
  };
  return (
    <header
      className="nav"
      ref={ref}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setMenu(null);
      }}
    >
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Brand />
      <nav className="desktop" aria-label="Primary">
        <button
          onClick={(e) => toggle("products", e)}
          aria-expanded={menu === "products"}
        >
          Products <span aria-hidden="true">⌄</span>
        </button>
        <Link to="/platform">Platform</Link>
        <Link to="/pilot">Pilot</Link>
        <Link to="/pricing">Pricing</Link>
      </nav>
      <div className="nav-actions">
        <Link to="/demo" className="demo-nav">
          Explore the demo
        </Link>
        <Link className="btn pilot-nav" to="/pilot#intake">
          <span>Request a paid pilot</span>
          <strong>Paid pilot</strong>
          <Arrow />
        </Link>
      </div>
      <button
        className="menu-button"
        aria-expanded={menu === "mobile"}
        onClick={(e) => toggle("mobile", e)}
      >
        {menu === "mobile" ? "Close" : "Menu"} <span aria-hidden="true">≡</span>
      </button>
      <AnimatePresence>
        {menu && (
          <motion.div
            className={"nav-panel " + menu}
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.17 }}
          >
            <div>
              <Label>Product suite</Label>
              {products.map((p) => (
                <Link key={p.slug} to={"/products/" + p.slug}>
                  {p.name}
                  <Arrow />
                </Link>
              ))}
              <Link to="/products">
                All products
                <Arrow />
              </Link>
            </div>
            <div>
              <Label>Explore</Label>
              {[
                ["Platform", "/platform"],
                ["Pilot", "/pilot"],
                ["Pricing", "/pricing"],
                ["Solutions", "/solutions"],
                ["Resources", "/resources"],
                ["About", "/about"],
        ["Team", "/team"],
                ["Sign in", "/sign-in"],
                ["Demo workbench", "/demo"],
              ].map(([n, u]) => (
                <Link key={u} to={u}>
                  {n}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
export function Finale() {
  return (
    <section className="finale pad">
      <Label>CrossingDepth / Paid pilot</Label>
      <h2 data-scroll-copy="">
        Which crossing last
        <br />
        held up a decision?
      </h2>
      <p>
        Bring the case, its record owner and the comparison your team would
        trust.
      </p>
      <div className="actions">
        <CTA to="/pilot#intake" light>
          Request a paid pilot
        </CTA>
        <TextLink to="/request-demo">Request a guided demo</TextLink>
      </div>
      <div className="ruler" />
      <div className="final-meta">
        <span>Drawing claim · 0.48 m</span>
        <span>Field source · TH-09 / Line B</span>
        <span>CD-017 · Unresolved</span>
      </div>
    </section>
  );
}
export function Footer() {
  let groups = [
    ["Products", products.map((p) => [p.name, "/products/" + p.slug])],
    [
      "Explore",
      [
        ["Platform", "/platform"],
        ["Solutions", "/solutions"],
        ["Demo workbench", "/demo"],
        ["Paid pilot", "/pilot"],
        ["Pricing", "/pricing"],
      ],
    ],
    [
      "Resources",
      [
        ["Annotated crossing", "/resources/wrong-hole-reference"],
        ["Evaluation method", "/pilot#scorecard"],
        ["Results & feedback", "/results"],
        ["Trust and permissions", "/trust"],
      ],
    ],
    [
      "Company",
      [
        ["About", "/about"],
        ["Team", "/team"],
        ["Contact", "/contact"],
        ["Privacy", "/privacy"],
        ["Sign in", "/sign-in"],
      ],
    ],
  ];
  return (
    <footer className="pad">
      <Brand />
      <p className="footer-line" data-scroll-copy="right">
        Verify clearance at the crossing
        <br />
        your crew will build.
      </p>
      <div className="foot-grid">
        {groups.map(([n, links]) => (
          <div key={n}>
            <Label>{n}</Label>
            {links.map(([s, u]) => (
              <Link key={u} to={u}>
                {s}
              </Link>
            ))}
          </div>
        ))}
      </div>
      <div className="foot">
        <small>© 2026 CrossingDepth</small>
        <button
          onClick={() =>
            document.querySelector("header .brand").focus() ||
            window.scrollTo({ top: 0, behavior: "instant" })
          }
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
export function FAQ() {
  return (
    <div className="faqs">
      {faqs.map(([q, a], i) => (
        <details key={q} open={i === 0 || undefined}>
          <summary>
            {q}
            <span aria-hidden="true" />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
export function Plan({
  id = "CD-017",
  dark = false,
  trace = false,
  source = "Field record",
}) {
  const uid = React.useId().replace(/:/g, "");
  const pair = id === "CD-017";
  const field = pair && source === "Field record";
  const pathClass = trace ? "trace-stroke" : undefined;
  return (
    <svg
      className={"plan" + (dark ? " dark" : "")}
      viewBox="0 0 620 342"
      role="img"
      aria-label={
        pair
          ? "Plan showing target CD-017 on Line A and test hole TH-09 on parallel Line B"
          : `Fictional plan for ${id}`
      }
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <pattern id={uid} width="37" height="37" patternUnits="userSpaceOnUse">
          <path
            d="M37 0H0V37"
            fill="none"
            stroke="currentColor"
            opacity=".16"
          />
        </pattern>
      </defs>
      <rect width="620" height="342" fill={"url(#" + uid + ")"} />
      <g fill="none" stroke="currentColor" opacity=".18" strokeWidth="1.4">
        <path d="M-10 33l100 14 26-52m30 0-11 71 105 10 20-79m117 0-23 97 100 12 26-106m38 0-16 80 121 12M-20 279l151 12-6 53m67-2 14-42 90 9-7 40m45 1 10-32 115 10" />
      </g>
      <g fill="none" stroke="currentColor" strokeWidth="4">
        <path className={pathClass} pathLength="1" d="M0 104l620 43" />
        {(pair || !trace) && (
          <path className={pathClass} pathLength="1" d="M0 208l620 43" />
        )}
      </g>
      <path
        className={trace ? "trace-stroke trace-cross" : undefined}
        pathLength="1"
        d="M376 -20 259 364"
        stroke="#bd8e93"
        strokeWidth="8"
      />
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="332" cy="127" r="9" />
        <path
          className={trace ? "trace-stroke trace-leader" : undefined}
          pathLength="1"
          d="m339 120 34-36h39"
        />
      </g>
      <g fill="currentColor" fontFamily="monospace" fontSize="15">
        <text x="24" y="92">
          {pair ? "LINE A" : id === "CD-031" ? "LINE D" : "LINE C"}
        </text>
        <text x="385" y="77">
          {id}
        </text>
        {pair && (
          <>
            <text x="24" y="196">
              LINE B
            </text>
            <circle cx="301" cy="229" r="8" />
            <path
              className={trace ? "trace-stroke trace-leader" : undefined}
              pathLength="1"
              d="m306 235 28 33h26"
              fill="none"
              stroke="currentColor"
            />
            <text x="369" y="274">
              TH-09
            </text>
          </>
        )}
      </g>
      {trace && (
        <g
          transform={field ? "translate(301 229)" : "translate(332 127)"}
          fill="none"
          stroke="#784750"
          strokeWidth="1.6"
        >
          <circle className="trace-pulse" r="26" opacity="0" />
          <circle className="trace-focus" r="16" strokeDasharray="7 4" />
        </g>
      )}
    </svg>
  );
}
export function Receipt() {
  const host = useRef(null);
  const visible = useInView(host, { once: true, amount: "some" });
  const reduced = useReducedMotion();
  const [run, setRun] = useState(0);
  return (
    <div className="register-feed" ref={host}>
      <div key={run} className={"receipt" + (visible ? " printing" : "")}>
        <Label>North Reach / Export 001</Label>
        <h3>Review register</h3>
        {[
          ["CD-017", "Unresolved", "Wrong utility line"],
          ["CD-024", "Unresolved", "Vertical reference missing"],
          ["CD-031", "Surveyed", "Direct field support"],
        ].map(([a, b, c]) => (
          <div className="receipt-row" key={a}>
            <code>{a}</code>
            <div>
              <strong>{b}</strong>
              <small>{c}</small>
            </div>
          </div>
        ))}
        <p>
          Clearance approval <b>Engineer pending</b>
        </p>
        <Sim />
      </div>
      {!reduced && (
        <button
          className="replay-print"
          type="button"
          onClick={() => setRun((n) => n + 1)}
          aria-label="Replay register animation"
        >
          <span aria-hidden="true">↻</span> Replay print
        </button>
      )}
    </div>
  );
}
