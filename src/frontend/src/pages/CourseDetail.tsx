import { useNavigate, useParams } from "@tanstack/react-router";
import { useState } from "react";
import { CYAN, MAGENTA, MUTED, PURPLE, TEXT, glassCard } from "../styles/neon";

const CHAPTERS = [
  {
    num: 1,
    title: "Getting Started",
    lessons: [
      "Introduction & Setup",
      "Your First Program",
      "Understanding the Basics",
      "Practice Exercises",
    ],
  },
  {
    num: 2,
    title: "Core Concepts",
    lessons: [
      "Variables & Data Types",
      "Operators & Expressions",
      "Input/Output Operations",
      "Type Conversion",
    ],
  },
  {
    num: 3,
    title: "Control Flow",
    lessons: [
      "If-Else Statements",
      "Loops: For & While",
      "Break & Continue",
      "Pattern Problems",
    ],
  },
  {
    num: 4,
    title: "Functions & Modules",
    lessons: [
      "Defining Functions",
      "Parameters & Returns",
      "Lambda Functions",
      "Built-in Modules",
    ],
  },
  {
    num: 5,
    title: "Advanced Topics",
    lessons: [
      "Object-Oriented Programming",
      "File I/O Operations",
      "Error Handling",
      "Final Project",
    ],
  },
];

const LIVE_SCHEDULE = [
  {
    date: "Apr 5, 2026",
    time: "6:00 PM IST",
    topic: "Functions Deep Dive & Decorators",
    seats: 28,
  },
  {
    date: "Apr 12, 2026",
    time: "6:00 PM IST",
    topic: "OOP: Classes & Inheritance",
    seats: 34,
  },
  {
    date: "Apr 19, 2026",
    time: "6:00 PM IST",
    topic: "Advanced Python: Generators & Async",
    seats: 41,
  },
];

