"use client";

import { useState } from "react";
import Link from "next/link";
import CtaSection from "@/components/CtaSection";

const blogPosts = [
  {
    id: 1,
    title: "How I Achieved 5x ROAS on a ₹10L/Month Budget",
    category: "Google Ads",
    categoryKey: "google-ads",
    pillClass: "pill-blue",
    meta: "January 2026",
    readTime: "12 min read",
    excerpt:
      "Breaking down the exact campaign structure, audiences, and creative strategy that delivered 5x ROAS consistently for 3 months.",
    gradient: "var(--grad-ocean)",
  },
  {
    id: 2,
    title: "Why Your Content Strategy Isn't Working (And How to Fix It)",
    category: "Strategy",
    categoryKey: "strategy",
    pillClass: "pill-violet",
    meta: "December 2024",
    readTime: "10 min read",
    excerpt:
      "Most brands create content without a system. Here's the exact framework I use for every client to turn content into a growth engine.",
    gradient: "var(--grad-cosmic)",
  },
  {
    id: 3,
    title: "Instagram Reels Algorithm in 2026: The Complete Guide",
    category: "Social Media",
    categoryKey: "social-media",
    pillClass: "pill-green",
    meta: "November 2024",
    readTime: "7 min read",
    excerpt:
      "How the Reels algorithm actually works in 2026, what signals matter most, and the posting strategy that's working for my clients right now.",
    gradient: "var(--grad-forest)",
  },
  {
    id: 4,
    title: "How to Build a Brand Identity That Lasts 10 Years",
    category: "Branding",
    categoryKey: "branding",
    pillClass: "pill-orange",
    meta: "October 2024",
    readTime: "9 min read",
    excerpt:
      "The principles behind brand identities that stand the test of time — and the common mistakes that make brands look dated in 2 years.",
    gradient: "var(--grad-solar)",
  },
  {
    id: 5,
    title: "Meta Ads in 2026: The Creative Strategy That's Actually Working",
    category: "Meta Ads",
    categoryKey: "meta-ads",
    pillClass: "pill-red",
    meta: "September 2024",
    readTime: "11 min read",
    excerpt:
      "Creative is the new targeting. Here's the ad creative framework that's driving results for my D2C clients in 2026.",
    gradient: "linear-gradient(135deg,#FF3366,#9900FF)",
  },
  {
    id: 6,
    title: "The 5 Marketing Metrics That Actually Matter for Small Businesses",
    category: "Analytics",
    categoryKey: "analytics",
    pillClass: "pill-blue",
    meta: "August 2024",
    readTime: "6 min read",
    excerpt:
      "Stop drowning in vanity metrics. These are the 5 numbers that tell you whether your marketing is actually working.",
    gradient: "linear-gradient(135deg,#0066FF,#00CCFF)",
  },
];

