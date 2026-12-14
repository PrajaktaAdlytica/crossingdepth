import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { Mark, Sim } from "./ui";
import "./opening.css";

export default function Opening({ finish }) {
  const root = useRef(null);
  const mobile = useRef(matchMedia("(max-aspect-ratio: 4/5)").matches);
  const video = mobile.current ? "/assets/inside-mobile" : "/assets/inside";

  useLayoutEffect(() => {
    const stage = root.current;
    const hero = stage.parentElement;
    const numeral = hero.querySelector(".numeral");
    const film = stage.querySelector("video");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const close = { progress: 0 };
    let geometry;
    let timeline;

    function iris() {
      const { startX, startY, endX, endY, radius, dot } = geometry;
      const t = close.progress;
      const x = startX + (endX - startX) * t;
      const y = startY + (endY - startY) * t;
      const r = dot + (radius - dot) * (1 - t) ** 1.48;
      stage.style.clipPath = 'circle(' + r + 'px at ' + x + 'px ' + y + 'px)';
    }

    function measure() {
      const box = stage.getBoundingClientRect();
      const number = numeral.getBoundingClientRect();
      const em = parseFloat(getComputedStyle(numeral).fontSize);
      const startX = box.width * (mobile.current ? 0.53 : 0.665);
      const startY = box.height * (mobile.current ? 0.545 : 0.515);
      // Bodoni Moda lining figures, including the hero's negative tracking.
      geometry = {
        startX, startY,
        endX: number.left - box.left + em * 0.645,
        endY: number.top - box.top + em * 0.775,
        radius: Math.hypot(startX, Math.max(startY, box.height - startY)) + 2,
        dot: em * 0.06,
      };
      iris();
    }

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    observer.observe(numeral);
    const context = gsap.context(() => {
      const reveal = { duration: 0.58, ease: "power2.out" };
      timeline = gsap.timeline({ onComplete: finish });
      timeline
        .fromTo(".opening-brand path", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.75 }, 0)
        .from(".opening-brand span", { clipPath: "inset(0 100% 0 0)", duration: 0.74, ease: "power2.inOut" }, 0.36)
        .to(".opening-brand", { y: -18, opacity: 0, duration: 0.45 }, 1.47)
        .to(".opening-shade", { opacity: 0, duration: 1.05 }, 1.42)
        .from(".opening-source", { opacity: 0, x: -18, ...reveal }, 1.8)
        .from(".opening-title span", { yPercent: 110, stagger: 0.22, duration: 0.75, ease: "power3.out" }, 2)
        .from(".opening-sight", { opacity: 0, scale: 1.28, ...reveal }, 3.1)
        .from(".opening-ring", { rotation: -36, duration: 1.2, ease: "power2.out" }, 3.1)
        .from(".opening-sight b", { y: 9, opacity: 0, ...reveal }, 3.82)
        .to(".opening-caption", { opacity: 0, duration: 0.52 }, 4.35)
        .to(".opening-bottom", { autoAlpha: 0, duration: 0.3 }, 4.96)
        .to(close, { progress: 1, duration: 3.05, ease: "power1.inOut", onUpdate: iris }, 5.18)
        .to(".opening-sight", { opacity: 0, duration: 0.52 }, 5.34)
        .to(film, { opacity: 0, duration: 0.82 }, 6.85)
        .from(hero.querySelector(".measurement"), { autoAlpha: 0, duration: 0.74 }, 7.51)
        .from(hero.querySelectorAll(".eyeline, .ruler, .readouts, .hero-foot"),
          { autoAlpha: 0, y: 7, stagger: 0.1, ...reveal }, 7.92)
        .to(stage, { opacity: 0, duration: 0.12 }, 8.25);
    }, stage);

    function advance() {
      // Keep the film moving on its own, but let a scroll take the viewer straight to the claim.
      const fraction = Math.min(1, Math.max(0, scrollY / (innerHeight * 0.28)));
      if (fraction > timeline.progress()) timeline.progress(fraction);
    }
    function visibility() {
      timeline.paused(document.hidden);
      if (document.hidden) film.pause();
      else film.play().catch(() => {}); // Keep the poster and titles if autoplay is unavailable.
    }
    window.addEventListener("scroll", advance, { passive: true });
    document.addEventListener("visibilitychange", visibility);
    reduced.addEventListener("change", finish);
    return () => {
      window.removeEventListener("scroll", advance);
      document.removeEventListener("visibilitychange", visibility);
      reduced.removeEventListener("change", finish);
      observer.disconnect();
      context.revert();
    };
  }, [finish]);

  return (
    <div className="opening" ref={root}>
      <video autoPlay muted playsInline poster={video + ".jpg"} src={video + ".mp4"} aria-hidden="true" />
      <div className="opening-shade" />
      <div className="opening-brand" aria-hidden="true">
        <Mark /><span>CrossingDepth</span>
      </div>
      <div className="opening-caption">
        <div className="opening-source">North Reach &nbsp; / &nbsp; Field record P09-1</div>
        <div className="opening-title">
          <div><span>Which line</span></div>
          <div><span>did we expose?</span></div>
        </div>
      </div>
      <div className="opening-sight">
        <div className="opening-ring" />
        <b>TH-09 &nbsp; / &nbsp; Line B</b>
      </div>
      <div className="opening-bottom">
        <Sim />
        <button type="button" onClick={finish}>Skip intro ↘</button>
      </div>
    </div>
  );
}
