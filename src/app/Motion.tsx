"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function trackSection() {
  const nav = document.querySelector("nav")!;
  const marker = nav.querySelector<HTMLElement>(".nav-marker")!;
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".nav a[href^='#']:not(.brand)"));
  const sections = links.map(link => document.querySelector(link.hash)!);
  function update() {
    const line = Math.max(120, innerHeight * .32);
    const index = sections.findIndex(section => {
      const bounds = section.getBoundingClientRect();
      return bounds.top <= line && bounds.bottom > line;
    });
    const active = links[index];
    for (const link of links) {
      if (link === active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
    marker.style.opacity = active && nav.contains(active) ? "1" : "0";
    if (active && nav.contains(active)) {
      marker.style.transform = `translate(${active.offsetLeft}px, ${active.offsetTop + active.offsetHeight}px)`;
      marker.style.width = active.offsetWidth + "px";
    }
  }
  const observer = new ResizeObserver(update);
  observer.observe(nav);
  observer.observe(document.body);
  window.addEventListener("scroll", update, { passive: true });
  update();
  return () => {
    window.removeEventListener("scroll", update);
    observer.disconnect();
  };
}

// Sample the actual monogram so its particles follow the logo's contours.
function enter() {
  const path = document.querySelector<SVGPathElement>(".brand path")!;
  const dots = document.createElementNS("http://www.w3.org/2000/svg", "g");
  for (let y = 4; y < 30; y += 2.5) {
    for (let x = 1; x < 52; x += 2.5) {
      if (!path.isPointInFill(new DOMPoint(x, y))) continue;
      const dot = document.createElementNS(dots.namespaceURI, "circle");
      dot.setAttribute("cx", String(x));
      dot.setAttribute("cy", String(y));
      dot.setAttribute("r", "1.12");
      dots.append(dot);
    }
  }
  path.after(dots);
  const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
  if (dots.childElementCount) {
    intro.from(dots.children, {
      x: "random(-60, 150)", y: "random(-36, 90)", opacity: 0, duration: .8,
      stagger: { amount: .22, from: "random" },
    }).from(path, { opacity: 0, duration: .3 }, .64)
      .to(dots, { opacity: 0, duration: .22, onComplete: () => dots.remove() }, .8);
  }
  intro.from(".name-word span, .period", {
    yPercent: 65, rotation: 7, opacity: 0, stagger: .042, duration: .65,
  }, .06).from(".hero .role, .intro, .actions, .hero-footer", {
    y: 18, opacity: 0, stagger: .085, duration: .52, clearProps: "transform,opacity",
  }, .42);
  return () => dots.remove();
}

function animatePage(firstVisit: boolean) {
  const removeDots = firstVisit && window.scrollY < 10 && !location.hash ? enter() : undefined;
  const originals = new Map<HTMLElement, string>();
  const start = (trigger: Element) => ({ trigger, start: "top 92%", once: true });
  const all = (selector: string) => document.querySelectorAll<HTMLElement>(selector);

  all(".about > div, .issuers > div, .contact .wrap, .archive, #projects > h2, #skills > h2, #journey > h2, #certifications > h2").forEach(el => {
    gsap.from(el, { scrollTrigger: start(el), opacity: 0, y: 32, duration: .72, ease: "power3.out", clearProps: "transform,opacity" });
  });
  gsap.fromTo(".portrait img", { yPercent: -4, scale: 1.09 }, {
    yPercent: 4, ease: "none",
    scrollTrigger: { trigger: ".portrait", start: "top bottom", end: "bottom top", scrub: .5 },
  });
  all(".shot").forEach((shot, i) => {
    gsap.from(shot, {
      scrollTrigger: start(shot), x: i % 2 ? -54 : 54, opacity: 0, duration: .85,
      ease: "power3.out", clearProps: "transform,opacity",
    });
  });
  all(".project-copy").forEach(copy => {
    gsap.from(copy.children, {
      scrollTrigger: start(copy), opacity: 0, y: 22, stagger: .075, duration: .55,
      ease: "power2.out", clearProps: "transform,opacity",
    });
  });
  all(".reading").forEach(el => {
    const text = el.textContent;
    const match = text.match(/^(≈?)([\d,]+(?:\.\d+)?)(%?)$/);
    if (!match) return;
    originals.set(el, text);
    const [, prefix, number, suffix] = match;
    const digits = number.split(".")[1]?.length ?? 0;
    const format = new Intl.NumberFormat("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
    const counter = { value: 0 };
    gsap.to(counter, {
      value: Number(number.replaceAll(",", "")), duration: 1.25, ease: "power2.out",
      scrollTrigger: start(el.closest(".metrics")!),
      onUpdate: () => { el.textContent = prefix + format.format(counter.value) + suffix; },
      onComplete: () => { el.textContent = text; },
    });
  });
  all(".discipline").forEach(row => {
    gsap.from(row.querySelectorAll("h3, li"), {
      scrollTrigger: start(row), y: 18, scale: .94, opacity: 0, duration: .48,
      stagger: .065, ease: "power2.out", clearProps: "transform,opacity",
    });
  });
  all(".timeline li:not(:last-child)").forEach(item => {
    gsap.to(item, {
      "--progress": 1, ease: "none",
      scrollTrigger: { trigger: item, start: "top 65%", end: "bottom 65%", scrub: .25 },
    });
  });

  // Only run continuous effects while their artwork is on screen.
  gsap.to(".cloud canvas", {
    rotation: 360, duration: 55, repeat: -1, ease: "none",
    scrollTrigger: { trigger: ".cloud", toggleActions: "play pause resume pause" },
  });
  const wave = gsap.timeline({
    scrollTrigger: { trigger: ".waves", toggleActions: "play pause resume pause" },
  });
  wave.to(".waves path", {
    y: -28, duration: 2.6, ease: "sine.inOut",
    stagger: { each: .055, repeat: -1, yoyo: true },
  });
  const layout = new ResizeObserver(() => ScrollTrigger.refresh());
  layout.observe(document.querySelector("main")!);
  return () => {
    layout.disconnect();
    removeDots?.();
    originals.forEach((text, el) => { el.textContent = text; });
  };
}

export default function Motion() {
  const [paused, setPaused] = useState(false);
  const interacted = useRef(false);
  useLayoutEffect(trackSection, []);
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (paused) {
      root.dataset.motion = "off";
      return () => { delete root.dataset.motion; };
    }
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => animatePage(!interacted.current));
    return () => media.revert();
  }, [paused]);

  const label = paused ? "Enable animations" : "Disable animations";
  return (
    <button className="motion-control" type="button" aria-label={label} title={label}
      onClick={() => { interacted.current = true; setPaused(!paused); }}>
      <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path d={paused ? "M5 3 17 10 5 17Z" : "M5 3h3v14H5zm7 0h3v14h-3z"} />
      </svg>
    </button>
  );
}
