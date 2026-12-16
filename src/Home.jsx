import Team from "./Team";
import { Workflow } from "./EvidencePlate";
export { Workflow };
import Opening from "./Opening";
import React, { useCallback, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { products, roles } from "./data";
import {
  Arrow,
  CTA,
  TextLink,
  Label,
  Sim,
  Plan,
  Receipt,
  FAQ,
  Finale,
} from "./ui";
import Demo from "./Demo";
import Intake from "./Intake";
gsap.registerPlugin(ScrollTrigger);
const wide =
  "(min-width: 960px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)";
export function Hero() {
  const [opening, setOpening] = useState(
    () => !window.location.hash && !matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const finishOpening = useCallback(() => setOpening(false), []);
  const root = useRef(null),
    scroll = useRef(0);
  const [manual, setManual] = useState(null),
    [found, setFound] = useState(false);
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(wide, () => {
      let st = ScrollTrigger.create({
        trigger: root.current,
        start: "top top+=68",
        end: () => "+=" + Math.round(innerHeight * 0.95),
        pin: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          if (Math.abs(scroll.current - self.progress) > 0.002) setManual(null);
          scroll.current = self.progress;
          root.current?.style.setProperty(
            "--scroll-wipe",
            Math.min(1, Math.max(0, (self.progress - 0.4) / 0.5)),
          );
          setFound(self.progress > 0.65);
        },
      });
      return () => st.kill();
    });
    return () => mm.revert();
  }, []);
  const resolved = manual ?? found;
  return (
    <section
      ref={root}
      className="hero pad"
      style={manual === null ? {} : { "--manual-wipe": manual ? 1 : 0 }}
    >
      <h1 className="sr-only">
        Verify clearance at the crossing your crew will build.
      </h1>
      {opening && <Opening finish={finishOpening} />}
      <div className="eyeline">
        <span>
          North Reach <i>/</i> Crossing CD-017
        </span>
        <Sim />
      </div>
      <div className="ruler" />
      <div className="measurement">
        <div className="measurement-base">
          <div className="numeral">
            0.48<span>m</span>
          </div>
          <p>Clearance claimed on the drawing</p>
        </div>
        <div className="measurement-result" aria-hidden={!resolved}>
          <div className="void-mark" />
          <h2>Measured separation unavailable</h2>
          <p>TH-09 identifies Line B. This crossing is on Line A.</p>
        </div>
      </div>
      <div className="readouts">
        {[
          ["Drawing claim", "0.48 m"],
          ["Cited exposure", "TH-09 / Line B"],
          ["CD-017 / Line A", resolved ? "Unresolved" : "Awaiting review"],
        ].map(([k, v]) => (
          <div key={k}>
            <Label>{k}</Label>
            <strong>{v}</strong>
          </div>
        ))}
      </div>
      <div className="hero-foot">
        <p>Verify clearance at the crossing your crew will build.</p>
        <button
          className="textlink"
          aria-pressed={resolved}
          onClick={() => setManual(!resolved)}
        >
          {resolved ? "Revisit drawing claim" : "Inspect the citation"}
          <Arrow down={!resolved} />
        </button>
        <Link className="hero-mobile-demo" to="/demo">
          Explore the demo →
        </Link>
      </div>
    </section>
  );
}
export function Problem() {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  const manual = useRef(false);
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      let s = ScrollTrigger.create({
        trigger: ref.current,
        start: "top 75%",
        end: "center 40%",
        onUpdate: (x) => {
          if (!manual.current) setValue(Math.round(x.progress * 100));
        },
      });
      return () => s.kill();
    });
    return () => mm.revert();
  }, []);
  return (
    <section className="problem pad" ref={ref}>
      <div data-scroll-copy="">
        <Label>The drawing / The exposure</Label>
        <h2>
          One number. <br />
          Two different <br />
          utility lines.
        </h2>
        <p>
          D-04 cites a field exposure to support clearance at CD-017. Open the
          field note and the utility ID changes.
        </p>
        <dl className="facts">
          <div>
            <dt>Target</dt>
            <dd>CD-017 / Line A</dd>
          </div>
          <div>
            <dt>Cited hole</dt>
            <dd>TH-09 / Line B</dd>
          </div>
        </dl>
        <TextLink to="/resources/wrong-hole-reference">
          Read the annotated case
        </TextLink>
      </div>
      <figure data-scroll-copy="right">
        <div className="compare">
          <img src="/assets/exposure.webp" alt={products[1].alt} />
          <div
            className="map-reveal"
            style={{ clipPath: "inset(0 " + (100 - value) + "% 0 0)" }}
          >
            <Plan dark />
          </div>
          <span className="photo-tag">
            {value > 55 ? "D-04 / REV C" : "P09-1 / FIELD PHOTO"}
          </span>
        </div>
        <label className="compare-slider">
          Field photo
          <input
            type="range"
            min="0"
            max="100"
            value={value}
            aria-label="Compare field photograph and crossing plan"
            onChange={(e) => {
              manual.current = true;
              setValue(+e.target.value);
            }}
          />
          Design plan
        </label>
        <Sim />
      </figure>
    </section>
  );
}
export function ProductPlate({ p, detail = false, gallery = false }) {
  const i = products.indexOf(p);
  return (
    <article className={"plate p" + i} aria-label={p.name}>
      <div className="plate-copy" data-scroll-copy={gallery ? undefined : i % 2 ? "right" : "left"}>
        <Label>
          {
            [
              "Design and survey exports",
              "First paid module",
              "Vertical reference",
              "Reviewer handoff",
            ][i]
          }
        </Label>
        {detail ? (
          <h1>{p.name}</h1>
        ) : (
          <h2>{p.name}</h2>
        )}
        <p>{p.copy}</p>
        <CTA
          to={detail ? "/demo?case=" + p.caseId : "/products/" + p.slug}
          light={i === 1 || i === 3}
        >
          {detail ? "Inspect a sample case" : p.cta}
        </CTA>
      </div>
      {p.asset ? (
        <div className="plate-art" data-scroll-copy={gallery ? undefined : i % 2 ? "left" : "right"}>
          <img
            src={"/assets/" + p.asset + ".webp"}
            alt={p.alt}
            loading="lazy"
          />
          {i === 0 ? (
            <div className="scanner">
              <span>D-04 / REV C</span>
            </div>
          ) : i === 1 ? (
            <div className="leader">
              <span>P09-1 / TH-09</span>
            </div>
          ) : (
            <div className="datum-line">
              <span>Reference check</span>
            </div>
          )}
        </div>
      ) : (
        <div className="register-slot" data-scroll-copy={gallery ? undefined : "left"}>
          <Receipt />
        </div>
      )}
      <div className="plate-caption">
        <span>
          {
            [
              "CD-017 / D-04 REV C",
              "TH-09 identifies Line B.",
              "CD-024 / Height conversion held",
              "Owner / Source / Decision history",
            ][i]
          }
        </span>
        <Sim />
      </div>
    </article>
  );
}
export function Suite() {
  let root = useRef(null),
    track = useRef(null),
    viewport = useRef(null),
    pin = useRef(null);
  let [active, setActive] = useState(0);
  useLayoutEffect(() => {
    let mm = gsap.matchMedia();
    mm.add(wide, () => {
      const width = () => track.current?.clientWidth || innerWidth;
      let tw = gsap.to(track.current, {
        x: () => -width() * 3,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top+=68",
          end: () => "+=" + width() * 3,
          scrub: true,
          snap: {
            snapTo: 1 / (products.length - 1),
            directional: true,
            inertia: false,
            delay: 0.18,
            duration: { min: 0.2, max: 0.48 },
            ease: "power2.inOut",
          },
          pin: true,
          invalidateOnRefresh: true,
          onUpdate: (s) =>
            setActive(Math.max(0, Math.min(3, Math.round(s.progress * 3)))),
        },
      });
      const trigger = tw.scrollTrigger;
      const section = root.current;
      pin.current = trigger;
      function horizontalWheel(event) {
        if (event.ctrlKey || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
        const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerWidth : 1;
        const target = Math.max(trigger.start, Math.min(trigger.end, scrollY + event.deltaX * unit));
        if (scrollY < trigger.start - 1 || scrollY > trigger.end + 1 || Math.abs(target - scrollY) < 1) return;
        event.preventDefault();
        window.scrollTo({ top: target, behavior: "instant" });
      }
      section.addEventListener("wheel", horizontalWheel, { passive: false });
      return () => {
        section.removeEventListener("wheel", horizontalWheel);
        pin.current = null;
        tw.kill();
      };
    });
    mm.add("(max-width: 959px), (max-height: 619px), (prefers-reduced-motion: reduce)", () => {
      const rail = viewport.current;
      function sync() {
        if (rail.clientWidth) setActive(Math.round(rail.scrollLeft / rail.clientWidth));
      }
      sync();
      rail.addEventListener("scroll", sync, { passive: true });
      return () => {
        rail.removeEventListener("scroll", sync);
        rail.scrollLeft = 0;
      };
    });
    return () => mm.revert();
  }, []);
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const parent = pin.current?.animation;
      const ctx = gsap.context(() => {
        const parts = [
          [".scanner", { left: "25%" }, { left: "71%" }],
          [".datum-line", { top: "29%" }, { top: "60%" }],
          [".leader", { opacity: 0 }, { opacity: 1 }],
        ];
        for (const [sel, from, to] of parts) {
          const el = root.current.querySelector(sel);
          if (!el) continue;
          const plate = el.closest(".plate");
          if (parent && sel === ".scanner") {
            gsap.fromTo(el, from, {
              ...to,
              scrollTrigger: {
                trigger: root.current,
                start: "top 65%",
                end: "top top+=68",
                scrub: true,
              },
            });
          } else {
            gsap.fromTo(el, from, {
              ...to,
              ease: "none",
              scrollTrigger: parent
                ? {
                    containerAnimation: parent,
                    trigger: plate,
                    start: "left 95%",
                    end: "left 2%",
                    scrub: true,
                  }
                : {
                    trigger: plate,
                    start: "top 80%",
                    end: "center 45%",
                    scrub: true,
                  },
            });
          }
        }
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);
  function move(i) {
    if (pin.current) {
      window.scrollTo({
        top:
          pin.current.start + ((pin.current.end - pin.current.start) * i) / 3,
        behavior: "instant",
      });
    } else {
      const rail = viewport.current;
      rail.scrollTo({
        left: i * rail.clientWidth,
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    }
  }
  return (
    <section className="suite" ref={root} id="suite">
      <div className="suite-nav">
        <Label>Products</Label>
        {products.map((p, i) => (
          <button
            key={p.slug}
            onClick={() => move(i)}
            aria-current={i === active ? "step" : undefined}
          >
            {p.name}
          </button>
        ))}
        <a className="skip" href="#workbench">
          Skip product sequence
        </a>
      </div>
      <div className="suite-window" ref={viewport} role="region" aria-label="Product gallery">
        <div className="suite-track" ref={track}>
          {products.map((p, i) => (
            <div
              id={"plate-" + i}
              className="plate-cell"
              key={p.slug}
              onFocus={(e) => {
                if (pin.current && e.target.matches(":focus-visible")) move(i);
              }}
            >
              <ProductPlate p={p} gallery />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Roles() {
  return (
    <section className="roles pad">
      <Label>Use cases</Label>
      <h2 data-scroll-copy="">Who needs this crossing next?</h2>
      <div className="role-list" data-scroll-copy="right">
        {roles.map(([n, q, i]) => (
          <Link key={n} to={"/products/" + products[i].slug}>
            <strong>{n}</strong>
            <span>{q}</span>
            <b>
              {products[i].name}
              <Arrow />
            </b>
          </Link>
        ))}
      </div>
    </section>
  );
}
export function Pilot() {
  return (
    <section className="pilot pad" id="scorecard">
      <div data-scroll-copy="">
        <Label>Paid evaluation / Depth Evidence</Label>
        <h2 className="pilot-title">
          <span className="pilot-number">60</span> previously exposed crossings.
        </h2>
        <p>
          One authorized corridor. One named survey lead. Use the same closed
          cases and scoring rules for your current process and Depth Evidence.
        </p>
        <CTA to="/pilot#intake">Request a paid pilot</CTA>
      </div>
      <div className="scorecard" data-scroll-copy="right">
        <Label>Evaluation scope</Label>
        <div className="dots" role="img" aria-label="60 planned cases">
          {Array.from({ length: 60 }, (_, i) => (
            <i key={i} />
          ))}
        </div>
        <Label>Score against the survey lead’s record</Label>
        <div>
          Wrong-hole references <b>—</b>
        </div>
        <div>
          False verified status <b>—</b>
        </div>
        <small>Results await evaluation</small>
      </div>
    </section>
  );
}
export function Feedback() {
  return (
    <section className="feedback">
      <div className="pad" data-scroll-copy="right">
        <Label>Reviewer feedback / Illustrative note</Label>
        <blockquote>
          “TH-09 identifies Line B. Keep CD-017 open until we have an exposure
          tied to Line A.”
        </blockquote>
        <b>Survey reviewer · Fictional case CD-017</b>
        <Sim />
        <TextLink to="/results">Read the review method</TextLink>
      </div>
      <img
        data-scroll-copy="left"
        src="/assets/exposure.webp"
        alt="Illustrative detail of a documented field exposure"
        loading="lazy"
      />
    </section>
  );
}
export function Pricing() {
  return (
    <section className="pricing pad">
      <Label>Pricing</Label>
      <h2 data-scroll-copy="">Start with one corridor.</h2>
      <div className="price-grid">
        <div data-scroll-copy="left">
          <Label>Paid Depth Evidence evaluation</Label>
          <h3>Scoped pilot</h3>
          <p>
            Agree the evaluation fee, authorized records and reviewer before
            running the comparison.
          </p>
          <CTA to="/pilot#intake">Discuss pilot scope</CTA>
        </div>
        <div data-scroll-copy="right">
          <Label>Proposed annual subscription</Label>
          <h3>$72,000</h3>
          <b>US dollars per year · pricing hypothesis</b>
          <p>
            Confirm the billing unit, included products, implementation effort
            and renewal criteria.
          </p>
        </div>
      </div>
    </section>
  );
}
export function TrustFAQ() {
  return (
    <section className="trust-faq pad">
      <div className="trust-row">
        <div data-scroll-copy="">
          <Label>Record permissions</Label>
          <h2>
            Before a project
            <br />
            changes hands.
          </h2>
        </div>
        <dl className="facts" data-scroll-copy="right">
          {[
            ["Provide", "The data owner authorizes the pilot sample."],
            ["Review", "Survey and clash reviewers record source support."],
            ["Approve", "The designated engineer approves clearance."],
          ].map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <h3 data-scroll-copy="right">Before the pilot</h3>
      <FAQ />
      <TextLink to="/trust">Review data responsibilities</TextLink>
    </section>
  );
}
export function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <Workflow />
      <Suite />
      <Demo embedded />
      <Roles />
      <Team />
      <Pilot />
      <Feedback />
      <Pricing />
      <Intake />
      <TrustFAQ />
      <Finale />
    </>
  );
}
