import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { CYAN, MUTED, PURPLE, TEXT } from "../styles/neon";

const WELCOME_TEXTS = [
  "Welcome to Future Tales AI",
  "The Future of Learning is Here.",
  "AI Teachers. Live Classes. 50+ Languages.",
  "Your journey begins now...",
];

function WelcomeAgent({ onDismiss }: { onDismiss: () => void }) {
  const [textIndex, setTextIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [charIdx, setCharIdx] = useState(0);

  useEffect(() => {
    if (charIdx < WELCOME_TEXTS[textIndex].length) {
      const t = setTimeout(() => {
        setDisplayed((prev) => prev + WELCOME_TEXTS[textIndex][charIdx]);
        setCharIdx((c) => c + 1);
      }, 45);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      if (textIndex < WELCOME_TEXTS.length - 1) {
        setTextIndex((i) => i + 1);
        setDisplayed("");
        setCharIdx(0);
      }
    }, 1200);
    return () => clearTimeout(t);
  }, [charIdx, textIndex]);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "rgba(7,10,18,0.96)",
        backdropFilter: "blur(10px)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        animation: "fadeIn 0.8s ease forwards",
      }}
      data-ocid="landing.modal"
    >
      {/* Rings */}
      <div style={{ position: "relative", marginBottom: 48 }}>
        {[120, 160, 200].map((size, i) => (
          <div
            key={size}
            style={{
              position: "absolute",
              width: size,
              height: size,
              borderRadius: "50%",
              border: `1px solid ${i === 0 ? CYAN : i === 1 ? PURPLE : "rgba(255,255,255,0.1)"}${i === 0 ? "60" : i === 1 ? "40" : ""}`,
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              animation: `ringPulse ${2 + i * 0.5}s ease-in-out infinite ${i * 0.3}s`,
            }}
          />
        ))}
        {/* AI Avatar */}
        <div
          style={{
            width: 100,
            height: 100,
            borderRadius: "50%",
            background:
              "linear-gradient(135deg, rgba(25,230,255,0.2), rgba(178,76,255,0.2))",
            border: `2px solid ${CYAN}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 44,
            animation: "avatarFloat 4s ease-in-out infinite",
            boxShadow: `0 0 30px ${CYAN}60, 0 0 60px ${CYAN}30`,
          }}
        >
          🤖
        </div>
      </div>

      <div style={{ textAlign: "center", maxWidth: 600, padding: "0 32px" }}>
        <p
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: 11,
            letterSpacing: "0.2em",
            color: CYAN,
            margin: "0 0 20px",
            textTransform: "uppercase",
          }}
        >
          FUTURE TALES AI — WELCOME
        </p>
        <div
          style={{
            minHeight: 80,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <h2
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: "clamp(22px, 4vw, 34px)",
              fontWeight: 700,
              color: TEXT,
              margin: 0,
              lineHeight: 1.3,
              textAlign: "center",
            }}
          >
            {displayed}
            <span
              style={{
                display: "inline-block",
                width: 2,
                height: "1em",
                background: CYAN,
                marginLeft: 2,
                verticalAlign: "text-bottom",
                animation: "blink 0.8s step-end infinite",
              }}
            />
          </h2>
        </div>
        <p
          style={{
            color: MUTED,
            fontSize: 15,
            margin: "20px 0 40px",
            lineHeight: 1.7,
          }}
        >
          Experience the world's most advanced AI education platform. Learn any
          subject, in any language, from anywhere in the world.
        </p>
        <div
          style={{
            display: "flex",
            gap: 16,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <button
            type="button"
            onClick={onDismiss}
            data-ocid="landing.primary_button"
            className="btn-neon-cyan"
            style={{
              padding: "14px 36px",
              fontSize: 13,
              letterSpacing: "0.08em",
            }}
          >
            ENTER PLATFORM
          </button>
          <button
            type="button"
            onClick={onDismiss}
            data-ocid="landing.secondary_button"
            className="btn-outline-cyan"
            style={{
              padding: "14px 36px",
              fontSize: 13,
              letterSpacing: "0.06em",
            }}
          >
            SKIP INTRO
          </button>
        </div>
      </div>
    </div>
  );
}

const FEATURES = [
  {
    icon: "🤖",
    title: "AI TEACHERS",
    desc: "World-class AI instructors that adapt to your learning style and pace in real-time.",
  },
  {
    icon: "📡",
    title: "LIVE CLASSES",
    desc: "Join live interactive sessions with AI teachers and students from across the globe.",
  },
  {
    icon: "🌍",
    title: "50+ LANGUAGES",
    desc: "Real-time translation so every student learns in their own language instantly.",
  },
  {
    icon: "🏆",
    title: "GAMIFIED LEARNING",
    desc: "Earn points, badges, and certificates as you master new skills and complete courses.",
  },
];

const CATEGORIES = [
  { icon: "📐", label: "School Subjects", count: "18 courses", color: CYAN },
  {
    icon: "📋",
    label: "Competitive Exams",
    count: "12 courses",
    color: PURPLE,
  },
  { icon: "💻", label: "Programming", count: "24 courses", color: "#13D7FF" },
  { icon: "📊", label: "Business", count: "15 courses", color: "#FF4FD8" },
  {
    icon: "🎨",
    label: "Creative Skills",
    count: "10 courses",
    color: "#FFB800",
  },
  { icon: "🔐", label: "Cybersecurity", count: "8 courses", color: PURPLE },
];

const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    country: "🇮🇳 India",
    text: "Future Tales AI completely transformed how I prepare for UPSC. The AI mentor understands exactly where I need help and explains concepts in Hindi!",
    avatar: "👩‍🎓",
  },
  {
    name: "Carlos Rivera",
    country: "🇲🇽 Mexico",
    text: "I learned Python from scratch to landing my first dev job in 6 months. The AI teacher never gets tired of my questions and adapts to my level.",
    avatar: "👨‍💻",
  },
  {
    name: "Aiko Tanaka",
    country: "🇯🇵 Japan",
    text: "Learning English was always difficult for me until I found Future Tales AI. The real-time translation in live classes is absolutely magical!",
    avatar: "👩‍💼",
  },
];

const STEPS = [
  {
    num: "01",
    title: "CREATE YOUR PROFILE",
    desc: "Sign up in 60 seconds. Set your language, goals, and learning preferences.",
  },
  {
    num: "02",
    title: "JOIN AI-POWERED CLASSES",
    desc: "Browse 120+ courses taught by advanced AI teachers with real-time voice and visuals.",
  },
  {
    num: "03",
    title: "TRACK & ACHIEVE",
    desc: "Earn badges, certificates, and level up your skills with gamified progress tracking.",
  },
];

export function LandingPage() {
  const [agentVisible, setAgentVisible] = useState(true);
  const [agentDismissed, setAgentDismissed] = useState(false);
  const _navigate = useNavigate();

  const dismiss = () => {
    setAgentVisible(false);
    setAgentDismissed(true);
  };

  return (
    <div style={{ position: "relative", minHeight: "100vh" }}>
      {agentVisible && <WelcomeAgent onDismiss={dismiss} />}

      {/* HERO */}
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          padding: "100px 64px 80px",
          maxWidth: 1200,
          margin: "0 auto",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 64,
            alignItems: "center",
            width: "100%",
          }}
        >
          {/* Left */}
          <div style={{ animation: "fadeInUp 0.8s ease forwards" }}>
            <div
              style={{
                display: "inline-block",
                fontFamily: "'Orbitron', sans-serif",
                fontSize: 11,
                letterSpacing: "0.2em",
                color: CYAN,
                background: "rgba(25,230,255,0.1)",
                border: "1px solid rgba(25,230,255,0.3)",
                borderRadius: 999,
                padding: "6px 16px",
                marginBottom: 28,
                textShadow: `0 0 10px ${CYAN}`,
              }}
            >
              ⚡ THE FUTURE OF EDUCATION IS AI
            </div>

            <h1
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: "clamp(36px, 5vw, 68px)",
                fontWeight: 900,
                lineHeight: 1.05,
                margin: "0 0 24px",
                letterSpacing: "-0.01em",
                color: TEXT,
              }}
            >
              LEARN FROM
              <br />
              THE{" "}
              <span
                style={{
                  color: CYAN,
                  textShadow: `0 0 20px ${CYAN}, 0 0 40px ${CYAN}`,
                }}
              >
                FUTURE
              </span>
            </h1>

            <p
              style={{
                color: MUTED,
                fontSize: 18,
                lineHeight: 1.7,
                margin: "0 0 40px",
                maxWidth: 480,
              }}
            >
              The world's most advanced AI education platform. Master any skill
              with AI teachers, live classrooms, and personalized learning paths
              — in your language.
            </p>

            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <Link to="/signup" style={{ textDecoration: "none" }}>
                <button
                  type="button"
                  data-ocid="landing.primary_button"
                  className="btn-neon-cyan"
                  style={{
                    padding: "16px 40px",
                    fontSize: 14,
                    letterSpacing: "0.08em",
                  }}
                >
                  GET STARTED →
                </button>
              </Link>
              <Link to="/courses" style={{ textDecoration: "none" }}>
                <button
                  type="button"
                  data-ocid="landing.secondary_button"
                  className="btn-outline-cyan"
                  style={{
                    padding: "16px 40px",
                    fontSize: 14,
                    letterSpacing: "0.06em",
                  }}
                >
                  EXPLORE COURSES
                </button>
              </Link>
            </div>

            {/* Stats row */}
            <div
              style={{
                display: "flex",
                gap: 32,
                marginTop: 48,
                paddingTop: 32,
                borderTop: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              {[
                ["50K+", "Students"],
                ["120+", "Courses"],
                ["50+", "Languages"],
              ].map(([val, lbl]) => (
                <div key={lbl}>
                  <div
                    style={{
                      fontFamily: "'Orbitron', sans-serif",
                      fontSize: 22,
                      fontWeight: 800,
                      color: CYAN,
                      textShadow: `0 0 16px ${CYAN}`,
                    }}
                  >
                    {val}
                  </div>
                  <div style={{ color: MUTED, fontSize: 12, marginTop: 2 }}>
                    {lbl}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: AI Avatar */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              position: "relative",
            }}
          >
            <div
              style={{
                position: "relative",
                width: "100%",
                maxWidth: 480,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {/* Glow rings */}
              {[380, 440, 500].map((size, i) => (
                <div
                  key={size}
                  style={{
                    position: "absolute",
                    width: size,
                    height: size,
                    borderRadius: "50%",
                    border: `1px solid ${i % 2 === 0 ? CYAN : PURPLE}${i === 0 ? "30" : i === 1 ? "20" : "10"}`,
                    animation: `ringPulse ${3 + i}s ease-in-out infinite ${i * 0.5}s`,
                  }}
                />
              ))}
              <img
                src="/assets/generated/ai-hero-avatar.dim_600x700.png"
                alt="AI Teacher Avatar"
                style={{
                  width: "80%",
                  maxWidth: 360,
                  position: "relative",
                  zIndex: 1,
                  animation: "avatarFloat 4s ease-in-out infinite",
                  filter: `drop-shadow(0 0 30px ${CYAN}60) drop-shadow(0 0 60px ${PURPLE}30)`,
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats banner */}
      <div
        style={{
          background: "rgba(18,22,34,0.6)",
          borderTop: "1px solid rgba(255,255,255,0.08)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          padding: "32px 64px",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-around",
            flexWrap: "wrap",
            gap: 32,
          }}
        >
          {[
            ["50,000+", "Global Students"],
            ["120+", "AI Courses"],
            ["50+", "Languages"],
            ["500+", "AI Lessons"],
          ].map(([val, lbl]) => (
            <div key={lbl} style={{ textAlign: "center" }}>
              <div
                style={{
                  fontFamily: "'Orbitron', sans-serif",
                  fontSize: 28,
                  fontWeight: 800,
                  color: CYAN,
                  textShadow: `0 0 20px ${CYAN}`,
                }}
              >
                {val}
              </div>
              <div style={{ color: MUTED, fontSize: 13, marginTop: 4 }}>
                {lbl}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <section
        style={{ padding: "100px 64px", maxWidth: 1200, margin: "0 auto" }}
      >
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <p
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: 11,
              letterSpacing: "0.2em",
              color: CYAN,
              marginBottom: 16,
            }}
          >
            WHY FUTURE TALES AI
          </p>
          <h2
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: "clamp(28px, 4vw, 44px)",
              fontWeight: 800,
              color: TEXT,
              margin: 0,
            }}
          >
            PLATFORM HIGHLIGHTS
          </h2>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 24,
          }}
        >
          {FEATURES.map((f, i) => (
            <div
              key={f.title}
              className="glass-card"
              style={{
                padding: 32,
                transition: "all 0.3s ease",
                animation: `fadeInUp 0.6s ease ${i * 0.1}s both`,
              }}
            >
              <div style={{ fontSize: 36, marginBottom: 16 }}>{f.icon}</div>
              <h3
                style={{
                  fontFamily: "'Orbitron', sans-serif",
                  fontSize: 13,
                  letterSpacing: "0.1em",
                  color: CYAN,
                  margin: "0 0 12px",
                  textShadow: `0 0 10px ${CYAN}`,
                }}
              >
                {f.title}
              </h3>
              <p
                style={{
                  color: MUTED,
                  fontSize: 14,
                  lineHeight: 1.7,
                  margin: 0,
                }}
              >
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section
        style={{ padding: "80px 64px", background: "rgba(18,22,34,0.3)" }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <p
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: 11,
                letterSpacing: "0.2em",
                color: PURPLE,
                marginBottom: 16,
              }}
            >
              SIMPLE STEPS
            </p>
            <h2
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: "clamp(28px, 4vw, 40px)",
                fontWeight: 800,
                color: TEXT,
                margin: 0,
              }}
            >
              HOW IT WORKS
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 32,
            }}
          >
            {STEPS.map((s, i) => (
              <div
                key={s.num}
                className="glass-card"
                style={{ padding: 36, position: "relative" }}
              >
                <div
                  style={{
                    fontFamily: "'Orbitron', sans-serif",
                    fontSize: 48,
                    fontWeight: 900,
                    color:
                      i % 2 === 0
                        ? "rgba(25,230,255,0.15)"
                        : "rgba(178,76,255,0.15)",
                    position: "absolute",
                    top: 20,
                    right: 24,
                    lineHeight: 1,
                  }}
                >
                  {s.num}
                </div>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: "50%",
                    background:
                      i % 2 === 0
                        ? "rgba(25,230,255,0.1)"
                        : "rgba(178,76,255,0.1)",
                    border: `1px solid ${i % 2 === 0 ? CYAN : PURPLE}40`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "'Orbitron', sans-serif",
                    fontSize: 15,
                    fontWeight: 800,
                    color: i % 2 === 0 ? CYAN : PURPLE,
                    marginBottom: 20,
                  }}
                >
                  {s.num}
                </div>
                <h3
                  style={{
                    fontFamily: "'Orbitron', sans-serif",
                    fontSize: 13,
                    letterSpacing: "0.08em",
                    color: TEXT,
                    margin: "0 0 12px",
                  }}
                >
                  {s.title}
                </h3>
                <p
                  style={{
                    color: MUTED,
                    fontSize: 14,
                    lineHeight: 1.7,
                    margin: 0,
                  }}
                >
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Course Categories */}
      <section
        style={{ padding: "100px 64px", maxWidth: 1200, margin: "0 auto" }}
      >
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <p
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: 11,
              letterSpacing: "0.2em",
              color: CYAN,
              marginBottom: 16,
            }}
          >
            EXPLORE
          </p>
          <h2
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: "clamp(28px, 4vw, 40px)",
              fontWeight: 800,
              color: TEXT,
              margin: 0,
            }}
          >
            COURSE CATEGORIES
          </h2>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: 20,
          }}
        >
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.label}
              to="/courses"
              style={{ textDecoration: "none" }}
            >
              <div
                className="glass-card"
                style={{
                  padding: "28px 20px",
                  textAlign: "center",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  borderColor: `${cat.color}20`,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    `${cat.color}50`;
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    `0 0 24px ${cat.color}20`;
                  (e.currentTarget as HTMLElement).style.transform =
                    "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    `${cat.color}20`;
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                  (e.currentTarget as HTMLElement).style.transform =
                    "translateY(0)";
                }}
              >
                <div style={{ fontSize: 32, marginBottom: 12 }}>{cat.icon}</div>
                <div
                  style={{
                    fontFamily: "'Orbitron', sans-serif",
                    fontSize: 11,
                    letterSpacing: "0.06em",
                    color: cat.color,
                    marginBottom: 6,
                  }}
                >
                  {cat.label}
                </div>
                <div style={{ color: MUTED, fontSize: 12 }}>{cat.count}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section
        style={{ padding: "80px 64px", background: "rgba(18,22,34,0.3)" }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <p
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: 11,
                letterSpacing: "0.2em",
                color: PURPLE,
                marginBottom: 16,
              }}
            >
              STUDENT VOICES
            </p>
            <h2
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: "clamp(26px, 3.5vw, 38px)",
                fontWeight: 800,
                color: TEXT,
                margin: 0,
              }}
            >
              WHAT OUR STUDENTS SAY
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 24,
            }}
          >
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="glass-card" style={{ padding: 32 }}>
                <p
                  style={{
                    color: TEXT,
                    fontSize: 15,
                    lineHeight: 1.8,
                    margin: "0 0 24px",
                    fontStyle: "italic",
                  }}
                >
                  "{t.text}"
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      background: `linear-gradient(135deg, ${CYAN}20, ${PURPLE}20)`,
                      border: `1px solid ${CYAN}40`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 20,
                    }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <div style={{ color: TEXT, fontWeight: 600, fontSize: 14 }}>
                      {t.name}
                    </div>
                    <div style={{ color: MUTED, fontSize: 12 }}>
                      {t.country}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{ padding: "80px 64px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
          <div
            className="glass-card"
            style={{
              padding: "64px 48px",
              background:
                "linear-gradient(135deg, rgba(25,230,255,0.08), rgba(178,76,255,0.08))",
              borderColor: `${CYAN}30`,
              boxShadow:
                "0 0 60px rgba(25,230,255,0.1), 0 0 120px rgba(178,76,255,0.05)",
            }}
          >
            <h2
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: "clamp(24px, 3.5vw, 40px)",
                fontWeight: 800,
                color: TEXT,
                margin: "0 0 16px",
              }}
            >
              START YOUR JOURNEY TODAY
            </h2>
            <p
              style={{
                color: MUTED,
                fontSize: 16,
                margin: "0 0 40px",
                lineHeight: 1.7,
              }}
            >
              Join 50,000+ students who are already learning the future with AI
              teachers.
            </p>
            <div
              style={{
                display: "flex",
                gap: 16,
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <Link to="/signup" style={{ textDecoration: "none" }}>
                <button
                  type="button"
                  className="btn-neon-cyan"
                  data-ocid="landing.primary_button"
                  style={{ padding: "16px 48px", fontSize: 14 }}
                >
                  GET STARTED FREE
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Replay agent button */}
      {agentDismissed && (
        <button
          type="button"
          onClick={() => {
            setAgentVisible(true);
            setAgentDismissed(false);
          }}
          style={{
            position: "fixed",
            bottom: 32,
            right: 32,
            zIndex: 500,
            width: 52,
            height: 52,
            borderRadius: "50%",
            background: `linear-gradient(135deg, ${CYAN}20, ${PURPLE}20)`,
            border: `1px solid ${CYAN}`,
            color: CYAN,
            fontSize: 20,
            cursor: "pointer",
            boxShadow: `0 0 20px ${CYAN}40`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          title="Replay Welcome Agent"
        >
          🤖
        </button>
      )}
    </div>
  );
}
