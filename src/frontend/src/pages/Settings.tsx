import { useState } from "react";
import { toast } from "sonner";
import {
  CYAN,
  MUTED,
  PURPLE,
  TEXT,
  glassCard,
  neonInput,
} from "../styles/neon";

const LANGS = [
  "English",
  "Spanish",
  "French",
  "German",
  "Japanese",
  "Chinese (Mandarin)",
  "Portuguese",
  "Arabic",
  "Korean",
  "Hindi",
];
const COUNTRIES = [
  "United States",
  "United Kingdom",
  "India",
  "Germany",
  "Japan",
  "Brazil",
  "Australia",
  "Canada",
  "France",
  "South Korea",
];

export function SettingsPage() {
  const [tab, setTab] = useState("profile");
  const [profile, setProfile] = useState({
    name: "Alex Johnson",
    email: "alex@example.com",
    country: "United States",
  });
  const [langs, setLangs] = useState({
    interface: "English",
    learning: "Spanish",
  });
  const [pwd, setPwd] = useState({ current: "", newPwd: "", confirm: "" });
  const [focus, setFocus] = useState<string | null>(null);

  const inp = (field: string): React.CSSProperties => ({
    ...neonInput,
    borderColor: focus === field ? CYAN : "rgba(255,255,255,0.15)",
    boxShadow: focus === field ? "0 0 12px rgba(25,230,255,0.3)" : "none",
  });

  const saveProfile = () => toast.success("Profile updated successfully!");
  const saveLang = () => toast.success("Language preferences saved!");
  const savePwd = () => {
    if (pwd.newPwd !== pwd.confirm) {
      toast.error("Passwords do not match!");
      return;
    }
    if (pwd.newPwd.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }
    toast.success("Password changed successfully!");
    setPwd({ current: "", newPwd: "", confirm: "" });
  };

  const tabs = [
    { id: "profile", label: "PROFILE" },
    { id: "language", label: "LANGUAGE" },
    { id: "security", label: "SECURITY" },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "100px 48px 80px",
        maxWidth: 900,
        margin: "0 auto",
      }}
    >
      <div style={{ marginBottom: 40 }}>
        <p
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: 11,
            letterSpacing: "0.2em",
            color: CYAN,
            marginBottom: 12,
          }}
        >
          ACCOUNT
        </p>
        <h1
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: "clamp(28px, 4vw, 44px)",
            fontWeight: 800,
            color: TEXT,
            margin: 0,
          }}
        >
          SETTINGS
        </h1>
      </div>

      {/* Tabs */}
      <div
        style={{
          display: "flex",
          gap: 4,
          marginBottom: 32,
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            data-ocid={"settings.tab"}
            style={{
              padding: "12px 24px",
              background: "none",
              border: "none",
              cursor: "pointer",
              fontFamily: "'Orbitron', sans-serif",
              fontSize: 11,
              letterSpacing: "0.08em",
              color: tab === t.id ? CYAN : MUTED,
              borderBottom:
                tab === t.id ? `2px solid ${CYAN}` : "2px solid transparent",
              transition: "all 0.2s",
              marginBottom: -1,
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Profile */}
      {tab === "profile" && (
        <div
          style={{
            ...glassCard,
            padding: 40,
            animation: "fadeInUp 0.5s ease forwards",
          }}
          data-ocid="settings.panel"
        >
          <h2
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: 13,
              color: CYAN,
              margin: "0 0 32px",
              letterSpacing: "0.1em",
            }}
          >
            PROFILE SETTINGS
          </h2>

          {/* Avatar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 24,
              marginBottom: 32,
            }}
          >
            <div
              style={{
                width: 80,
                height: 80,
                borderRadius: "50%",
                background: `linear-gradient(135deg, ${CYAN}25, ${PURPLE}25)`,
                border: `2px solid ${CYAN}50`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 36,
                boxShadow: `0 0 20px ${CYAN}30`,
              }}
            >
              👨‍💻
            </div>
            <div>
              <button
                type="button"
                data-ocid="settings.upload_button"
                style={{
                  padding: "10px 20px",
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  borderRadius: 8,
                  color: TEXT,
                  fontSize: 13,
                  cursor: "pointer",
                  fontFamily: "inherit",
                  transition: "all 0.2s",
                }}
              >
                📷 Change Photo
              </button>
              <p style={{ color: MUTED, fontSize: 12, margin: "8px 0 0" }}>
                JPG, PNG or GIF. Max 5MB.
              </p>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {[
              { k: "name", label: "FULL NAME", type: "text" },
              { k: "email", label: "EMAIL ADDRESS", type: "email" },
            ].map((f) => (
              <div key={f.k}>
                <div
                  style={{
                    color: MUTED,
                    fontSize: 11,
                    letterSpacing: "0.08em",
                    display: "block",
                    marginBottom: 8,
                    fontFamily: "'Orbitron', sans-serif",
                  }}
                >
                  {f.label}
                </div>
                <input
                  type={f.type}
                  value={profile[f.k as keyof typeof profile]}
                  onChange={(e) =>
                    setProfile((prev) => ({ ...prev, [f.k]: e.target.value }))
                  }
                  onFocus={() => setFocus(f.k)}
                  onBlur={() => setFocus(null)}
                  style={inp(f.k)}
                  data-ocid="settings.input"
                />
              </div>
            ))}
            <div>
              <div
                style={{
                  color: MUTED,
                  fontSize: 11,
                  letterSpacing: "0.08em",
                  display: "block",
                  marginBottom: 8,
                  fontFamily: "'Orbitron', sans-serif",
                }}
              >
                COUNTRY
              </div>
              <select
                value={profile.country}
                onChange={(e) =>
                  setProfile((prev) => ({ ...prev, country: e.target.value }))
                }
                style={{ ...inp("country"), appearance: "none" as const }}
                data-ocid="settings.select"
              >
                {COUNTRIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={saveProfile}
              data-ocid="settings.save_button"
              className="btn-neon-cyan"
              style={{
                padding: "14px 32px",
                fontSize: 13,
                alignSelf: "flex-start",
              }}
            >
              SAVE CHANGES
            </button>
          </div>
        </div>
      )}

      {/* Language */}
      {tab === "language" && (
        <div
          style={{
            ...glassCard,
            padding: 40,
            animation: "fadeInUp 0.5s ease forwards",
          }}
        >
          <h2
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: 13,
              color: PURPLE,
              margin: "0 0 32px",
              letterSpacing: "0.1em",
            }}
          >
            LANGUAGE SETTINGS
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {[
              {
                k: "interface",
                label: "INTERFACE LANGUAGE",
                desc: "Controls the language of menus and buttons",
              },
              {
                k: "learning",
                label: "PREFERRED LEARNING LANGUAGE",
                desc: "AI teacher and subtitles will use this language",
              },
            ].map((f) => (
              <div key={f.k}>
                <div
                  style={{
                    color: MUTED,
                    fontSize: 11,
                    letterSpacing: "0.08em",
                    display: "block",
                    marginBottom: 4,
                    fontFamily: "'Orbitron', sans-serif",
                  }}
                >
                  {f.label}
                </div>
                <p style={{ color: MUTED, fontSize: 12, margin: "0 0 10px" }}>
                  {f.desc}
                </p>
                <select
                  value={langs[f.k as keyof typeof langs]}
                  onChange={(e) =>
                    setLangs((prev) => ({ ...prev, [f.k]: e.target.value }))
                  }
                  style={{ ...neonInput, appearance: "none" as const }}
                  data-ocid="settings.select"
                >
                  {LANGS.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </div>
            ))}
            <button
              type="button"
              onClick={saveLang}
              data-ocid="settings.save_button"
              className="btn-neon-cyan"
              style={{
                padding: "14px 32px",
                fontSize: 13,
                alignSelf: "flex-start",
              }}
            >
              SAVE LANGUAGE PREFERENCES
            </button>
          </div>
        </div>
      )}

      {/* Security */}
      {tab === "security" && (
        <div
          style={{
            ...glassCard,
            padding: 40,
            animation: "fadeInUp 0.5s ease forwards",
          }}
        >
          <h2
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: 13,
              color: MAGENTA,
              margin: "0 0 32px",
              letterSpacing: "0.1em",
            }}
          >
            SECURITY SETTINGS
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {[
              {
                k: "current",
                label: "CURRENT PASSWORD",
                placeholder: "Enter current password",
              },
              {
                k: "newPwd",
                label: "NEW PASSWORD",
                placeholder: "Min. 8 characters",
              },
              {
                k: "confirm",
                label: "CONFIRM NEW PASSWORD",
                placeholder: "Repeat new password",
              },
            ].map((f) => (
              <div key={f.k}>
                <div
                  style={{
                    color: MUTED,
                    fontSize: 11,
                    letterSpacing: "0.08em",
                    display: "block",
                    marginBottom: 8,
                    fontFamily: "'Orbitron', sans-serif",
                  }}
                >
                  {f.label}
                </div>
                <input
                  type="password"
                  value={pwd[f.k as keyof typeof pwd]}
                  onChange={(e) =>
                    setPwd((prev) => ({ ...prev, [f.k]: e.target.value }))
                  }
                  onFocus={() => setFocus(f.k)}
                  onBlur={() => setFocus(null)}
                  placeholder={f.placeholder}
                  style={inp(f.k)}
                  data-ocid="settings.input"
                />
              </div>
            ))}
            <button
              type="button"
              onClick={savePwd}
              data-ocid="settings.save_button"
              className="btn-neon-cyan"
              style={{
                padding: "14px 32px",
                fontSize: 13,
                alignSelf: "flex-start",
              }}
            >
              CHANGE PASSWORD
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const MAGENTA = "#FF4FD8";
