import { useEffect, useRef, useState } from "react";
import { CYAN, MAGENTA, MUTED, PURPLE, TEXT, glassCard } from "../styles/neon";

const COURSES_ENROLLED = [
  { title: "Python Programming Masterclass", progress: 68, color: CYAN },
  { title: "UPSC Civil Services Preparation", progress: 42, color: PURPLE },
  { title: "Data Science & Machine Learning", progress: 85, color: MAGENTA },
];

const TODAY_PLAN = [
  { task: "Python: Functions & Decorators (45 min)", done: true },
  { task: "UPSC: Modern Indian History Ch. 7 (60 min)", done: true },
  { task: "Data Science: Pandas DataFrames (30 min)", done: false },
  { task: "Quiz: Python OOP Concepts (15 min)", done: false },
  { task: "Live Class: ML Algorithms (90 min @ 6PM)", done: false },
];

const ROADMAP_CHAPTERS = [
  { title: "Introduction to Python", status: "done" },
  { title: "Variables & Data Types", status: "done" },
  { title: "Control Flow & Loops", status: "done" },
  { title: "Functions & Modules", status: "current" },
  { title: "Object-Oriented Programming", status: "upcoming" },
  { title: "File Handling & Exceptions", status: "upcoming" },
  { title: "Libraries & Frameworks", status: "upcoming" },
];

const CERTIFICATES = [
  {
    course: "Introduction to Artificial Intelligence",
    date: "Jan 15, 2026",
    id: "FTA-2026-001",
  },
  {
    course: "JavaScript Fundamentals",
    date: "Feb 02, 2026",
    id: "FTA-2026-042",
  },
  {
    course: "Digital Marketing Essentials",
    date: "Mar 10, 2026",
    id: "FTA-2026-117",
  },
];

const RECENT_ACTIVITY = [
  {
    icon: "📚",
    text: "Completed Lesson: Python Decorators",
    time: "2 hours ago",
    color: CYAN,
  },
  {
    icon: "🏆",
    text: "Earned Badge: 7-Day Streak Champion",
    time: "1 day ago",
    color: PURPLE,
  },
  {
    icon: "✅",
    text: "Passed Quiz: UPSC Geography Section",
    time: "2 days ago",
    color: "#22C55E",
  },
  {
    icon: "🔔",
    text: "Live Class: Data Visualization Tools",
    time: "3 days ago",
    color: MAGENTA,
  },
];

interface ChatMsg {
  role: "ai" | "user";
  text: string;
  id: string;
}
const INIT_MSGS: ChatMsg[] = [
  {
    id: "m1",
    role: "ai",
    text: "Hello! I am your AI Mentor. I am here to help you with any learning questions. How can I assist you today? 🚀",
  },
];

const AI_RESPONSES = [
  "Great question! Let me explain this concept step by step. The key idea is to break it down into smaller, manageable parts.",
  "Excellent thinking! This topic connects to what you learned earlier. The relationship between these concepts is fundamental.",
  "I understand the confusion here. Let me provide a clear analogy that will make this much easier to remember.",
  "You are making excellent progress! Based on your learning history, I suggest focusing on practice exercises next.",
  "This is a commonly asked question. The answer involves understanding three core principles that work together.",
];

let msgId = INIT_MSGS.length;

