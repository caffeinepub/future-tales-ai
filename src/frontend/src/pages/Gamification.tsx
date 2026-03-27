import { useState } from "react";
import { CYAN, MAGENTA, MUTED, PURPLE, TEXT, glassCard } from "../styles/neon";

const LEADERBOARD = [
  { rank: 1, name: "Arjun Mehta", country: "🇮🇳", pts: 12480, avatar: "🧑‍💻" },
  { rank: 2, name: "Yuna Kim", country: "🇰🇷", pts: 11920, avatar: "👩‍🎨" },
  {
    rank: 3,
    name: "Lucas Ferreira",
    country: "🇧🇷",
    pts: 10750,
    avatar: "👨‍🚀",
  },
  { rank: 4, name: "Emma Müller", country: "🇩🇪", pts: 9840, avatar: "👩‍💼" },
  { rank: 5, name: "Raj Patel", country: "🇮🇳", pts: 9210, avatar: "🧑‍🔬" },
  { rank: 6, name: "Sofia Chen", country: "🇨🇳", pts: 8760, avatar: "👩‍🎓" },
  {
    rank: 7,
    name: "Alex Johnson",
    country: "🇺🇸",
    pts: 4820,
    avatar: "🤖",
    isYou: true,
  },
  { rank: 8, name: "Kenji Tanaka", country: "🇯🇵", pts: 4190, avatar: "👨‍🎤" },
  { rank: 9, name: "Amira Hassan", country: "🇪🇬", pts: 3820, avatar: "👩‍🎓" },
  { rank: 10, name: "Pierre Dubois", country: "🇫🇷", pts: 3450, avatar: "🧑‍🎨" },
];

const BADGES = [
  {
    icon: "🚀",
    name: "First Launch",
    desc: "Complete your first lesson",
    earned: true,
  },
  {
    icon: "🔥",
    name: "7-Day Streak",
    desc: "Learn 7 days in a row",
    earned: true,
  },
  {
    icon: "🏅",
    name: "Course Champion",
    desc: "Complete your first course",
    earned: true,
  },
  {
    icon: "⚡",
    name: "Speed Learner",
    desc: "Complete 5 lessons in one day",
    earned: true,
  },
  {
    icon: "🥇",
    name: "Top Scorer",
    desc: "Score 100% on any quiz",
    earned: false,
  },
  {
    icon: "🌍",
    name: "Global Citizen",
    desc: "Connect with 5 international students",
    earned: false,
  },
  {
    icon: "🔭",
    name: "Deep Diver",
    desc: "Complete an advanced course",
    earned: false,
  },
  {
    icon: "🎧",
    name: "Audio Master",
    desc: "Watch 50 video lessons",
    earned: false,
  },
  {
    icon: "📚",
    name: "Bookworm",
    desc: "Study for 100 hours total",
    earned: false,
  },
  {
    icon: "🌟",
    name: "30-Day Streak",
    desc: "Learn 30 consecutive days",
    earned: false,
  },
  {
    icon: "🧠",
    name: "AI Expert",
    desc: "Complete all AI courses",
    earned: false,
  },
  {
    icon: "💯",
    name: "Perfect Week",
    desc: "Hit all daily goals for a week",
    earned: false,
  },
];

const QUIZ_QS = [
  {
    q: "Which activation function is most commonly used in hidden layers of deep neural networks?",
    opts: ["Sigmoid", "Tanh", "ReLU", "Softmax"],
    answer: 2,
  },
  {
    q: 'What does "overfitting" mean in machine learning?',
    opts: [
      "Model performs poorly on all data",
      "Model memorizes training data but fails on new data",
      "Model underfits the training data",
      "Model has too few parameters",
    ],
    answer: 1,
  },
  {
    q: "Which optimization algorithm uses momentum and adaptive learning rates?",
    opts: ["SGD", "RMSprop", "Adam", "AdaGrad"],
    answer: 2,
  },
];

