"use client";

import { useState } from "react";
import Link from "next/link";
import CtaSection from "@/components/CtaSection";

const projects = [
  {
    id: 1,
    category: "seo",
    title: "SkinCare Brand SEO",
    // Natural skincare — woman applying moisturiser, clean soft light
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&h=560&fit=crop&crop=center&q=90",
    description: "340% organic traffic growth in 4 months through technical SEO, content strategy, and link building.",
    result: "↑ 340% Organic Traffic · 4 Months",
    pillLabel: "SEO",
    pillClass: "pill-red",
  },
  {
    id: 2,
    category: "seo",
    title: "Restaurant Local SEO",
    // Beautiful plated dish on wooden table, warm bokeh
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=560&fit=crop&crop=center&q=90",
    description: "Local SEO domination — ranked #1 for 23 target keywords in Bangalore within 3 months.",
    result: "Ranked #1 for 23 Keywords · Bangalore",
    pillLabel: "SEO",
    pillClass: "pill-red",
  },
  {
    id: 3,
    category: "seo",
    title: "Fashion E-Commerce SEO",
    // Boutique clothing rack, stylish fashion display
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=560&fit=crop&crop=center&q=90",
    description: "E-commerce SEO that drove ₹5L/month in organic revenue for a fashion brand.",
    result: "₹5L/Month Organic Revenue",
    pillLabel: "SEO",
    pillClass: "pill-red",
  },
  {
    id: 4,
    category: "ads",
    title: "Real Estate Google Ads",
    // Aerial view of a residential layout — roads, street lights, plotted sites
    image: "https://images.unsplash.com/photo-1448630360428-65456885c650?w=800&h=560&fit=crop&crop=center&q=90",
    description: "₹2.8L revenue from ₹40K spend — 7x ROAS Google Ads campaign for real estate developer.",
    result: "7x ROAS · ₹2.8L Revenue from ₹40K",
    pillLabel: "Google Ads",
    pillClass: "pill-blue",
  },
  {
    id: 5,
    category: "ads",
    title: "D2C Beauty Meta Ads",
    // Neat arrangement of lipstick, mascara, perfume on white surface
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&h=560&fit=crop&crop=center&q=90",
    description: "4.2x ROAS Meta Ads campaign for D2C beauty brand — scaled from ₹20K to ₹1.5L/month.",
    result: "4.2x ROAS · Scaled 7.5x in 3 Months",
    pillLabel: "Meta Ads",
    pillClass: "pill-blue",
  },
  {
    id: 6,
    category: "design",
    title: "Brand Identity Design",
    // Clean branding stationery — business cards, notebook, pen on desk
    image: "https://images.unsplash.com/photo-1493421419110-74f4e85ba126?w=800&h=560&fit=crop&crop=center&q=90",
    description: "Complete brand identity redesign — logo, colours, typography, and full brand guidelines.",
    result: "Complete Visual Identity System",
    pillLabel: "Branding",
    pillClass: "pill-violet",
  },
  {
    id: 7,
    category: "design brand",
    title: "Spice Route Restaurant Brand",
    // Rich colourful Indian spices in bowls — warm and vibrant
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800&h=560&fit=crop&crop=center&q=90",
    description: "Logo and brand identity for a premium restaurant chain — warm, sophisticated, memorable.",
    result: "Logo + Full Brand Identity",
    pillLabel: "Logo Design",
    pillClass: "pill-orange",
  },
  {
    id: 8,
    category: "video",
    title: "Yoga Studio Reels Campaign",
    // Bright yoga studio, woman in pose, natural light
    image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800&h=560&fit=crop&crop=center&q=90",
    description: "12 viral reels, 2.3M combined views for a yoga studio's Instagram growth campaign.",
    result: "12 Viral Reels · 2.3M Views",
    pillLabel: "Video",
    pillClass: "pill-green",
  },
  {
    id: 10,
    category: "social",
    title: "Bakery Instagram Growth",
    // Fresh baked pastries and bread arranged beautifully
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&h=560&fit=crop&crop=center&q=90",
    description: "Grew a bakery's Instagram from 200 to 12,000 followers in 6 months with zero paid promotion.",
    result: "200 → 12,000 Followers · 6 Months",
    pillLabel: "Social Media",
    pillClass: "pill-orange",
  },
  {
    id: 11,
    category: "social brand",
    title: "FitLife Social Management",
    // Person doing a clean barbell squat in a bright, modern gym
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=560&fit=crop&crop=center&q=90",
    description: "Full social media management for a fitness brand — content, engagement, and growth strategy.",
    result: "3x Engagement · 8K New Followers",
    pillLabel: "Social Media",
    pillClass: "pill-blue",
  },
  {
    id: 12,
    category: "ads social",
    title: "Jewellery Shop",
    // Traditional Indian gold jewellery — ornate necklace with ruby and emerald stones closeup
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&h=560&fit=crop&crop=center&q=90",
    description: "Integrated campaign — social content + Meta Ads for a jewellery shop launch. 500+ orders in Month 1.",
    result: "500+ Orders · Month 1",
    pillLabel: "Integrated",
    pillClass: "pill-violet",
  },
  {
    id: 13,
    category: "ads social",
    title: "Photography Studio",
    // Behind-the-scenes studio shoot — softbox lights, white backdrop, camera on tripod
    image: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=800&h=560&fit=crop&crop=center&q=90",
    description: "Social media + Meta Ads for a photography studio — fully booked calendar within 3 weeks of launch.",
    result: "Fully Booked · 3 Weeks After Launch",
    pillLabel: "Social Ads",
    pillClass: "pill-orange",
  },
];

