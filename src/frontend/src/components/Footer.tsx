import { Link } from "@tanstack/react-router";
import { CYAN, MUTED, PURPLE } from "../styles/neon";

export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  const col = (title: string, links: { label: string; to: string }[]) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <h4
        style={{
          fontFamily: "'Orbitron', sans-serif",
          fontSize: 11,
          letterSpacing: "0.1em",
          color: CYAN,
          margin: 0,
          textTransform: "uppercase",
          textShadow: `0 0 10px ${CYAN}`,
        }}
      >
        {title}
      </h4>
      {links.map((l) => (
        <Link
          key={l.to}
          to={l.to}
          style={{
            color: MUTED,
            textDecoration: "none",
            fontSize: 13,
            transition: "color 0.2s",
          }}
          className="footer-link"
        >
          {l.label}
        </Link>
      ))}
    </div>
  );

  return (
    <>
      <style>{`.footer-link:hover { color: ${CYAN} !important; }`}</style>
      <footer
        style={{
          background: "rgba(7,10,18,0.95)",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          padding: "60px 64px 32px",
          marginTop: "auto",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
              gap: 48,
              marginBottom: 48,
            }}
          >
            {/* Brand col */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    background: `linear-gradient(135deg, ${CYAN}30, ${PURPLE}30)`,
                    border: `1px solid ${CYAN}50`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "'Orbitron', sans-serif",
                    fontWeight: 800,
                    fontSize: 14,
                    color: CYAN,
                    boxShadow: `0 0 16px ${CYAN}40`,
                  }}
                >
                  FT
                </div>
                <span
                  style={{
                    fontFamily: "'Orbitron', sans-serif",
                    fontWeight: 700,
                    fontSize: 11,
                    color: "#E9EEF7",
                    letterSpacing: "0.08em",
                  }}
                >
                  FUTURE TALES AI
                </span>
              </div>
              <p
                style={{
                  color: MUTED,
                  fontSize: 13,
                  lineHeight: 1.7,
                  maxWidth: 200,
                  margin: 0,
                }}
              >
                The future of AI-powered education, available to everyone,
                everywhere.
              </p>
            </div>

            {col("QUICK LINKS", [
              { label: "Home", to: "/" },
              { label: "Courses", to: "/courses" },
              { label: "Dashboard", to: "/dashboard" },
              { label: "Live Classroom", to: "/classroom" },
            ])}
            {col("RESOURCES", [
              { label: "Recorded Lessons", to: "/lessons" },
              { label: "Gamification", to: "/gamification" },
              { label: "About Us", to: "/about" },
              { label: "Privacy Policy", to: "/privacy" },
            ])}
            {col("CONTACT", [
              { label: "Contact Us", to: "/contact" },
              { label: "support@futuretalesai.com", to: "/contact" },
              { label: "+1 (800) 555-0199", to: "/contact" },
            ])}
          </div>

          <div
            style={{
              borderTop: "1px solid rgba(255,255,255,0.06)",
              paddingTop: 24,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            <p style={{ color: MUTED, fontSize: 12, margin: 0 }}>
              © {year}. Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: CYAN, textDecoration: "none" }}
              >
                caffeine.ai
              </a>
            </p>
            <p style={{ color: MUTED, fontSize: 12, margin: 0 }}>
              All rights reserved. Future Tales AI {year}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