export function GamificationPage() {
  const [selected, setSelected] = useState<(number | null)[]>([
    null,
    null,
    null,
  ]);
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(180);

  const score = submitted
    ? QUIZ_QS.filter((q, i) => selected[i] === q.answer).length
    : 0;

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "100px 48px 80px",
        maxWidth: 1400,
        margin: "0 auto",
      }}
    >
      <div style={{ marginBottom: 48 }}>
        <p
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: 11,
            letterSpacing: "0.2em",
            color: CYAN,
            marginBottom: 12,
          }}
        >
          LEVEL UP
        </p>
        <h1
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: "clamp(28px, 4vw, 48px)",
            fontWeight: 800,
            color: TEXT,
            margin: 0,
          }}
        >
          GAMIFICATION CENTER
        </h1>
      </div>

      {/* Points overview */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: 16,
          marginBottom: 48,
        }}
      >
        {[
          { icon: "⭐", label: "TOTAL POINTS", val: "4,820", color: CYAN },
          { icon: "🏆", label: "MONTHLY RANK", val: "#7", color: PURPLE },
          { icon: "🏅", label: "BADGES EARNED", val: "4/12", color: MAGENTA },
          {
            icon: "🔥",
            label: "CURRENT STREAK",
            val: "12 DAYS",
            color: "#FFB800",
          },
        ].map((s) => (
          <div
            key={s.label}
            style={{ ...glassCard, padding: "24px 20px", textAlign: "center" }}
          >
            <div style={{ fontSize: 28, marginBottom: 10 }}>{s.icon}</div>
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
            <div
              style={{
                color: MUTED,
                fontSize: 11,
                fontFamily: "'Orbitron', sans-serif",
                letterSpacing: "0.08em",
                marginTop: 6,
              }}
            >
              {s.label}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
        {/* Leaderboard */}
        <div style={{ ...glassCard, padding: 32 }}>
          <h2
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: 13,
              letterSpacing: "0.1em",
              color: CYAN,
              margin: "0 0 24px",
            }}
          >
            GLOBAL LEADERBOARD
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {LEADERBOARD.map((s, i) => (
              <div
                key={s.rank}
                data-ocid={`gamification.item.${i + 1}`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "12px 16px",
                  borderRadius: 10,
                  background: s.isYou ? `${CYAN}12` : "rgba(255,255,255,0.03)",
                  border: s.isYou
                    ? `1px solid ${CYAN}40`
                    : "1px solid rgba(255,255,255,0.06)",
                  transition: "all 0.2s",
                }}
              >
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    flexShrink: 0,
                    background:
                      s.rank <= 3
                        ? `linear-gradient(135deg, ${["#FFD700", "#C0C0C0", "#CD7F32"][s.rank - 1]}, ${["#FFA500", "#A0A0A0", "#A0522D"][s.rank - 1]})`
                        : "rgba(255,255,255,0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 11,
                    fontWeight: 700,
                    fontFamily: "'Orbitron', sans-serif",
                    color: s.rank <= 3 ? "#000" : MUTED,
                  }}
                >
                  #{s.rank}
                </div>
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 20,
                    flexShrink: 0,
                  }}
                >
                  {s.avatar}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      color: s.isYou ? CYAN : TEXT,
                      fontSize: 13,
                      fontWeight: s.isYou ? 700 : 400,
                    }}
                  >
                    {s.name} {s.isYou ? "(You)" : ""}
                  </div>
                  <div style={{ color: MUTED, fontSize: 11 }}>{s.country}</div>
                </div>
                <div
                  style={{
                    fontFamily: "'Orbitron', sans-serif",
                    fontSize: 13,
                    fontWeight: 700,
                    color: s.rank <= 3 ? "#FFD700" : TEXT,
                  }}
                >
                  {s.pts.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Badges + Quiz */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {/* Badges */}
          <div style={{ ...glassCard, padding: 28 }}>
            <h2
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: 13,
                letterSpacing: "0.1em",
                color: PURPLE,
                margin: "0 0 20px",
              }}
            >
              ACHIEVEMENT BADGES
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: 12,
              }}
            >
              {BADGES.map((b, i) => (
                <div
                  key={b.name}
                  data-ocid={`gamification.item.${i + 1}`}
                  title={`${b.name}: ${b.desc}`}
                  style={{
                    textAlign: "center",
                    padding: "14px 8px",
                    borderRadius: 12,
                    background: b.earned
                      ? "linear-gradient(135deg, rgba(25,230,255,0.1), rgba(178,76,255,0.1))"
                      : "rgba(255,255,255,0.03)",
                    border: b.earned
                      ? `1px solid ${CYAN}30`
                      : "1px solid rgba(255,255,255,0.06)",
                    cursor: "pointer",
                    transition: "all 0.2s",
                    opacity: b.earned ? 1 : 0.5,
                    filter: b.earned ? "none" : "grayscale(80%)",
                  }}
                >
                  <div style={{ fontSize: 24, marginBottom: 6 }}>{b.icon}</div>
                  <div
                    style={{
                      color: b.earned ? CYAN : MUTED,
                      fontSize: 9,
                      fontFamily: "'Orbitron', sans-serif",
                      letterSpacing: "0.04em",
                      lineHeight: 1.3,
                    }}
                  >
                    {b.name}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skill Challenge Quiz */}
          <div
            style={{ ...glassCard, padding: 28 }}
            data-ocid="gamification.panel"
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 20,
              }}
            >
              <h2
                style={{
                  fontFamily: "'Orbitron', sans-serif",
                  fontSize: 13,
                  letterSpacing: "0.1em",
                  color: MAGENTA,
                  margin: 0,
                }}
              >
                SKILL CHALLENGE
              </h2>
              {!submitted && (
                <div
                  style={{
                    fontFamily: "'Orbitron', sans-serif",
                    fontSize: 13,
                    color: timeLeft < 60 ? "#EF4444" : CYAN,
                  }}
                >
                  ⏱ {Math.floor(timeLeft / 60)}:
                  {String(timeLeft % 60).padStart(2, "0")}
                </div>
              )}
            </div>

            {!submitted ? (
              <div
                style={{ display: "flex", flexDirection: "column", gap: 20 }}
              >
                {QUIZ_QS.map((q, qi) => (
                  <div key={q.q.slice(0, 15)}>
                    <p
                      style={{
                        color: TEXT,
                        fontSize: 13,
                        margin: "0 0 10px",
                        lineHeight: 1.5,
                      }}
                    >
                      {qi + 1}. {q.q}
                    </p>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 6,
                      }}
                    >
                      {q.opts.map((opt, oi) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setSelected((prev) =>
                              prev.map((v, i) => (i === qi ? oi : v)),
                            )
                          }
                          data-ocid={"gamification.radio"}
                          style={{
                            padding: "9px 14px",
                            borderRadius: 8,
                            cursor: "pointer",
                            textAlign: "left",
                            background:
                              selected[qi] === oi
                                ? `${CYAN}18`
                                : "rgba(255,255,255,0.04)",
                            border:
                              selected[qi] === oi
                                ? `1px solid ${CYAN}50`
                                : "1px solid rgba(255,255,255,0.08)",
                            color: selected[qi] === oi ? CYAN : MUTED,
                            fontSize: 13,
                            fontFamily: "inherit",
                            transition: "all 0.2s",
                          }}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => setSubmitted(true)}
                  disabled={selected.some((s) => s === null)}
                  data-ocid="gamification.submit_button"
                  className="btn-neon-cyan"
                  style={{
                    padding: "12px",
                    fontSize: 12,
                    marginTop: 8,
                    opacity: selected.some((s) => s === null) ? 0.5 : 1,
                  }}
                >
                  SUBMIT ANSWERS
                </button>
              </div>
            ) : (
              <div
                style={{ textAlign: "center", padding: "20px 0" }}
                data-ocid="gamification.success_state"
              >
                <div style={{ fontSize: 48, marginBottom: 16 }}>
                  {score === 3 ? "🏆" : score >= 2 ? "🌟" : "📚"}
                </div>
                <div
                  style={{
                    fontFamily: "'Orbitron', sans-serif",
                    fontSize: 24,
                    fontWeight: 800,
                    color: CYAN,
                    marginBottom: 8,
                  }}
                >
                  {score}/3 CORRECT
                </div>
                <div style={{ color: MUTED, fontSize: 13, marginBottom: 20 }}>
                  You earned {score * 20} points!
                </div>
                {QUIZ_QS.map((q, qi) => (
                  <div
                    key={q.q.slice(0, 20)}
                    style={{
                      padding: "8px 12px",
                      borderRadius: 8,
                      marginBottom: 8,
                      background:
                        selected[qi] === q.answer
                          ? "rgba(34,197,94,0.1)"
                          : "rgba(239,68,68,0.1)",
                      border: `1px solid ${selected[qi] === q.answer ? "#22C55E" : "#EF4444"}40`,
                    }}
                  >
                    <span
                      style={{
                        color:
                          selected[qi] === q.answer ? "#22C55E" : "#EF4444",
                        fontSize: 12,
                      }}
                    >
                      {selected[qi] === q.answer ? "✓" : "✗"}{" "}
                      {q.q.substring(0, 60)}...
                    </span>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setSelected([null, null, null]);
                    setTimeLeft(180);
                  }}
                  data-ocid="gamification.secondary_button"
                  className="btn-outline-cyan"
                  style={{ padding: "10px 24px", marginTop: 8 }}
                >
                  TRY AGAIN
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Points breakdown */}
      <div style={{ ...glassCard, padding: 32, marginTop: 32 }}>
        <h2
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: 13,
            letterSpacing: "0.1em",
            color: CYAN,
            margin: "0 0 20px",
          }}
        >
          POINTS BREAKDOWN
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 16,
          }}
        >
          {[
            {
              act: "Lesson Completion",
              pts: "10 pts each",
              total: "1,240 pts",
              color: CYAN,
            },
            {
              act: "Quiz Passed",
              pts: "20 pts each",
              total: "1,880 pts",
              color: PURPLE,
            },
            {
              act: "Daily Goal Met",
              pts: "15 pts each",
              total: "900 pts",
              color: MAGENTA,
            },
            {
              act: "Skill Challenge",
              pts: "30 pts each",
              total: "800 pts",
              color: "#FFB800",
            },
          ].map((row) => (
            <div
              key={row.act}
              style={{
                padding: "16px 20px",
                borderRadius: 12,
                background: `${row.color}08`,
                border: `1px solid ${row.color}25`,
              }}
            >
              <div
                style={{
                  color: TEXT,
                  fontSize: 13,
                  fontWeight: 600,
                  marginBottom: 6,
                }}
              >
                {row.act}
              </div>
              <div style={{ color: MUTED, fontSize: 12, marginBottom: 8 }}>
                {row.pts}
              </div>
              <div
                style={{
                  fontFamily: "'Orbitron', sans-serif",
                  fontSize: 16,
                  fontWeight: 700,
                  color: row.color,
                }}
              >
                {row.total}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
