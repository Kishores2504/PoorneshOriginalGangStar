"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollAnimations() {
  const pathname = usePathname();

  useEffect(() => {
    /* ── SCROLL PROGRESS BAR ── */
    let progressBar = document.querySelector(".scroll-progress") as HTMLElement;
    if (!progressBar) {
      progressBar = document.createElement("div");
      progressBar.className = "scroll-progress";
      document.body.appendChild(progressBar);
    }
    const onScroll = () => {
      const scrolled = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? scrolled / maxScroll : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    /* ── SCROLL REVEAL ── */
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            const delay = parseFloat(target.dataset.delay ?? "0") || i * 0.07;
            target.style.transitionDelay = `${delay}s`;
            target.classList.add("revealed");
            revealObserver.unobserve(target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => revealObserver.observe(el));

    /* ── STAGGERED CHILDREN ── */
    const staggerObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const children = entry.target.querySelectorAll("[data-stagger]") as NodeListOf<HTMLElement>;
            children.forEach((child, i) => {
              child.style.transitionDelay = `${i * 0.08}s`;
              child.classList.add("revealed");
            });
            staggerObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll("[data-stagger-parent]").forEach((el) => staggerObserver.observe(el));

    /* ── COUNT UP ── */
    function countUp(el: HTMLElement, target: number, suffix: string, duration = 1800) {
      const isFloat = !Number.isInteger(target);
      let start = 0;
      const step = target / (duration / 16);
      const timer = setInterval(() => {
        start = Math.min(start + step, target);
        el.textContent = (isFloat ? start.toFixed(1) : Math.floor(start)) + suffix;
        if (start >= target) clearInterval(timer);
      }, 16);
    }
    const statObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            countUp(el, parseFloat(el.dataset.count ?? "0"), el.dataset.suffix ?? "");
            statObserver.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );
    document.querySelectorAll("[data-count]").forEach((el) => statObserver.observe(el));

    /* ── MAGNETIC BUTTONS ── */
    document.querySelectorAll(".btn-magnetic").forEach((btn) => {
      const el = btn as HTMLElement;
      el.addEventListener("mousemove", (e: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width  / 2;
        const y = e.clientY - rect.top  - rect.height / 2;
        el.style.transform = `translate(${x * 0.22}px, ${y * 0.22}px)`;
        el.style.transition = "transform 0.08s ease";
      });
      el.addEventListener("mouseleave", () => {
        el.style.transform = "translate(0,0)";
        el.style.transition = "transform 0.55s cubic-bezier(0.34,1.56,0.64,1)";
      });
    });

    /* ── TICKER PAUSE ON HOVER ── */
    document.querySelectorAll(".ticker-track").forEach((track) => {
      const el = track as HTMLElement;
      el.addEventListener("mouseenter", () => { el.style.animationPlayState = "paused"; });
      el.addEventListener("mouseleave", () => { el.style.animationPlayState = "running"; });
    });

    /* ── SKILLS STAGGER ── */
    const skillsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const tags = entry.target.querySelectorAll(".skill-tag") as NodeListOf<HTMLElement>;
            tags.forEach((tag, i) => {
              setTimeout(() => {
                tag.style.opacity = "1";
                tag.style.transform = "translateY(0) scale(1)";
              }, i * 55);
            });
            skillsObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    const skillsCloud = document.querySelector(".skills-cloud");
    if (skillsCloud) skillsObserver.observe(skillsCloud);

    /* ── ACCORDION ── */
    const setupAccordion = () => {
      document.querySelectorAll(".accordion-header").forEach((header) => {
        // remove any old listener first
        const clone = header.cloneNode(true);
        header.parentNode?.replaceChild(clone, header);
        clone.addEventListener("click", () => {
          const item = (clone as HTMLElement).closest(".accordion-item");
          if (!item) return;
          const isOpen = item.classList.contains("open");
          document.querySelectorAll(".accordion-item.open").forEach((el) => {
            el.classList.remove("open");
            const body = el.querySelector(".accordion-body") as HTMLElement;
            if (body) body.classList.remove("open");
          });
          if (!isOpen) {
            item.classList.add("open");
            const body = item.querySelector(".accordion-body") as HTMLElement;
            if (body) body.classList.add("open");
          }
        });
      });
    };
    setupAccordion();

    /* ── PROCESS CONNECTOR DRAW ── */
    const connectorObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("drawn");
            connectorObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    document.querySelectorAll(".process-connector").forEach((el) => connectorObserver.observe(el));

    /* ── BENTO BAR STAGGER ── */
    const bars = document.querySelectorAll(".anim-bars span") as NodeListOf<HTMLElement>;
    bars.forEach((bar, i) => { bar.style.animationDelay = `${i * 0.2}s`; });

    /* ── SERVICE TABS ── */
    const setupTabs = () => {
      document.querySelectorAll(".tab-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = (btn as HTMLElement).dataset.tab;
          document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
          document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
          btn.classList.add("active");
          const panel = document.querySelector(`[data-panel="${target}"]`);
          if (panel) panel.classList.add("active");
        });
      });
    };
    setupTabs();

    /* ── TESTIMONIAL AUTO CAROUSEL ── */
    const carousel = document.querySelector(".testimonial-carousel");
    let autoTimer: ReturnType<typeof setInterval>;
    if (carousel) {
      const track = carousel.querySelector(".carousel-track") as HTMLElement;
      const dots = carousel.querySelectorAll(".carousel-dot");
      let current = 0;
      const total = dots.length;
      const goTo = (index: number) => {
        current = ((index % total) + total) % total;
        if (track) track.style.transform = `translateX(-${current * 100}%)`;
        dots.forEach((d, i) => d.classList.toggle("active", i === current));
      };
      dots.forEach((dot, i) => dot.addEventListener("click", () => goTo(i)));
      const prevBtn = carousel.querySelector(".carousel-prev");
      const nextBtn = carousel.querySelector(".carousel-next");
      if (prevBtn) prevBtn.addEventListener("click", () => goTo(current - 1));
      if (nextBtn) nextBtn.addEventListener("click", () => goTo(current + 1));
      autoTimer = setInterval(() => goTo(current + 1), 5000);
      carousel.addEventListener("mouseenter", () => clearInterval(autoTimer));
      carousel.addEventListener("mouseleave", () => {
        autoTimer = setInterval(() => goTo(current + 1), 5000);
      });
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      revealObserver.disconnect();
      staggerObserver.disconnect();
      statObserver.disconnect();
      skillsObserver.disconnect();
      connectorObserver.disconnect();
      if (autoTimer) clearInterval(autoTimer);
    };
  }, [pathname]);

  return null;
}