export function CourseDetailPage() {
  const { id } = useParams({ from: "/course/$id" });
  const navigate = useNavigate();
  const [expandedChapter, setExpandedChapter] = useState<number | null>(1);
  const [enrolled, setEnrolled] = useState(false);

  const courseNames: Record<string, string> = {
    "10": "Python Programming: Zero to Hero",
    "1": "Mathematics: Calculus & Beyond",
    "16": "Artificial Intelligence: Deep Learning",
    "14": "Ethical Hacking & Penetration Testing",
    "6": "UPSC Civil Services: Complete Prep",
  };
  const title = courseNames[id] || `Course #${id}`;

  return (
    <div style={{ minHeight: "100vh", padding: "80px 0 80px" }}>
      {/* Hero */}
      <div
        style={{
          background:
            "linear-gradient(135deg, rgba(25,230,255,0.1), rgba(178,76,255,0.1))",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          padding: "60px 64px",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr auto",
              gap: 48,
              alignItems: "start",
            }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  gap: 10,
                  marginBottom: 16,
                  flexWrap: "wrap",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Orbitron', sans-serif",
                    fontSize: 10,
                    color: MAGENTA,
                    background: `${MAGENTA}18`,
                    border: `1px solid ${MAGENTA}40`,
                    borderRadius: 999,
                    padding: "4px 12px",
                  }}
                >
                  PROGRAMMING
                </span>
                <span
                  style={{
                    fontFamily: "'Orbitron', sans-serif",
                    fontSize: 10,
                    color: MUTED,
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 999,
                    padding: "4px 12px",
                  }}
                >
                  BEGINNER FRIENDLY
                </span>
              </div>
              <h1
                style={{
                  fontFamily: "'Orbitron', sans-serif",
                  fontSize: "clamp(24px, 3.5vw, 42px)",
                  fontWeight: 800,
                  color: TEXT,
                  margin: "0 0 16px",
                  lineHeight: 1.1,
                }}
              >
                {title}
              </h1>
              <p
                style={{
                  color: MUTED,
                  fontSize: 16,
                  lineHeight: 1.7,
                  margin: "0 0 24px",
                  maxWidth: 600,
                }}
              >
                Master programming from the ground up with our AI teacher. This
                comprehensive course takes you from absolute beginner to
                confident developer through hands-on projects and real-world
                applications.
              </p>
              <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
                {[
                  { lbl: "⏱ 72 Hours", icon: "" },
                  { lbl: "5 Chapters", icon: "" },
                  { lbl: "20 Lessons", icon: "" },
                  { lbl: "🇺🇸🇮🇳🇯🇵 50+ Languages", icon: "" },
                ].map((m) => (
                  <span key={m.lbl} style={{ color: MUTED, fontSize: 13 }}>
                    {m.lbl}
                  </span>
                ))}
              </div>
            </div>

            {/* AI Teacher card */}
            <div
              style={{
                ...glassCard,
                padding: 28,
                textAlign: "center",
                minWidth: 220,
              }}
            >
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: "50%",
                  margin: "0 auto 14px",
                  background: `linear-gradient(135deg, ${CYAN}25, ${PURPLE}25)`,
                  border: `2px solid ${CYAN}50`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 32,
                  boxShadow: `0 0 20px ${CYAN}30`,
                }}
              >
                🤖
              </div>
              <div
                style={{
                  color: TEXT,
                  fontWeight: 600,
                  fontSize: 14,
                  marginBottom: 4,
                }}
              >
                Dev Master Kai
              </div>
              <div style={{ color: MUTED, fontSize: 12, marginBottom: 16 }}>
                AI Programming Instructor
              </div>
              <div
                style={{
                  color: CYAN,
                  fontSize: 12,
                  background: `${CYAN}10`,
                  border: `1px solid ${CYAN}30`,
                  borderRadius: 8,
                  padding: "6px 12px",
                }}
              >
                ★★★★★ 4.9/5.0
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "48px 64px",
          display: "grid",
          gridTemplateColumns: "1fr 320px",
          gap: 40,
        }}
      >
        {/* Main content */}
        <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          {/* Chapters */}
          <div>
            <h2
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: 14,
                letterSpacing: "0.1em",
                color: CYAN,
                margin: "0 0 20px",
              }}
            >
              COURSE CURRICULUM
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {CHAPTERS.map((ch) => (
                <div key={ch.num} style={{ ...glassCard, overflow: "hidden" }}>
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedChapter(
                        expandedChapter === ch.num ? null : ch.num,
                      )
                    }
                    data-ocid={`courses.item.${ch.num}`}
                    style={{
                      width: "100%",
                      padding: "18px 22px",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      color: TEXT,
                      fontWeight: 600,
                      fontSize: 14,
                      textAlign: "left",
                      fontFamily: "inherit",
                    }}
                  >
                    <span>
                      Chapter {ch.num}: {ch.title}
                    </span>
                    <span
                      style={{
                        color: CYAN,
                        fontSize: 12,
                        fontFamily: "'Orbitron', sans-serif",
                      }}
                    >
                      {expandedChapter === ch.num ? "▲" : "▼"}{" "}
                      {ch.lessons.length} lessons
                    </span>
                  </button>
                  {expandedChapter === ch.num && (
                    <div
                      style={{
                        padding: "0 22px 18px",
                        borderTop: "1px solid rgba(255,255,255,0.06)",
                      }}
                    >
                      {ch.lessons.map((lesson, i) => (
                        <div
                          key={lesson}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 12,
                            padding: "10px 0",
                            borderBottom:
                              i < ch.lessons.length - 1
                                ? "1px solid rgba(255,255,255,0.05)"
                                : "none",
                          }}
                        >
                          <span style={{ color: CYAN, fontSize: 12 }}>▶</span>
                          <span style={{ color: MUTED, fontSize: 13 }}>
                            {lesson}
                          </span>
                          <span
                            style={{
                              color: MUTED,
                              fontSize: 11,
                              marginLeft: "auto",
                            }}
                          >
                            ~{Math.floor(Math.random() * 20 + 20)} min
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Language options */}
          <div style={{ ...glassCard, padding: 28 }}>
            <h3
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: 12,
                letterSpacing: "0.1em",
                color: PURPLE,
                margin: "0 0 16px",
              }}
            >
              LANGUAGE & SUBTITLES
            </h3>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {[
                "🇺🇸 English",
                "🇮🇳 Hindi",
                "🇯🇵 Japanese",
                "🇫🇷 French",
                "🇩🇪 German",
                "🇪🇸 Spanish",
                "🇨🇳 Chinese",
                "🇦🇷 Arabic",
              ].map((lang) => (
                <span
                  key={lang}
                  style={{
                    fontSize: 12,
                    padding: "5px 12px",
                    borderRadius: 999,
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: MUTED,
                  }}
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {/* Enroll card */}
          <div
            style={{ ...glassCard, padding: 28, position: "sticky", top: 90 }}
          >
            <div
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: 22,
                fontWeight: 800,
                color: CYAN,
                marginBottom: 4,
                textShadow: `0 0 16px ${CYAN}`,
              }}
            >
              FREE
            </div>
            <div style={{ color: MUTED, fontSize: 12, marginBottom: 20 }}>
              Full access to all 20 lessons
            </div>
            <button
              type="button"
              onClick={() => setEnrolled(true)}
              data-ocid="courses.primary_button"
              className="btn-neon-cyan"
              style={{
                width: "100%",
                padding: "14px",
                fontSize: 13,
                letterSpacing: "0.06em",
                background: enrolled ? "#22C55E" : undefined,
                boxShadow: enrolled
                  ? "0 0 20px rgba(34,197,94,0.5)"
                  : undefined,
              }}
            >
              {enrolled ? "✓ ENROLLED!" : "ENROLL NOW"}
            </button>
            <button
              type="button"
              onClick={() => navigate({ to: "/lessons" })}
              data-ocid="courses.secondary_button"
              style={{
                width: "100%",
                padding: "12px",
                marginTop: 10,
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 999,
                color: TEXT,
                fontSize: 13,
                cursor: "pointer",
                fontFamily: "inherit",
                transition: "all 0.2s",
              }}
            >
              VIEW RECORDED LESSONS
            </button>

            <div
              style={{
                borderTop: "1px solid rgba(255,255,255,0.08)",
                marginTop: 20,
                paddingTop: 20,
              }}
            >
              {[
                { icon: "📹", txt: "20 HD Lessons" },
                { icon: "📱", txt: "Mobile Accessible" },
                { icon: "🏅", txt: "Certificate Included" },
                { icon: "♾️", txt: "Lifetime Access" },
              ].map((f) => (
                <div
                  key={f.txt}
                  style={{
                    display: "flex",
                    gap: 10,
                    alignItems: "center",
                    padding: "6px 0",
                  }}
                >
                  <span>{f.icon}</span>
                  <span style={{ color: MUTED, fontSize: 13 }}>{f.txt}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Live Schedule */}
          <div style={{ ...glassCard, padding: 24 }}>
            <h3
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: 11,
                letterSpacing: "0.1em",
                color: PURPLE,
                margin: "0 0 16px",
              }}
            >
              UPCOMING LIVE CLASSES
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {LIVE_SCHEDULE.map((ls) => (
                <div
                  key={ls.date}
                  style={{
                    padding: "12px",
                    background: "rgba(255,255,255,0.04)",
                    borderRadius: 10,
                    border: "1px solid rgba(255,255,255,0.07)",
                  }}
                >
                  <div
                    style={{
                      color: TEXT,
                      fontSize: 12,
                      fontWeight: 600,
                      marginBottom: 4,
                    }}
                  >
                    {ls.topic}
                  </div>
                  <div style={{ color: MUTED, fontSize: 11 }}>
                    {ls.date} • {ls.time}
                  </div>
                  <div style={{ color: CYAN, fontSize: 11, marginTop: 4 }}>
                    {ls.seats} seats available
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
