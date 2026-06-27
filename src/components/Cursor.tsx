"use client";

import { useEffect, useRef } from "react";

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let ringX = 0,
      ringY = 0;
    let dotX = 0,
      dotY = 0;
    let rafId: number;

    const animateRing = () => {
      ringX += (dotX - ringX) * 0.12;
      ringY += (dotY - ringY) * 0.12;
      ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
      rafId = requestAnimationFrame(animateRing);
    };

    const onMouseMove = (e: MouseEvent) => {
      dotX = e.clientX;
      dotY = e.clientY;
      dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    };

    document.addEventListener("mousemove", onMouseMove);
    rafId = requestAnimationFrame(animateRing);

    const interactiveSelectors =
      "a, button, .card-premium, .bento-card, .project-card, .blog-card, .testimonial-card, .btn, input, select, textarea, .filter-pill, .accordion-header, .tab-btn";

    const onMouseOver = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest(interactiveSelectors)) {
        ring.classList.add("expanded");
        dot.style.transform = `translate(${dotX}px, ${dotY}px) scale(0.5)`;
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest(interactiveSelectors)) {
        ring.classList.remove("expanded");
        dot.style.transform = `translate(${dotX}px, ${dotY}px) scale(1)`;
      }
    };

    document.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mouseout", onMouseOut);

    const onMouseLeave = () => {
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };

    const onMouseEnter = () => {
      dot.style.opacity = "1";
      ring.style.opacity = "1";
    };

    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    const onMouseDown = () => {
      dot.style.transform = `translate(${dotX}px, ${dotY}px) scale(0.7)`;
      ring.style.transform = `translate(${ringX}px, ${ringY}px) scale(0.85)`;
    };

    const onMouseUp = () => {
      dot.style.transform = `translate(${dotX}px, ${dotY}px) scale(1)`;
      ring.style.transform = `translate(${ringX}px, ${ringY}px) scale(1)`;
    };

    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("mouseup", onMouseUp);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("mouseup", onMouseUp);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot"></div>
      <div ref={ringRef} className="cursor-ring"></div>
    </>
  );
}
