"use client";

import { useEffect, useState } from "react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setVisible(scrollY > 400);
      setProgress(docH > 0 ? (scrollY / docH) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // SVG circle maths
  const r = 20;
  const circ = 2 * Math.PI * r;
  const offset = circ - (progress / 100) * circ;

  return (
    <button
      onClick={scrollTop}
      className={`stt-btn${visible ? " stt-btn--visible" : ""}`}
      aria-label="Scroll to top"
    >
      {/* progress ring */}
      <svg className="stt-ring" width="52" height="52" viewBox="0 0 52 52">
        {/* track */}
        <circle
          cx="26" cy="26" r={r}
          fill="none"
          stroke="rgba(255,94,20,0.18)"
          strokeWidth="2.5"
        />
        {/* fill */}
        <circle
          cx="26" cy="26" r={r}
          fill="none"
          stroke="#FF5E14"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 0.15s linear" }}
          transform="rotate(-90 26 26)"
        />
      </svg>
      {/* arrow icon */}
      <svg className="stt-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19V5M5 12l7-7 7 7"/>
      </svg>
    </button>
  );
}
