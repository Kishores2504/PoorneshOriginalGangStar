import Link from "next/link";
import { Metadata } from "next";
import NotFoundLinks from "@/components/NotFoundLinks";

export const metadata: Metadata = {
  title: "404 — Page Not Found | Poornesh",
  description:
    "Oops! The page you're looking for doesn't exist. Head back to Poornesh's portfolio website.",
};

export default function NotFound() {
  return (
    <div className="error-page mesh-bg" style={{ paddingTop: "80px" }}>
      <div
        className="orb orb-1"
        style={{ top: "10%", right: "10%", opacity: 0.2 }}
      />
      <div
        className="orb orb-2"
        style={{ bottom: "10%", left: "10%", opacity: 0.15 }}
      />

      <div
        className="container text-center"
        style={{ position: "relative", zIndex: 2 }}
      >
        {/* Giant gradient 404 */}
        <div className="error-num" aria-hidden="true">
          404
        </div>

        <h1
          style={{
            fontSize: "clamp(28px, 5vw, 48px)",
            marginBottom: "1rem",
            marginTop: "0.5rem",
          }}
        >
          Oops! Page Not Found
        </h1>

        <p
          style={{
            maxWidth: "480px",
            margin: "0 auto 2.5rem",
            fontSize: "18px",
            color: "var(--text-secondary)",
          }}
        >
          Looks like this page went on a digital detox. Let's get you back to
          somewhere useful.
        </p>

        {/* Primary action buttons */}
        <div
          style={{
            display: "flex",
            gap: "1rem",
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: "4rem",
          }}
        >
          <Link href="/" className="btn btn-primary btn-magnetic">
            Back to Home <span className="arrow">→</span>
          </Link>
          <Link href="/services" className="btn btn-outline btn-magnetic">
            View Services
          </Link>
          <Link href="/contact" className="btn btn-ghost btn-magnetic">
            Contact Me
          </Link>
        </div>

        {/* Interactive quick-links (client component) */}
        <NotFoundLinks />
      </div>
    </div>
  );
}
