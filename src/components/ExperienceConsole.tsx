"use client";

import React, { useEffect, useState } from "react";
import { useRef } from "react";
const ROLES = [
  {
    icon: "🏍️",
    role: "Mechanic",
    skill: "Precision & Patience",
    color: "#FF5E14",
    lesson:
      "Understood that complex systems require diagnosing the root cause, not just treating symptoms. Applied to debugging funnel drops and analytics drops today.",
    stats: [
      { name: "Root-Cause Analysis", val: 95 },
      { name: "Patience & Grit", val: 90 },
      { name: "Systems Thinking", val: 85 },
    ],
  },
  {
    icon: "🛡️",
    role: "Security / Bouncer",
    skill: "Responsibility & Trust",
    color: "#FF8C00",
    lesson:
      "Learned crowd dynamics, human threat resolution, and maintaining absolute composure under extreme client pressure or sudden campaign failures.",
    stats: [
      { name: "Conflict Resolution", val: 95 },
      { name: "Crisis Composure", val: 90 },
      { name: "Situational Awareness", val: 92 },
    ],
  },
  {
    icon: "🍽️",
    role: "Catering",
    skill: "Teamwork & Execution",
    color: "#FFB347",
    lesson:
      "Executed under strict, fast-paced event timelines. Taught me coordination, delegation, and how to deliver premium customer experience at scale.",
    stats: [
      { name: "Operations Speed", val: 90 },
      { name: "High-Pressure Coordination", val: 95 },
      { name: "Quality Assurance", val: 88 },
    ],
  },
  {
    icon: "📦",
    role: "Delivery Person",
    skill: "Speed & Reliability",
    color: "#FF3D00",
    lesson:
      "Optimizing logistics routes and managing high customer expectations. Taught me extreme efficiency and how to maintain promise-to-delivery ratios.",
    stats: [
      { name: "Route & Path Optimization", val: 95 },
      { name: "Customer Interactions", val: 90 },
      { name: "Time Efficiency", val: 95 },
    ],
  },
  {
    icon: "✉️",
    role: "Courier",
    skill: "Time Management",
    color: "#FFCF40",
    lesson:
      "Handling sensitive correspondence and optimizing delivery windows. Taught me time-blocking, extreme scheduling discipline, and documentation.",
    stats: [
      { name: "Schedule Discipline", val: 92 },
      { name: "Detail Tracking", val: 85 },
      { name: "Accountability", val: 95 },
    ],
  },
  {
    icon: "🎧",
    role: "DJing",
    skill: "Crowd Control",
    color: "#FF5E14",
    lesson:
      "Reading human emotion in real-time. Hooking attention, reading a room, and shifting strategies instantly when the audience vibe changes.",
    stats: [
      { name: "Audience Psychology", val: 98 },
      { name: "Real-time Adaptability", val: 92 },
      { name: "Attention Hooking", val: 95 },
    ],
  },
  {
    icon: "🏋️",
    role: "Fitness Trainer",
    skill: "Motivation & Coaching",
    color: "#FF8C00",
    lesson:
      "Coaching individuals through long-term transformations. Taught me how to set milestones, drive self-discipline, and build sustainable client habits.",
    stats: [
      { name: "Client Goal Coaching", val: 95 },
      { name: "Empathy & Support", val: 92 },
      { name: "Progress Tracking", val: 90 },
    ],
  },
  {
    icon: "🚕",
    role: "Driver",
    skill: "Focus & Safety",
    color: "#FFB347",
    lesson:
      "Maintaining absolute focus and safety on long shifts. Developed proactive anticipation of road hazards — similar to anticipating market shifts.",
    stats: [
      { name: "Extended Focus", val: 95 },
      { name: "Hazard Anticipation", val: 90 },
      { name: "Reliable Safety", val: 95 },
    ],
  },
  {
    icon: "🌏",
    role: "All-Rounder",
    skill: "Adaptability",
    color: "#FF3D00",
    lesson:
      "Having no comfort zone. Able to drop into any industry, study the landscape, learn the rules, and deliver immediate value.",
    stats: [
      { name: "Versatility Score", val: 100 },
      { name: "Rapid Learning Curve", val: 95 },
      { name: "Resourcefulness", val: 92 },
    ],
  },
];

