import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Motion layer.
 *
 * Owns Lenis (smooth scroll) and ScrollTrigger (reveals, hero entrance).
 * Every consumer must gate on motionEnabled() first — when motion is off the
 * CSS transitions and the IntersectionObserver in useReveal are the single
 * owners, and nothing here is allowed to run alongside them.
 *
 * ?motion=off forces the CSS path (deterministic screenshots/tests).
 * ?motion=on forces motion even when the OS asks for reduced motion.
 */

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function motionEnabled() {
  if (typeof window === "undefined") return false;
  const override = new URLSearchParams(window.location.search).get("motion");
  if (override === "off") return false;
  if (override === "on") return true;
  return !prefersReducedMotion();
}

/** easeOutExpo — a long, unhurried tail; used for anchor navigation only. */
const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

/**
 * Anchor handling.
 *
 * Lenis' scrollTo() already subtracts the root element's `scroll-padding-top`
 * (see its source: `target = rect.top + animatedScroll - scrollMargin -
 * scrollPadding`), so passing an extra offset here double-counts it and lands
 * sections at twice the intended clearance below the sticky nav. We therefore
 * pass no offset and let scroll-padding do its job, which is exactly what the
 * original relies on natively.
 */
export function initMotion() {
  if (!motionEnabled()) return null;

  const root = document.documentElement;

  // Defeats the native `scroll-behavior: smooth` so anchor clicks are not
  // smoothed twice. Paired with `html.motion .reveal { transition: none }`
  // in global.css.
  root.classList.add("motion");

  const lenis = new Lenis({
    autoResize: true,
    smoothWheel: true,
    // 0.065 instead of the 0.1 default: a longer, silkier deceleration.
    // Lenis damps with `damp(value, target, lerp * 60, dt)`, so a lower lerp
    // means a slower settle rather than a slower response.
    lerp: 0.065,
    // Slightly finer granularity per wheel notch, so scrolling reads as
    // continuous rather than stepped.
    wheelMultiplier: 0.9,
    // Smooth touch scrolling too. While a finger is down Lenis uses lerp: 1
    // (1:1, so it still feels native); only the release inertia is damped by
    // syncTouchLerp. Costs native overscroll/pull-to-refresh, which
    // `overscroll: false` partially restores at the scroll edges.
    syncTouch: true,
    syncTouchLerp: 0.06,
    overscroll: false,
    // Anchor links are handled by the delegated handler below. Lenis's own
    // `anchors` option ignores `offset` and races the native hash jump,
    // which lands sections at twice the intended clearance.
    anchors: false,
  });

  // --- Anchor links ------------------------------------------------------
  const onAnchorClick = (e) => {
    if (e.defaultPrevented || e.button !== 0) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    const link = e.target.closest('a[href^="#"]');
    if (!link) return;

    const hash = link.getAttribute("href");
    if (!hash || hash === "#") return;

    const target = hash === "#top" ? 0 : root.querySelector(hash);
    if (typeof target !== "number" && !target) return;

    // Stop the native hash jump; Lenis animates instead. `#top` is a raw 0 so
    // it doesn't get treated as an element and have scroll-padding subtracted.
    //
    // duration/easing are passed per call on purpose. Setting them on the Lenis
    // instance would also apply them to the wheel/virtual-scroll path, whose
    // handler forwards `options.duration`/`options.easing` into Animate.advance
    // — and that function checks `if (duration && easing)` *before* the lerp
    // branch, so continuous wheel scrolling would switch from damping to
    // fixed-duration animation and stop feeling smooth.
    e.preventDefault();
    lenis.scrollTo(target, { duration: 1.15, easing: easeOutExpo });
  };
  document.addEventListener("click", onAnchorClick);

  // Standard Lenis <-> ScrollTrigger bridge.
  const onLenisScroll = () => ScrollTrigger.update();
  lenis.on("scroll", onLenisScroll);

  const tick = (time) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  // --- Reveals -----------------------------------------------------------
  // The CSS `.reveal` opacity/translateY is the start state; GSAP animates
  // from it and adds `.in` on completion so the element ends up in the same
  // visual state the CSS path produces.
  const reveals = gsap.utils.toArray(".reveal");
  if (reveals.length) {
    gsap.set(reveals, { opacity: 0, y: 18, overwrite: "auto" });

    const revealTweens = new Set();
    ScrollTrigger.batch(reveals, {
      start: "top 88%",
      once: true,
      // Wider batching window and a higher cap turn a series of pops into
      // fewer, longer cascades.
      interval: 0.2,
      batchMax: 6,
      onEnter: (batch) => {
        // Mark `.in` as soon as the tween starts rather than when it
        // finishes. GSAP owns the inline opacity either way, but the class is
        // the CSS expression of the settled state — if a tween is killed
        // mid-flight (tab hidden, teardown) the element should still end up
        // visible rather than stranded at the CSS start state.
        batch.forEach((el) => el.classList.add("in"));
        const tween = gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power2.out",
          stagger: 0.1,
          onComplete: () => {
            revealTweens.delete(tween);
          },
        });
        revealTweens.add(tween);
      },
    });
  }

  // --- Hero entrance (once, on load) -------------------------------------
  const heroItems = gsap.utils.toArray("[data-hero]");
  let heroTween = null;
  if (heroItems.length) {
    heroTween = gsap.from(heroItems, {
      opacity: 0,
      y: 24,
      duration: 1,
      // power2.out rather than power3.out — power3 front-loads hard enough to
      // read as abrupt next to the softer reveals.
      ease: "power2.out",
      stagger: 0.14,
      // Drop the inline styles afterwards so CSS hover/transform rules keep
      // working on these elements.
      clearProps: "opacity,transform",
    });
  }

  ScrollTrigger.refresh();

  return function teardownMotion() {
    if (heroTween) heroTween.kill();
    gsap.killTweensOf(reveals);
    gsap.set(reveals, { clearProps: "opacity,transform" });
    ScrollTrigger.getAll().forEach((t) => t.kill());
    document.removeEventListener("click", onAnchorClick);
    gsap.ticker.remove(tick);
    gsap.ticker.lagSmoothing(500, 33);
    lenis.off("scroll", onLenisScroll);
    lenis.destroy();
    root.classList.remove("motion");
  };
}