export function DashboardPage() {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "OVERVIEW" },
    { id: "plan", label: "DAILY PLAN" },
    { id: "roadmap", label: "ROADMAP" },
    { id: "mentor", label: "AI MENTOR" },
    { id: "certs", label: "CERTIFICATES" },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "100px 32px 80px",
        maxWidth: 1200,
        margin: "0 auto",
      }}
    >
      {/* Header */}
      <div
        style={{ marginBottom: 40, animation: "fadeInDown 0.6s ease forwards" }}
      >
        <p style={{ color: MUTED, fontSize: 14, margin: "0 0 6px" }}>
          Welcome back 👋
        </p>
        <h1
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: "clamp(28px, 4vw, 44px)",
            fontWeight: 800,
            color: TEXT,
            margin: "0 0 8px",
          }}
        >
          STUDENT DASHBOARD
        </h1>
        <p style={{ color: MUTED, fontSize: 14, margin: 0 }}>
          Your personalized AI-powered learning hub
        </p>
      </div>

      {/* Stats */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: 16,
          marginBottom: 40,
        }}
      >
        {[
          { val: "247", lbl: "Lessons Completed", color: CYAN, icon: "📚" },
          { val: "89h", lbl: "Hours Studied", color: PURPLE, icon: "⏱️" },
          { val: "4,820", lbl: "Points Earned", color: MAGENTA, icon: "⭐" },
          { val: "3", lbl: "Certificates", color: "#22C55E", icon: "🏅" },
        ].map((s) => (
          <div
            key={s.lbl}
            style={{ ...glassCard, padding: "24px 20px", textAlign: "center" }}
          >
            <div style={{ fontSize: 24, marginBottom: 8 }}>{s.icon}</div>
            <div
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: 22,
                fontWeight: 800,
                color: s.color,
                textShadow: `0 0 16px ${s.color}`,
              }}
            >
              {s.val}
            </div>
            <div style={{ color: MUTED, fontSize: 12, marginTop: 4 }}>
              {s.lbl}
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div
        style={{
          display: "flex",
          gap: 4,
          marginBottom: 32,
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          flexWrap: "wrap",
        }}
      >
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveTab(t.id)}
            data-ocid={"dashboard.tab"}
            style={{
              padding: "12px 20px",
              background: "none",
              border: "none",
              cursor: "pointer",
              fontFamily: "'Orbitron', sans-serif",
              fontSize: 11,
              letterSpacing: "0.08em",
              color: activeTab === t.id ? CYAN : MUTED,
              borderBottom:
                activeTab === t.id
                  ? `2px solid ${CYAN}`
                  : "2px solid transparent",
              transition: "all 0.2s",
              marginBottom: -1,
              textShadow: activeTab === t.id ? `0 0 10px ${CYAN}` : "none",
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === "overview" && <OverviewTab />}
      {activeTab === "plan" && <PlanTab />}
      {activeTab === "roadmap" && <RoadmapTab />}
      {activeTab === "mentor" && <MentorTab />}
      {activeTab === "certs" && <CertsTab />}
    </div>
  );
}

