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

const COUNTRIES = [
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Germany",
  "France",
  "India",
  "Japan",
  "Brazil",
  "Mexico",
  "Spain",
  "Italy",
  "China",
  "South Korea",
  "UAE",
  "Russia",
  "Nigeria",
  "South Africa",
  "Indonesia",
  "Turkey",
];
const LANGUAGES = [
  "English",
  "Spanish",
  "French",
  "German",
  "Japanese",
  "Chinese (Mandarin)",
  "Portuguese",
  "Arabic",
  "Korean",
  "Italian",
  "Russian",
  "Hindi",
  "Dutch",
  "Turkish",
  "Polish",
  "Bengali",
  "Swahili",
  "Vietnamese",
  "Thai",
  "Indonesian",
];

export function SignUpPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    country: "",
    language: "",
  });
  const [focusField, setFocusField] = useState<string | null>(null);

  const inputStyle = (field: string): React.CSSProperties => ({
    ...neonInput,
    borderColor: focusField === field ? CYAN : "rgba(255,255,255,0.15)",
    boxShadow: focusField === field ? "0 0 12px rgba(25,230,255,0.3)" : "none",
  });

  const set =
    (k: string) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm((prev) => ({ ...prev, [k]: e.target.value }));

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
          maxWidth: 480,
          animation: "fadeInUp 0.7s ease forwards",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              margin: "0 auto 16px",
              background: `linear-gradient(135deg, ${PURPLE}25, ${CYAN}25)`,
              border: `1px solid ${PURPLE}50`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              boxShadow: `0 0 24px ${PURPLE}40`,
            }}
          >
            🚀
          </div>
          <p
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: 11,
              letterSpacing: "0.2em",
              color: PURPLE,
              margin: 0,
              textShadow: `0 0 10px ${PURPLE}`,
            }}
          >
            FUTURE TALES AI
          </p>
        </div>

        <div style={{ ...glassCard, padding: 40 }} data-ocid="signup.panel">
          <h2
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: 24,
              fontWeight: 700,
              color: TEXT,
              margin: "0 0 8px",
            }}
          >
            CREATE ACCOUNT
          </h2>
          <p style={{ color: MUTED, fontSize: 14, margin: "0 0 32px" }}>
            Begin your AI-powered learning journey
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              {
                k: "name",
                label: "FULL NAME",
                type: "text",
                placeholder: "John Doe",
              },
              {
                k: "email",
                label: "EMAIL",
                type: "email",
                placeholder: "your@email.com",
              },
              {
                k: "password",
                label: "PASSWORD",
                type: "password",
                placeholder: "••••••••",
              },
            ].map((f) => (
              <div key={f.k}>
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
                  {f.label}
                </div>
                <input
                  type={f.type}
                  value={form[f.k as keyof typeof form]}
                  onChange={set(f.k)}
                  onFocus={() => setFocusField(f.k)}
                  onBlur={() => setFocusField(null)}
                  placeholder={f.placeholder}
                  style={inputStyle(f.k)}
                  data-ocid="signup.input"
                />
              </div>
            ))}

            {[
              { k: "country", label: "COUNTRY", opts: COUNTRIES },
              { k: "language", label: "PREFERRED LANGUAGE", opts: LANGUAGES },
            ].map((f) => (
              <div key={f.k}>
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
                  {f.label}
                </div>
                <select
                  value={form[f.k as keyof typeof form]}
                  onChange={set(f.k)}
                  onFocus={() => setFocusField(f.k)}
                  onBlur={() => setFocusField(null)}
                  style={{ ...inputStyle(f.k), appearance: "none" as const }}
                  data-ocid="signup.select"
                >
                  <option value="" disabled>
                    Select{" "}
                    {f.k === "country" ? "your country" : "your language"}
                  </option>
                  {f.opts.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </div>
            ))}

            <button
              type="button"
              onClick={() => navigate({ to: "/dashboard" })}
              data-ocid="signup.submit_button"
              className="btn-neon-cyan"
              style={{
                padding: "15px 24px",
                fontSize: 14,
                marginTop: 8,
                background: `linear-gradient(135deg, ${PURPLE}, #B24CFF)`,
                boxShadow: `0 0 20px ${PURPLE}50`,
              }}
            >
              CREATE ACCOUNT →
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
            Already have an account?{" "}
            <Link
              to="/login"
              style={{ color: CYAN, textDecoration: "none", fontWeight: 600 }}
              data-ocid="login.link"
            >
              Log In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
