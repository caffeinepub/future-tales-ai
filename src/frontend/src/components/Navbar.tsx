import { Link, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { BG_NAV, CYAN, MUTED, PURPLE, TEXT } from "../styles/neon";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();
  const path = router.state.location.pathname;

  const isActive = (p: string) => path === p;
  const linkStyle = (p: string): React.CSSProperties => ({
    color: isActive(p) ? CYAN : MUTED,
    textDecoration: "none",
    fontSize: 13,
    fontWeight: 600,
    letterSpacing: "0.06em",
    fontFamily: "'Orbitron', sans-serif",
    textShadow: isActive(p) ? `0 0 12px ${CYAN}` : "none",
    transition: "color 0.2s",
  });

  return (
    <>
      <style>{`
        .nav-link:hover { color: ${CYAN} !important; text-shadow: 0 0 12px ${CYAN} !important; }
        @media (max-width: 768px) { .nav-desktop { display: none !important; } .nav-hamburger { display: flex !important; } }
        @media (min-width: 769px) { .nav-hamburger { display: none !important; } }
      `}</style>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          height: 72,
          background: "rgba(7,10,18,0.85)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 32px",
        }}
      >
        {/* Brand */}
        <Link
          to="/"
          style={{
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: `linear-gradient(135deg, ${CYAN}30, ${PURPLE}30)`,
              border: `1px solid ${CYAN}50`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 16,
              boxShadow: `0 0 16px ${CYAN}40`,
              fontFamily: "'Orbitron', sans-serif",
              fontWeight: 800,
              color: CYAN,
            }}
          >
            FT
          </div>
          <span
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontWeight: 700,
              fontSize: 13,
              color: TEXT,
              letterSpacing: "0.1em",
            }}
          >
            FUTURE TALES AI
          </span>
        </Link>

        {/* Desktop nav */}
        <div
          className="nav-desktop"
          style={{ display: "flex", alignItems: "center", gap: 32 }}
        >
          {[
            ["/", "HOME"],
            ["/courses", "COURSES"],
            ["/dashboard", "DASHBOARD"],
            ["/classroom", "CLASSROOM"],
            ["/about", "ABOUT"],
          ].map(([p, label]) => (
            <Link key={p} to={p} className="nav-link" style={linkStyle(p)}>
              {label}
            </Link>
          ))}
        </div>

        {/* Auth buttons */}
        <div className="nav-desktop" style={{ display: "flex", gap: 12 }}>
          <Link to="/login" style={{ textDecoration: "none" }}>
            <button
              type="button"
              data-ocid="nav.link"
              style={{
                padding: "8px 22px",
                borderRadius: 999,
                background: "transparent",
                border: `1px solid ${CYAN}`,
                color: CYAN,
                fontSize: 12,
                fontWeight: 700,
                cursor: "pointer",
                fontFamily: "'Orbitron', sans-serif",
                letterSpacing: "0.06em",
                transition: "all 0.2s",
              }}
            >
              LOG IN
            </button>
          </Link>
          <Link to="/signup" style={{ textDecoration: "none" }}>
            <button
              type="button"
              data-ocid="nav.primary_button"
              style={{
                padding: "8px 22px",
                borderRadius: 999,
                background: "linear-gradient(135deg, #13D7FF, #2A7CFF)",
                border: "none",
                color: "#070A12",
                fontSize: 12,
                fontWeight: 700,
                cursor: "pointer",
                fontFamily: "'Orbitron', sans-serif",
                letterSpacing: "0.06em",
                boxShadow: "0 0 20px rgba(25,230,255,0.5)",
                transition: "all 0.2s",
              }}
            >
              SIGN UP
            </button>
          </Link>
        </div>

        {/* Hamburger */}
        <button
          type="button"
          className="nav-hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: "none",
            flexDirection: "column",
            gap: 5,
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 4,
          }}
        >
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={{
                width: 22,
                height: 2,
                background: CYAN,
                borderRadius: 2,
              }}
            />
          ))}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            position: "fixed",
            top: 72,
            left: 0,
            right: 0,
            zIndex: 999,
            background: "rgba(7,10,18,0.97)",
            backdropFilter: "blur(20px)",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            padding: "20px 32px 24px",
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          {[
            ["/", "HOME"],
            ["/courses", "COURSES"],
            ["/dashboard", "DASHBOARD"],
            ["/classroom", "CLASSROOM"],
            ["/about", "ABOUT"],
          ].map(([p, label]) => (
            <Link
              key={p}
              to={p}
              onClick={() => setMenuOpen(false)}
              style={{ ...linkStyle(p), fontSize: 14 }}
              className="nav-link"
            >
              {label}
            </Link>
          ))}
          <div style={{ display: "flex", gap: 12, marginTop: 4 }}>
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              style={{ flex: 1, textDecoration: "none" }}
            >
              <button
                type="button"
                style={{
                  width: "100%",
                  padding: "10px",
                  borderRadius: 999,
                  background: "transparent",
                  border: `1px solid ${CYAN}`,
                  color: CYAN,
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: "pointer",
                  fontFamily: "'Orbitron', sans-serif",
                }}
              >
                LOG IN
              </button>
            </Link>
            <Link
              to="/signup"
              onClick={() => setMenuOpen(false)}
              style={{ flex: 1, textDecoration: "none" }}
            >
              <button
                type="button"
                style={{
                  width: "100%",
                  padding: "10px",
                  borderRadius: 999,
                  background: "linear-gradient(135deg, #13D7FF, #2A7CFF)",
                  border: "none",
                  color: "#070A12",
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: "pointer",
                  fontFamily: "'Orbitron', sans-serif",
                }}
              >
                SIGN UP
              </button>
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