export default function ExperienceConsole() {
  const [activeIndex, setActiveIndex] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startCarousel = () => {
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ROLES.length);
    }, 3500);
  };

  const stopCarousel = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };
  useEffect(() => {
    startCarousel();

    return () => stopCarousel();
  }, []);

  return (
    <div className="ab-exp-console-wrap">
      <div className="ab-exp-bento-header">
        <h3>
          The Real-World{" "}
          <span className="gradient-heading-cosmic">Experience Console</span>
        </h3>
        <p>
          Interactive dashboard mapping how 9 ground-level roles shaped my
          digital marketing mindset.
        </p>
      </div>

      <div className="ab-exp-console">
        {/* Left Column: Role selectors */}
        {/* <div className="ab-console-selectors">
          {ROLES.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.role}
                className={`ab-console-btn ${isActive ? "active" : ""}`}
                style={{
                  "--btn-accent": item.color,
                } as React.CSSProperties}
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
              >
                <span className="ab-console-btn-icon">{item.icon}</span>
                <div className="ab-console-btn-meta">
                  <span className="ab-console-btn-role">{item.role}</span>
                  <span className="ab-console-btn-skill">{item.skill}</span>
                </div>
                {isActive && <div className="ab-console-btn-indicator" />}
              </button>
            );
          })}
        </div> */}
        {/* Right Column: Console Screen Monitor */}
        {/* <div
          className="ab-console-monitor"
          style={{
            "--monitor-accent": activeRole.color,
          } as React.CSSProperties}
        >
          Scanlines / CRT details
          <div className="ab-monitor-scanlines" />
          
          <div className="ab-monitor-header">
            <span className="ab-monitor-status">
              <span className="ab-monitor-pulse" />
              SYSTEM ACTIVE: TRAIT_ANALYZER v1.0
            </span>
            <span className="ab-monitor-index">ROLE_ID: 0{activeIndex + 1}</span>
          </div>

          <div className="ab-monitor-content">
            <div className="ab-monitor-role-row">
              <span className="ab-monitor-role-icon">{activeRole.icon}</span>
              <div>
                <h4 className="ab-monitor-role-name">{activeRole.role}</h4>
                <span className="ab-monitor-role-skill-label">Primary Unlocked Trait:</span>{" "}
                <span className="ab-monitor-role-skill-value">{activeRole.skill}</span>
              </div>
            </div>

            <div className="ab-monitor-lesson">
              <h5>Real-World Business Lesson:</h5>
              <p>&ldquo;{activeRole.lesson}&rdquo;</p>
            </div>

            <div className="ab-monitor-stats">
              <h5>Mindset Metrics / Attributes:</h5>
              <div className="ab-monitor-stats-grid">
                {activeRole.stats.map((st) => (
                  <div key={st.name} className="ab-monitor-stat-row">
                    <div className="ab-monitor-stat-info">
                      <span className="ab-monitor-stat-name">{st.name}</span>
                      <span className="ab-monitor-stat-val">{st.val}%</span>
                    </div>
                    <div className="ab-monitor-stat-bar-bg">
                      <div
                        className="ab-monitor-stat-bar"
                        style={{ width: `${st.val}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="ab-monitor-footer">
            <span>METRIC_STATUS: STABLE</span>
            <span>POORNESH_S_GROWTH_INDEX: OPTIMAL</span>
          </div>

          <div className="ab-monitor-glow" />
        </div> */}

        <div
          className="ab-role-carousel-wrapper"
          onMouseEnter={stopCarousel}
          onMouseLeave={startCarousel}
          onTouchStart={stopCarousel}
          onTouchEnd={startCarousel}
        >
          <div className="ab-role-carousel">
            {ROLES.map((role, index) => {
              // const prevIndex = (activeIndex - 1 + ROLES.length) % ROLES.length;

              // const nextIndex = (activeIndex + 1) % ROLES.length;

              // let className = "hidden";

              // if (index === activeIndex) className = "center";
              // else if (index === prevIndex) className = "left";
              // else if (index === nextIndex) className = "right";
              // else if (index === nextIndex + 1) className = "right_far";
              let offset = index - activeIndex;
              const total = ROLES.length;

              if (offset > total / 2) offset -= total;

              if (offset < -total / 2) offset += total;
              const rotateY = offset * -28;

              const radius = 360;

              const angle = offset * 35;

              const rad = (angle * Math.PI) / 180;

              const translateX = Math.sin(rad) * radius ;
              const translateZ = -Math.abs(offset) * 160;

              const scale = 1 - Math.abs(offset) * 0.08;

              const opacity = Math.abs(offset) > 4 ? 0 : 1;

              const zIndex = 100 - Math.abs(offset);
              const brightness = offset === 0 ? 1 : 0.55;
              return (
                <div
                  key={role.role}
                  className="ab-role-card"
                  style={{
                    transform: `
                      translate(-50%,-50%)
                      translateX(${translateX}px)
                      translateZ(${translateZ}px)
                      rotateY(${rotateY}deg)
                      scale(${scale})
                    `,
                    opacity,
                    zIndex,
                  }}
                >
                  <div className="ab-role-icon">{role.icon}</div>

                  <h3>{role.role}</h3>

                  <p className="ab-role-skill">{role.skill}</p>

                  <div className="ab-role-lesson">{role.lesson}</div>

                  <div className="ab-role-stats">
                    {role.stats.map((stat) => (
                      <div key={stat.name}>
                        <div className="ab-stat-head">
                          <span>{stat.name}</span>
                          <span>{stat.val}%</span>
                        </div>

                        <div className="ab-stat-bg">
                          <div
                            className="ab-stat-fill"
                            style={{
                              width: `${stat.val}%`,
                              filter: `brightness(${brightness})`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
