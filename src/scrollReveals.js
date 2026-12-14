import gsap from "gsap";

// Older browsers share the native view timeline's two short ramps and long reading interval.
// PageMotion's media context owns these timelines and reverts them on navigation.
export function mountViewTimelineFallback() {
  if (CSS.supports("animation-timeline: view()")) return;
  for (const copy of document.querySelectorAll("[data-scroll-copy]")) {
    const edge = () => {
      const distance = parseFloat(getComputedStyle(copy).getPropertyValue("--arrival-distance"));
      return copy.dataset.scrollCopy === "right" ? distance : -distance;
    };
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: copy,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
    timeline
      .fromTo(copy, { x: edge }, { x: 0, duration: .23, ease: "sine.out" })
      .to(copy, { x: edge, duration: .23, ease: "sine.in" }, .77);
  }
}
