import { useState } from "react";
import { CYAN, MUTED, PURPLE, TEXT, glassCard } from "../styles/neon";

const CHAPTERS_DATA = [
  {
    id: 1,
    title: "Introduction to Neural Networks",
    lessons: [
      { id: "l1", title: "What is Deep Learning?", duration: "18:22" },
      { id: "l2", title: "History of AI & Neural Nets", duration: "22:15" },
      { id: "l3", title: "Perceptrons Explained", duration: "31:08" },
      { id: "l4", title: "Setup & Environment", duration: "14:45" },
    ],
  },
  {
    id: 2,
    title: "Feedforward Networks",
    lessons: [
      { id: "l5", title: "Layers & Weights", duration: "25:30" },
      { id: "l6", title: "Activation Functions", duration: "28:14" },
      { id: "l7", title: "Forward Propagation", duration: "33:42" },
      { id: "l8", title: "Loss Functions", duration: "22:10" },
    ],
  },
  {
    id: 3,
    title: "Training & Optimization",
    lessons: [
      { id: "l9", title: "Backpropagation Math", duration: "41:22" },
      { id: "l10", title: "Gradient Descent Variants", duration: "35:15" },
      { id: "l11", title: "Learning Rate Scheduling", duration: "24:08" },
      { id: "l12", title: "Regularization Techniques", duration: "29:45" },
    ],
  },
];

const MARKERS = [
  { label: "Intro", time: 0 },
  { label: "Theory", time: 18 },
  { label: "Code Demo", time: 45 },
  { label: "Q&A", time: 82 },
  { label: "Summary", time: 95 },
];