function OverviewTab() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "2fr 1fr",
        gap: 24,
        animation: "fadeInUp 0.5s ease forwards",
      }}
      className="dashboard-grid"
    >
      <style>
        {
          "@media (max-width: 900px) { .dashboard-grid { grid-template-columns: 1fr !important; } }"
        }
      </style>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {/* Enrolled courses */}
        <div style={{ ...glassCard, padding: 32 }}>
          <h3
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: 13,
              letterSpacing: "0.1em",
              color: CYAN,
              margin: "0 0 24px",
            }}
          >
            ENROLLED COURSES
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {COURSES_ENROLLED.map((c) => (
              <div key={c.title}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 8,
                  }}
                >
                  <span style={{ color: TEXT, fontSize: 14 }}>{c.title}</span>
                  <span
                    style={{
                      color: c.color,
                      fontSize: 13,
                      fontWeight: 600,
                      fontFamily: "'Orbitron', sans-serif",
                    }}
                  >
                    {c.progress}%
                  </span>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${c.progress}%`,
                      background: `linear-gradient(90deg, ${c.color}, ${c.color}99)`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div style={{ ...glassCard, padding: 32 }}>
          <h3
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: 13,
              letterSpacing: "0.1em",
              color: PURPLE,
              margin: "0 0 24px",
            }}
          >
            RECENT ACTIVITY
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {RECENT_ACTIVITY.map((a) => (
              <div
                key={a.text.slice(0, 15)}
                style={{ display: "flex", gap: 14, alignItems: "flex-start" }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    background: `${a.color}18`,
                    border: `1px solid ${a.color}40`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 16,
                    flexShrink: 0,
                  }}
                >
                  {a.icon}
                </div>
                <div>
                  <div style={{ color: TEXT, fontSize: 13, lineHeight: 1.4 }}>
                    {a.text}
                  </div>
                  <div style={{ color: MUTED, fontSize: 11, marginTop: 3 }}>
                    {a.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {/* Profile */}
        <div style={{ ...glassCard, padding: 28, textAlign: "center" }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: "50%",
              margin: "0 auto 16px",
              background: `linear-gradient(135deg, ${CYAN}30, ${PURPLE}30)`,
              border: `2px solid ${CYAN}50`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              boxShadow: `0 0 20px ${CYAN}30`,
            }}
          >
            👨‍💻
          </div>
          <div
            style={{
              color: TEXT,
              fontWeight: 700,
              fontSize: 16,
              marginBottom: 4,
            }}
          >
            Alex Johnson
          </div>
          <div style={{ color: MUTED, fontSize: 12, marginBottom: 12 }}>
            🇺🇸 United States
          </div>
          <div
            style={{
              display: "inline-block",
              background: `${CYAN}18`,
              border: `1px solid ${CYAN}40`,
              borderRadius: 999,
              padding: "4px 14px",
              color: CYAN,
              fontSize: 11,
              fontFamily: "'Orbitron', sans-serif",
            }}
          >
            LEVEL 12 • ADVANCED
          </div>
        </div>

        {/* Quick stats */}
        <div style={{ ...glassCard, padding: 24 }}>
          <h3
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: 11,
              letterSpacing: "0.1em",
              color: PURPLE,
              margin: "0 0 20px",
            }}
          >
            THIS WEEK
          </h3>
          {[
            { lbl: "Study Time", val: "12.5h", p: 75 },
            { lbl: "Lessons Done", val: "18", p: 60 },
            { lbl: "Quiz Score", val: "94%", p: 94 },
          ].map((s) => (
            <div key={s.lbl} style={{ marginBottom: 16 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 6,
                }}
              >
                <span style={{ color: MUTED, fontSize: 12 }}>{s.lbl}</span>
                <span style={{ color: TEXT, fontSize: 12, fontWeight: 600 }}>
                  {s.val}
                </span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${s.p}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PlanTab() {
  const [tasks, setTasks] = useState(
    TODAY_PLAN.map((t, i) => ({ ...t, id: i })),
  );
  return (
    <div
      style={{
        ...glassCard,
        padding: 40,
        maxWidth: 700,
        animation: "fadeInUp 0.5s ease forwards",
      }}
    >
      <h3
        style={{
          fontFamily: "'Orbitron', sans-serif",
          fontSize: 14,
          letterSpacing: "0.1em",
          color: CYAN,
          margin: "0 0 8px",
        }}
      >
        TODAY'S STUDY PLAN
      </h3>
      <p style={{ color: MUTED, fontSize: 13, margin: "0 0 32px" }}>
        AI-generated schedule based on your enrolled courses and goals
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {tasks.map((task) => (
          <div
            key={task.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              padding: "16px 20px",
              borderRadius: 12,
              background: task.done
                ? "rgba(25,230,255,0.06)"
                : "rgba(255,255,255,0.03)",
              border: `1px solid ${task.done ? `${CYAN}30` : "rgba(255,255,255,0.08)"}`,
              transition: "all 0.2s",
            }}
            data-ocid={`dashboard.item.${task.id + 1}`}
          >
            <input
              type="checkbox"
              checked={task.done}
              onChange={() =>
                setTasks((prev) =>
                  prev.map((t) =>
                    t.id === task.id ? { ...t, done: !t.done } : t,
                  ),
                )
              }
              style={{
                width: 18,
                height: 18,
                accentColor: CYAN,
                cursor: "pointer",
              }}
              data-ocid="dashboard.checkbox"
            />
            <span
              style={{
                color: task.done ? MUTED : TEXT,
                fontSize: 14,
                textDecoration: task.done ? "line-through" : "none",
                lineHeight: 1.5,
              }}
            >
              {task.task}
            </span>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 24, display: "flex", gap: 12 }}>
        <div
          style={{
            background: `${CYAN}18`,
            border: `1px solid ${CYAN}30`,
            borderRadius: 8,
            padding: "10px 16px",
            color: CYAN,
            fontSize: 13,
          }}
        >
          {tasks.filter((t) => t.done).length}/{tasks.length} Completed
        </div>
      </div>
    </div>
  );
}

function RoadmapTab() {
  return (
    <div
      style={{
        ...glassCard,
        padding: 40,
        maxWidth: 700,
        animation: "fadeInUp 0.5s ease forwards",
      }}
    >
      <h3
        style={{
          fontFamily: "'Orbitron', sans-serif",
          fontSize: 14,
          letterSpacing: "0.1em",
          color: PURPLE,
          margin: "0 0 4px",
        }}
      >
        COURSE ROADMAP
      </h3>
      <p style={{ color: MUTED, fontSize: 13, margin: "0 0 36px" }}>
        Python Programming Masterclass — Step-by-step progress
      </p>
      <div style={{ position: "relative", paddingLeft: 40 }}>
        {/* Vertical line */}
        <div
          style={{
            position: "absolute",
            left: 15,
            top: 20,
            bottom: 20,
            width: 2,
            background: `linear-gradient(180deg, ${CYAN}60 0%, ${PURPLE}40 100%)`,
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {ROADMAP_CHAPTERS.map((ch, i) => (
            <div
              key={ch.title}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
                paddingBottom: 28,
                position: "relative",
              }}
              data-ocid={`dashboard.item.${i + 1}`}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  flexShrink: 0,
                  position: "absolute",
                  left: -28,
                  background:
                    ch.status === "done"
                      ? `linear-gradient(135deg, ${CYAN}, ${CYAN}99)`
                      : ch.status === "current"
                        ? `linear-gradient(135deg, ${PURPLE}, ${MAGENTA})`
                        : "rgba(255,255,255,0.08)",
                  border:
                    ch.status === "upcoming"
                      ? "2px solid rgba(255,255,255,0.2)"
                      : "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 13,
                  boxShadow:
                    ch.status === "current"
                      ? `0 0 16px ${PURPLE}60`
                      : ch.status === "done"
                        ? `0 0 12px ${CYAN}40`
                        : "none",
                }}
              >
                {ch.status === "done"
                  ? "✓"
                  : ch.status === "current"
                    ? "▶"
                    : String(i + 1)}
              </div>
              <div style={{ paddingLeft: 4 }}>
                <div
                  style={{
                    color: ch.status === "upcoming" ? MUTED : TEXT,
                    fontSize: 14,
                    fontWeight: ch.status === "current" ? 600 : 400,
                  }}
                >
                  {ch.title}
                </div>
                {ch.status === "current" && (
                  <div
                    style={{
                      color: PURPLE,
                      fontSize: 11,
                      fontFamily: "'Orbitron', sans-serif",
                      letterSpacing: "0.06em",
                      marginTop: 3,
                    }}
                  >
                    IN PROGRESS
                  </div>
                )}
                {ch.status === "done" && (
                  <div
                    style={{
                      color: CYAN,
                      fontSize: 11,
                      fontFamily: "'Orbitron', sans-serif",
                      letterSpacing: "0.06em",
                      marginTop: 3,
                    }}
                  >
                    COMPLETED
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MentorTab() {
  const [messages, setMessages] = useState<ChatMsg[]>(INIT_MSGS);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  // biome-ignore lint/correctness/useExhaustiveDependencies: messages trigger scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = () => {
    const text = input.trim();
    if (!text || typing) return;
    msgId += 1;
    setMessages((prev) => [...prev, { id: `m${msgId}`, role: "user", text }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      msgId += 1;
      const resp =
        AI_RESPONSES[Math.floor(Math.random() * AI_RESPONSES.length)];
      setMessages((prev) => [
        ...prev,
        { id: `m${msgId}`, role: "ai", text: resp },
      ]);
      setTyping(false);
    }, 1200);
  };

  return (
    <div
      style={{
        ...glassCard,
        maxWidth: 800,
        display: "flex",
        flexDirection: "column",
        height: 600,
        animation: "fadeInUp 0.5s ease forwards",
      }}
      data-ocid="dashboard.panel"
    >
      {/* Header */}
      <div
        style={{
          padding: "20px 28px",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          display: "flex",
          alignItems: "center",
          gap: 14,
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: "50%",
            background: `linear-gradient(135deg, ${CYAN}25, ${PURPLE}25)`,
            border: `1px solid ${CYAN}50`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 20,
          }}
        >
          🤖
        </div>
        <div>
          <div style={{ color: TEXT, fontWeight: 600, fontSize: 15 }}>
            AI Mentor
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              marginTop: 2,
            }}
          >
            <div
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: "#22C55E",
                boxShadow: "0 0 6px #22C55E",
              }}
            />
            <span style={{ color: "#22C55E", fontSize: 12 }}>
              Online • Responds instantly
            </span>
          </div>
        </div>
      </div>
      {/* Messages */}
      <div
        className="scrollbar-hide"
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "20px 24px",
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        {messages.map((msg, i) => (
          <div
            key={msg.id}
            style={{
              display: "flex",
              justifyContent: msg.role === "ai" ? "flex-start" : "flex-end",
            }}
            data-ocid={`dashboard.item.${i + 1}`}
          >
            <div
              style={{
                maxWidth: "75%",
                padding: "12px 16px",
                borderRadius:
                  msg.role === "ai"
                    ? "4px 16px 16px 16px"
                    : "16px 4px 16px 16px",
                background:
                  msg.role === "ai"
                    ? "rgba(255,255,255,0.05)"
                    : "linear-gradient(135deg, rgba(25,230,255,0.2), rgba(178,76,255,0.2))",
                border:
                  msg.role === "ai"
                    ? "1px solid rgba(255,255,255,0.08)"
                    : `1px solid ${CYAN}30`,
                borderLeft: msg.role === "ai" ? `3px solid ${CYAN}` : undefined,
                color: TEXT,
                fontSize: 14,
                lineHeight: 1.7,
              }}
            >
              {msg.role === "ai" && (
                <div
                  style={{
                    color: CYAN,
                    fontSize: 10,
                    fontFamily: "'Orbitron', sans-serif",
                    letterSpacing: "0.08em",
                    marginBottom: 6,
                  }}
                >
                  AI MENTOR
                </div>
              )}
              {msg.text}
            </div>
          </div>
        ))}
        {typing && (
          <div style={{ display: "flex", gap: 8, padding: "12px 16px" }}>
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: CYAN,
                  animation: `pulseGlowCyan 1s ease-in-out infinite ${i * 0.2}s`,
                }}
              />
            ))}
          </div>
        )}
        <div ref={bottomRef} />
      </div>
      {/* Input */}
      <div
        style={{
          padding: "16px 24px",
          borderTop: "1px solid rgba(255,255,255,0.08)",
          display: "flex",
          gap: 12,
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Ask your AI mentor anything..."
          data-ocid="dashboard.input"
          style={{
            flex: 1,
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 10,
            padding: "12px 16px",
            color: TEXT,
            fontSize: 14,
            outline: "none",
            fontFamily: "inherit",
          }}
        />
        <button
          type="button"
          onClick={send}
          disabled={typing}
          data-ocid="dashboard.primary_button"
          className="btn-neon-cyan"
          style={{ padding: "12px 20px", fontSize: 13, flexShrink: 0 }}
        >
          SEND
        </button>
      </div>
    </div>
  );
}

function CertsTab() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
        gap: 24,
        animation: "fadeInUp 0.5s ease forwards",
      }}
    >
      {CERTIFICATES.map((cert, i) => (
        <div
          key={cert.id}
          style={{
            ...glassCard,
            padding: 32,
            background:
              "linear-gradient(135deg, rgba(25,230,255,0.06), rgba(178,76,255,0.06))",
            borderColor: `${CYAN}30`,
          }}
          data-ocid={`dashboard.item.${i + 1}`}
        >
          <div style={{ fontSize: 40, marginBottom: 16, textAlign: "center" }}>
            🏅
          </div>
          <h3
            style={{
              color: TEXT,
              fontSize: 15,
              fontWeight: 600,
              margin: "0 0 8px",
              textAlign: "center",
              lineHeight: 1.4,
            }}
          >
            {cert.course}
          </h3>
          <p
            style={{
              color: MUTED,
              fontSize: 12,
              textAlign: "center",
              margin: "0 0 20px",
            }}
          >
            Completed: {cert.date}
          </p>
          <div
            style={{
              background: "rgba(255,255,255,0.04)",
              borderRadius: 8,
              padding: "8px 12px",
              textAlign: "center",
              marginBottom: 20,
            }}
          >
            <span
              style={{
                color: CYAN,
                fontSize: 11,
                fontFamily: "'Orbitron', sans-serif",
              }}
            >
              ID: {cert.id}
            </span>
          </div>
          <button
            type="button"
            data-ocid={`dashboard.primary_button.${i + 1}`}
            className="btn-outline-cyan"
            style={{ width: "100%", padding: "10px" }}
          >
            VIEW CERTIFICATE
          </button>
        </div>
      ))}
    </div>
  );
}