const categories = [
  { label: "SEO", key: "seo", count: 8, pillClass: "pill-red" },
  { label: "Google Ads", key: "google-ads", count: 5, pillClass: "pill-blue" },
  { label: "Meta Ads", key: "meta-ads", count: 6, pillClass: "pill-violet" },
  { label: "Social Media", key: "social-media", count: 7, pillClass: "pill-green" },
  { label: "Branding", key: "branding", count: 4, pillClass: "pill-orange" },
  { label: "Strategy", key: "strategy", count: 5, pillClass: "pill-violet" },
  { label: "Analytics", key: "analytics", count: 3, pillClass: "pill-cyan" },
];

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = !activeCategory || post.categoryKey === activeCategory;
    const matchesSearch = !searchTerm || 
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main>
      {/* ── HERO ── */}
      <section
        style={{
          padding: "10rem 0 4rem",
          background:
            "radial-gradient(ellipse 70% 60% at 50% 30%, rgba(0,102,255,0.08) 0%, transparent 70%), var(--off-white)",
        }}
      >
        <div className="container">
          <div className="text-center" data-reveal="true">
            <span className="label-tag">Insights &amp; Ideas</span>
            <h1>
              The <span className="gradient-heading-ocean">Marketing</span> Blog
            </h1>
            <p
              style={{ maxWidth: "520px", margin: "1rem auto 0", fontSize: "18px" }}
            >
              Practical, no-fluff insights on digital marketing, brand strategy,
              and business growth.
            </p>
          </div>
        </div>
      </section>

      {/* ── BLOG GRID + SIDEBAR ── */}
      <section className="section-padding">
        <div className="container">
          <div className="split-blog">
            {/* ── MAIN CONTENT ── */}
            <div>
              {/* FEATURED POST */}
              <div
                className="blog-card"
                style={{ marginBottom: "2rem" }}
                data-reveal="true"
              >
                <div
                  className="blog-card-stripe"
                  style={{ background: "var(--grad-fire)", height: "8px" }}
                />
                <div className="blog-card-body">
                  <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.75rem", flexWrap: "wrap" }}>
                    <span className="pill pill-red">SEO</span>
                    <span className="pill pill-orange">Featured</span>
                  </div>
                  <h3
                    style={{
                      fontSize: "clamp(20px, 3vw, 26px)",
                      marginBottom: "0.5rem",
                      lineHeight: "1.3",
                    }}
                  >
                    The 2026 SEO Playbook: What Actually Works (And What's Dead)
                  </h3>
                  <p className="blog-meta">By Poornesh · February 2026 · 8 min read</p>
                  <p className="blog-excerpt" style={{ fontSize: "16px" }}>
                    Google's algorithm has changed more in the last 12 months than
                    in the previous 3 years combined. Here's what's actually
                    driving organic growth in 2026 — and what you need to stop
                    doing immediately.
                  </p>
                  <Link
                    href="/contact"
                    className="btn btn-primary btn-magnetic"
                    style={{ fontSize: "0.85rem" }}
                  >
                    Read Full Article <span className="arrow">→</span>
                  </Link>
                </div>
              </div>

              {/* ARTICLE GRID */}
              <div className="grid-2" id="blogGrid" data-reveal="true">
                {filteredPosts.map((post) => (
                  <div key={post.id} className="blog-card">
                    <div
                      className="blog-card-stripe"
                      style={{ background: post.gradient }}
                    />
                    <div className="blog-card-body">
                      <span className={`pill ${post.pillClass}`}>
                        {post.category}
                      </span>
                      <h4>{post.title}</h4>
                      <p className="blog-meta">
                        By Poornesh · {post.meta} · {post.readTime}
                      </p>
                      <p className="blog-excerpt">{post.excerpt}</p>
                      <Link href="/contact" className="blog-link">
                        Read More <span className="arrow">→</span>
                      </Link>
                    </div>
                  </div>
                ))}

                {filteredPosts.length === 0 && (
                  <div
                    style={{
                      gridColumn: "span 2",
                      padding: "3rem",
                      textAlign: "center",
                      color: "var(--text-muted)",
                      background: "var(--surface)",
                      borderRadius: "var(--radius-xl)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    <span style={{ fontSize: "2rem", display: "block", marginBottom: "1rem" }}>
                      🔍
                    </span>
                    No articles found
                    {searchTerm && (
                      <>
                        {" "}for <strong>"{searchTerm}"</strong>
                      </>
                    )}
                    {activeCategory && (
                      <>
                        {" "}in <strong>{activeCategory}</strong>
                      </>
                    )}
                    <br />
                    <button
                      onClick={() => { setSearchTerm(""); setActiveCategory(null); }}
                      className="btn btn-outline"
                      style={{ marginTop: "1rem", fontSize: "0.85rem" }}
                    >
                      Clear filters
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* ── SIDEBAR ── */}
            <aside className="blog-sidebar" data-reveal="right">


              {/* Categories */}
              <div className="sidebar-widget">
                <h5>📂 Categories</h5>
                <ul className="category-list">
                  {categories.map((cat) => (
                    <li
                      key={cat.key}
                      onClick={() =>
                        setActiveCategory(
                          activeCategory === cat.key ? null : cat.key
                        )
                      }
                      style={{
                        cursor: "pointer",
                        background:
                          activeCategory === cat.key
                            ? "var(--surface-2)"
                            : "transparent",
                        padding: "0.6rem 0.5rem",
                        borderRadius: "var(--radius-sm)",
                        transition: "background 0.2s",
                      }}
                    >
                      <span
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.5rem",
                          fontWeight: activeCategory === cat.key ? 600 : 400,
                          color:
                            activeCategory === cat.key
                              ? "var(--text-primary)"
                              : "var(--text-secondary)",
                        }}
                      >
                        {cat.label}
                      </span>
                      <span className="category-count">{cat.count} articles</span>
                    </li>
                  ))}
                </ul>

                {activeCategory && (
                  <button
                    onClick={() => setActiveCategory(null)}
                    style={{
                      marginTop: "0.75rem",
                      fontSize: "12px",
                      color: "var(--spectrum-1)",
                      fontFamily: "var(--font-mono)",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      padding: 0,
                    }}
                  >
                    ✕ Clear filter
                  </button>
                )}
              </div>

              {/* About the Author */}
              <div className="sidebar-widget">
                <h5>👤 About the Author</h5>
                <div style={{ textAlign: "center" }}>
                  <div
                    style={{
                      width: "72px",
                      height: "72px",
                      borderRadius: "50%",
                      background: "var(--grad-cosmic)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "1.8rem",
                      fontWeight: 800,
                      color: "white",
                      margin: "0 auto 1rem",
                      fontFamily: "var(--font-display)",
                    }}
                  >
                    P
                  </div>
                  <p
                    style={{
                      fontSize: "14px",
                      margin: "0 0 1rem",
                      color: "var(--text-secondary)",
                      lineHeight: 1.6,
                    }}
                  >
                    Poornesh is a digital marketing freelancer with 3+ years of
                    experience helping brands grow across India.
                  </p>
                  <Link
                    href="/about"
                    className="btn btn-outline"
                    style={{
                      fontSize: "0.8rem",
                      padding: "0.5rem 1.25rem",
                      display: "inline-flex",
                    }}
                  >
                    Learn More
                  </Link>
                </div>
              </div>

              {/* Popular Tags */}
              <div className="sidebar-widget">
                <h5>🏷️ Popular Tags</h5>
                <div
                  style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "0.25rem" }}
                >
                  {[
                    { label: "SEO 2026", cls: "pill-red" },
                    { label: "ROAS", cls: "pill-blue" },
                    { label: "Meta Ads", cls: "pill-violet" },
                    { label: "Reels", cls: "pill-green" },
                    { label: "Branding", cls: "pill-orange" },
                    { label: "Analytics", cls: "pill-cyan" },
                    { label: "Google Ads", cls: "pill-blue" },
                    { label: "D2C", cls: "pill-red" },
                  ].map((tag) => (
                    <span
                      key={tag.label}
                      className={`pill ${tag.cls}`}
                      style={{ fontSize: "11px", cursor: "pointer" }}
                      onClick={() => setSearchTerm(tag.label)}
                    >
                      {tag.label}
                    </span>
                  ))}
                </div>
              </div>

              {/* Work With Me CTA */}
              <div
                className="sidebar-widget"
                style={{
                  background: "var(--grad-fire)",
                  border: "none",
                  color: "white",
                  textAlign: "center",
                }}
              >
                <span
                  style={{ fontSize: "2rem", display: "block", marginBottom: "0.75rem" }}
                >
                  🚀
                </span>
                <h5 style={{ color: "white", marginBottom: "0.5rem" }}>
                  Work With Me
                </h5>
                <p
                  style={{
                    fontSize: "14px",
                    color: "rgba(255,255,255,0.85)",
                    marginBottom: "1rem",
                  }}
                >
                  Ready to put these strategies to work for your brand?
                </p>
                <Link
                  href="/contact"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.4rem",
                    padding: "0.75rem 1.5rem",
                    background: "white",
                    color: "var(--spectrum-1)",
                    borderRadius: "var(--radius-full)",
                    fontWeight: 700,
                    fontSize: "0.9rem",
                    transition: "transform 0.2s",
                  }}
                >
                  Get in Touch <span>→</span>
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaSection
        labelTag="Never Miss an Insight"
        heading="Want These Strategies Applied to"
        highlight="Your Brand?"
        sub="Reading is great. But working together is better. Let's build a strategy that actually grows your business."
        primaryLabel="Start Your Project"
        primaryHref="/contact"
        secondaryLabel="See Results"
        secondaryHref="/portfolio"
      />
    </main>
  );
}
