import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  CYAN,
  MUTED,
  PURPLE,
  TEXT,
  glassCard,
  neonInput,
} from "../styles/neon";

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [focusField, setFocusField] = useState<string | null>(null);

  const inputStyle = (field: string): React.CSSProperties => ({
    ...neonInput,
    borderColor: focusField === field ? CYAN : "rgba(255,255,255,0.15)",
    boxShadow: focusField === field ? "0 0 12px rgba(25,230,255,0.3)" : "none",
  });

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 24px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 460,
          animation: "fadeInUp 0.7s ease forwards",
        }}
      >
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              margin: "0 auto 16px",
              background: `linear-gradient(135deg, ${CYAN}25, ${PURPLE}25)`,
              border: `1px solid ${CYAN}50`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              boxShadow: `0 0 24px ${CYAN}40`,
            }}
          >
            🤖
          </div>
          <p
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: 11,
              letterSpacing: "0.2em",
              color: CYAN,
              margin: 0,
              textShadow: `0 0 10px ${CYAN}`,
            }}
          >
            FUTURE TALES AI
          </p>
        </div>

        <div style={{ ...glassCard, padding: 40 }} data-ocid="login.panel">
          <h2
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: 24,
              fontWeight: 700,
              color: TEXT,
              margin: "0 0 8px",
              letterSpacing: "0.02em",
            }}
          >
            WELCOME BACK
          </h2>
          <p style={{ color: MUTED, fontSize: 14, margin: "0 0 32px" }}>
            Sign in to continue your learning journey
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <div
                style={{
                  color: MUTED,
                  fontSize: 12,
                  letterSpacing: "0.06em",
                  display: "block",
                  marginBottom: 8,
                  fontFamily: "'Orbitron', sans-serif",
                }}
              >
                EMAIL
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setFocusField("email")}
                onBlur={() => setFocusField(null)}
                placeholder="your@email.com"
                style={inputStyle("email")}
                data-ocid="login.input"
              />
            </div>
            <div>
              <div
                style={{
                  color: MUTED,
                  fontSize: 12,
                  letterSpacing: "0.06em",
                  display: "block",
                  marginBottom: 8,
                  fontFamily: "'Orbitron', sans-serif",
                }}
              >
                PASSWORD
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setFocusField("password")}
                onBlur={() => setFocusField(null)}
                placeholder="••••••••"
                style={inputStyle("password")}
                data-ocid="login.input"
              />
            </div>

            <div style={{ textAlign: "right" }}>
              <button
                type="button"
                style={{
                  background: "none",
                  border: "none",
                  color: CYAN,
                  fontSize: 13,
                  cursor: "pointer",
                  fontFamily: "inherit",
                }}
              >
                Forgot password?
              </button>
            </div>

            <button
              type="button"
              onClick={() => navigate({ to: "/dashboard" })}
              data-ocid="login.submit_button"
              className="btn-neon-cyan"
              style={{ padding: "15px 24px", fontSize: 14, marginTop: 8 }}
            >
              LOG IN
            </button>
          </div>

          <p
            style={{
              textAlign: "center",
              color: MUTED,
              fontSize: 14,
              margin: "24px 0 0",
            }}
          >
            Don't have an account?{" "}
            <Link
              to="/signup"
              style={{ color: CYAN, textDecoration: "none", fontWeight: 600 }}
              data-ocid="signup.link"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