export default function Portfolio() {
  const [filter, setFilter] = useState("all");

  const filteredProjects = projects.filter((project) =>
    filter === "all" ? true : project.category.includes(filter)
  );

  return (
    <main>
      {/* HERO */}
      <section className="portfolio-hero">
        <div
          className="orb orb-1"
          style={{ top: "-10%", right: "-5%", opacity: "0.25" }}
        ></div>
        <div className="container">
          <div className="text-center" data-reveal="true">
            <span className="label-tag">Proof of Work</span>
            <h1>
              Results That <span className="gradient-heading">Speak</span>
            </h1>
            <p style={{ maxWidth: "560px", margin: "1rem auto 0", fontSize: "18px" }}>
              30+ projects delivered. 30+ happy clients. Real numbers, real impact.
            </p>
          </div>
        </div>
      </section>

      {/* FILTER + GRID */}
      <section className="section-padding">
        <div className="container">
          <div className="filter-bar" id="filterBar" data-reveal="true">
            {[
              { id: "all", label: "All Work" },
              { id: "seo", label: "SEO" },
              { id: "ads", label: "Paid Ads" },
              { id: "design", label: "Design" },
              { id: "video", label: "Video" },
              { id: "social", label: "Social Media" },
              { id: "brand", label: "Branding" },
            ].map((f) => (
              <button
                key={f.id}
                className={`filter-pill ${filter === f.id ? "active" : ""}`}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="portfolio-grid" id="portfolioGrid" data-reveal="true">
            {filteredProjects.map((project) => (
              <div key={project.id} className="portfolio-item project-card">
                <div className="project-visual">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-visual-img"
                  />
                  <div className="project-overlay">
                    <p>{project.description}</p>
                    <Link
                      href="/contact"
                      className="btn btn-primary"
                      style={{ fontSize: "0.85rem", padding: "0.6rem 1.5rem" }}
                    >
                      Discuss Similar Project
                    </Link>
                  </div>
                </div>
                <div className="project-info">
                  <span className={`pill ${project.pillClass}`} style={{ marginBottom: "0.5rem" }}>
                    {project.pillLabel}
                  </span>
                  <h4>{project.title}</h4>
                  <p className="project-result">{project.result}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section
        className="section-padding"
        style={{ background: "var(--surface-2)" }}
      >
        <div className="container">
          <div className="grid-4" data-reveal="true">
            <div className="stat-card">
              <div className="stat-icon-wrap">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
              </div>
              <div className="stat-number grad-fire" data-count="30" data-suffix="+">0+</div>
              <div className="stat-label">Projects Delivered</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon-wrap">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
              </div>
              <div className="stat-number grad-ocean" data-count="10" data-suffix="+">0+</div>
              <div className="stat-label">Active Projects</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon-wrap">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              </div>
              <div className="stat-number grad-cosmic" data-count="30" data-suffix="+">0+</div>
              <div className="stat-label">Happy Clients</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon-wrap">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              </div>
              <div className="stat-number grad-forest" data-count="3" data-suffix="+">0+</div>
              <div className="stat-label">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaSection
        labelTag="Your Brand Next"
        heading="Want Results Like"
        highlight="These?"
        sub="Let's discuss your brand and build a strategy that delivers measurable growth — real numbers, not empty promises."
        primaryLabel="Start Your Project"
        primaryHref="/contact"
        secondaryLabel="View All Work"
        secondaryHref="/portfolio"
      />
    </main>
  );
}
