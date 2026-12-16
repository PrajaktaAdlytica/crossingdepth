import React, { useLayoutEffect } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./style.css";
import Team from "./Team";
import { Header, Footer } from "./ui";
import { Home } from "./Home";
import Demo from "./Demo";
import {
  Product,
  Portfolio,
  Platform,
  PilotPage,
  PricingPage,
  Article,
  Resources,
  Extra,
  Missing,
  articlePaths,
} from "./Pages";
import { track } from "./data";
import { mountViewTimelineFallback } from "./scrollReveals";
function PageMotion() {
  const l = useLocation();
  useLayoutEffect(() => {
    document.title =
      (l.pathname === "/"
        ? "Verified depth at buried-utility crossings"
        : l.pathname.split("/").filter(Boolean).pop().replaceAll("-", " ")
      ).replace(/^./, (x) => x.toUpperCase()) + " | CrossingDepth";
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      mountViewTimelineFallback();
      const dots = document.querySelectorAll(".dots i");
      if (dots.length)
        gsap.fromTo(
          dots,
          { "--dot": 0 },
          {
            "--dot": 1,
            stagger: 0.01,
            scrollTrigger: {
              trigger: ".dots",
              start: "top 91%",
              end: "bottom 67%",
              scrub: true,
            },
          },
        );
    });
    const frame = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      if (l.hash) {
        document
          .getElementById(decodeURIComponent(l.hash.slice(1)))
          ?.scrollIntoView({ block: "start" });
      } else window.scrollTo({ top: 0, behavior: "instant" });
    });
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    if (l.pathname === "/demo") track("demo_open");
    return () => {
      cancelAnimationFrame(frame);
      mm.revert();
    };
  }, [l.pathname, l.hash]);
  return null;
}
function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main id="main" tabIndex="-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Portfolio />} />
          <Route path="/products/:slug" element={<Product />} />
          <Route path="/platform" element={<Platform />} />
          <Route path="/team" element={<Team full />} />
          <Route path="/pilot" element={<PilotPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/demo" element={<Demo />} />
          <Route path="/resources" element={<Resources />} />
          {articlePaths.map((path) => (
            <Route key={path} path={path} element={<Article path={path} />} />
          ))}
          {[
            "/contact",
            "/request-demo",
            "/solutions",
            "/why-change",
            "/sign-in",
          ].map((path) => (
            <Route key={path} path={path} element={<Extra path={path} />} />
          ))}
          <Route path="*" element={<Missing />} />
        </Routes>
      </main>
      <Footer />
      <PageMotion />
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