export function LessonsPage() {
  const [activeLesson, setActiveLesson] = useState(CHAPTERS_DATA[0].lessons[0]);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState("1x");
  const [subtitles, setSubtitles] = useState(true);
  const [expanded, setExpanded] = useState<number | null>(1);
  const [progress, setProgress] = useState(30);

  return (
    <div style={{ minHeight: "100vh", padding: "80px 0 0" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "32px 48px" }}>
        <div style={{ marginBottom: 28 }}>
          <p
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: 11,
              letterSpacing: "0.2em",
              color: CYAN,
              marginBottom: 8,
            }}
          >
            ON-DEMAND LEARNING
          </p>
          <h1
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: "clamp(24px, 3vw, 36px)",
              fontWeight: 800,
              color: TEXT,
              margin: 0,
            }}
          >
            RECORDED LESSONS
          </h1>
        </div>

        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 24 }}
        >
          {/* Video player */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div
              style={{ ...glassCard, overflow: "hidden" }}
              data-ocid="lessons.panel"
            >
              {/* Video screen */}
              <div
                style={{
                  position: "relative",
                  background: "#000",
                  paddingTop: "56.25%",
                  backgroundImage: "linear-gradient(135deg, #070A12, #0B1630)",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundImage:
                      "radial-gradient(circle at 50% 50%, rgba(25,230,255,0.05) 0%, transparent 70%)",
                  }}
                >
                  {/* AI teacher visual */}
                  <div
                    style={{
                      fontSize: 64,
                      animation: "avatarFloat 4s ease-in-out infinite",
                      marginBottom: 16,
                      filter: `drop-shadow(0 0 20px ${CYAN}80)`,
                    }}
                  >
                    🤖
                  </div>
                  <div
                    style={{
                      fontFamily: "'Orbitron', sans-serif",
                      fontSize: 13,
                      color: CYAN,
                      letterSpacing: "0.1em",
                      marginBottom: 8,
                    }}
                  >
                    {activeLesson.title}
                  </div>
                  <div style={{ color: MUTED, fontSize: 12 }}>
                    Artificial Intelligence: Deep Learning
                  </div>
                  <button
                    type="button"
                    onClick={() => setPlaying(!playing)}
                    data-ocid="lessons.button"
                    style={{
                      marginTop: 24,
                      width: 60,
                      height: 60,
                      borderRadius: "50%",
                      background: `linear-gradient(135deg, ${CYAN}30, ${PURPLE}30)`,
                      border: `2px solid ${CYAN}`,
                      cursor: "pointer",
                      fontSize: 22,
                      color: CYAN,
                      boxShadow: `0 0 24px ${CYAN}50`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "all 0.2s",
                    }}
                  >
                    {playing ? "⏸" : "▶"}
                  </button>
                </div>
                {/* Subtitles overlay */}
                {subtitles && (
                  <div
                    style={{
                      position: "absolute",
                      bottom: 16,
                      left: "50%",
                      transform: "translateX(-50%)",
                      background: "rgba(0,0,0,0.7)",
                      borderRadius: 8,
                      padding: "8px 20px",
                      color: TEXT,
                      fontSize: 13,
                      textAlign: "center",
                      maxWidth: "80%",
                    }}
                  >
                    Deep learning models learn hierarchical representations of
                    data through multiple layers...
                  </div>
                )}
              </div>

              {/* Controls */}
              <div style={{ padding: "16px 20px" }}>
                {/* Progress bar */}
                <div style={{ marginBottom: 12 }}>
                  <div
                    className="progress-bar"
                    style={{ cursor: "pointer" }}
                    role="slider"
                    tabIndex={0}
                    aria-label="Video progress"
                    aria-valuenow={progress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      setProgress(
                        Math.round(
                          ((e.clientX - rect.left) / rect.width) * 100,
                        ),
                      );
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowRight")
                        setProgress((p) => Math.min(100, p + 5));
                      if (e.key === "ArrowLeft")
                        setProgress((p) => Math.max(0, p - 5));
                    }}
                  >
                    <div
                      className="progress-fill"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginTop: 6,
                    }}
                  >
                    <span style={{ color: MUTED, fontSize: 11 }}>
                      {Math.floor(progress * 0.01 * 41)}:00
                    </span>
                    <span style={{ color: MUTED, fontSize: 11 }}>
                      {activeLesson.duration}
                    </span>
                  </div>
                </div>

                {/* Chapter markers */}
                <div
                  style={{
                    display: "flex",
                    gap: 8,
                    marginBottom: 16,
                    flexWrap: "wrap",
                  }}
                >
                  {MARKERS.map((m) => (
                    <button
                      key={m.label}
                      type="button"
                      onClick={() => setProgress(m.time)}
                      data-ocid="lessons.button"
                      style={{
                        padding: "4px 10px",
                        borderRadius: 999,
                        background: "rgba(255,255,255,0.06)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        color: MUTED,
                        fontSize: 11,
                        cursor: "pointer",
                        transition: "all 0.2s",
                      }}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                {/* Bottom controls */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    flexWrap: "wrap",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setSubtitles(!subtitles)}
                    data-ocid="lessons.toggle"
                    style={{
                      padding: "6px 14px",
                      borderRadius: 999,
                      background: subtitles
                        ? `${CYAN}18`
                        : "rgba(255,255,255,0.06)",
                      border: `1px solid ${subtitles ? `${CYAN}40` : "rgba(255,255,255,0.1)"}`,
                      color: subtitles ? CYAN : MUTED,
                      fontSize: 12,
                      cursor: "pointer",
                      transition: "all 0.2s",
                    }}
                  >
                    CC {subtitles ? "ON" : "OFF"}
                  </button>
                  <select
                    value={speed}
                    onChange={(e) => setSpeed(e.target.value)}
                    data-ocid="lessons.select"
                    style={{
                      background: "rgba(18,22,34,0.8)",
                      border: "1px solid rgba(255,255,255,0.12)",
                      borderRadius: 8,
                      padding: "6px 10px",
                      color: TEXT,
                      fontSize: 12,
                      outline: "none",
                      cursor: "pointer",
                    }}
                  >
                    {["0.5x", "0.75x", "1x", "1.25x", "1.5x", "2x"].map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <span
                    style={{ color: MUTED, fontSize: 12, marginLeft: "auto" }}
                  >
                    Speed: {speed}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar: lesson list */}
          <div
            style={{
              ...glassCard,
              overflow: "hidden",
              maxHeight: 680,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                padding: "18px 20px",
                borderBottom: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <div
                style={{
                  fontFamily: "'Orbitron', sans-serif",
                  fontSize: 11,
                  color: PURPLE,
                  letterSpacing: "0.1em",
                }}
              >
                COURSE CONTENT
              </div>
            </div>
            <div
              className="scrollbar-hide"
              style={{ flex: 1, overflowY: "auto" }}
            >
              {CHAPTERS_DATA.map((ch) => (
                <div key={ch.id}>
                  <button
                    type="button"
                    onClick={() =>
                      setExpanded(expanded === ch.id ? null : ch.id)
                    }
                    style={{
                      width: "100%",
                      padding: "14px 20px",
                      background: "rgba(255,255,255,0.03)",
                      border: "none",
                      borderBottom: "1px solid rgba(255,255,255,0.06)",
                      cursor: "pointer",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      color: TEXT,
                      fontWeight: 600,
                      fontSize: 13,
                      textAlign: "left",
                      fontFamily: "inherit",
                    }}
                  >
                    <span>{ch.title}</span>
                    <span style={{ color: CYAN, fontSize: 11 }}>
                      {expanded === ch.id ? "▲" : "▼"}
                    </span>
                  </button>
                  {expanded === ch.id &&
                    ch.lessons.map((lesson) => (
                      <button
                        key={lesson.id}
                        type="button"
                        onClick={() => setActiveLesson(lesson)}
                        data-ocid={`lessons.item.${lesson.id}`}
                        style={{
                          width: "100%",
                          padding: "12px 24px",
                          background:
                            activeLesson.id === lesson.id
                              ? `${CYAN}10`
                              : "none",
                          border: "none",
                          borderBottom: "1px solid rgba(255,255,255,0.04)",
                          cursor: "pointer",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          color: activeLesson.id === lesson.id ? CYAN : MUTED,
                          fontSize: 13,
                          textAlign: "left",
                          fontFamily: "inherit",
                          transition: "all 0.2s",
                        }}
                      >
                        <span
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                          }}
                        >
                          <span style={{ fontSize: 12 }}>
                            {activeLesson.id === lesson.id ? "▶" : "○"}
                          </span>
                          {lesson.title}
                        </span>
                        <span
                          style={{
                            color: MUTED,
                            fontSize: 11,
                            flexShrink: 0,
                            marginLeft: 8,
                          }}
                        >
                          {lesson.duration}
                        </span>
                      </button>
                    ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
