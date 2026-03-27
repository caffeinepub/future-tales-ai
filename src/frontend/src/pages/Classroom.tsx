import { useEffect, useRef, useState } from "react";
import { CYAN, MAGENTA, MUTED, PURPLE, TEXT, glassCard } from "../styles/neon";

const SUBTITLES = [
  "Welcome to today's live AI classroom! Today we are exploring advanced neural network architectures...",
  "Deep learning has revolutionized how machines process and understand complex data patterns...",
  "Let us look at the convolutional layers that enable image recognition at superhuman accuracy levels...",
  "As you can see on the board, the backpropagation algorithm computes gradients layer by layer...",
  "Excellent question from our student in India! Gradient descent minimizes our loss function iteratively...",
];

const STUDENTS = [
  { name: "Priya S.", flag: "🇮🇳", active: true },
  { name: "Carlos R.", flag: "🇲🇽", active: true },
  { name: "Aiko T.", flag: "🇯🇵", active: false },
  { name: "Emma K.", flag: "🇩🇪", active: true },
  { name: "Ahmed M.", flag: "🇦🇪", active: true },
  { name: "Sofia L.", flag: "🇪🇸", active: false },
  { name: "Wang H.", flag: "🇨🇳", active: true },
  { name: "Ivan P.", flag: "🇷🇺", active: true },
  { name: "Fatima N.", flag: "🇳🇬", active: false },
  { name: "Jake M.", flag: "🇺🇸", active: true },
];

const CHAT_MSGS = [
  {
    who: "AI Teacher",
    text: "Welcome everyone! Today we cover neural network optimization techniques.",
    color: CYAN,
  },
  {
    who: "Priya S. 🇮🇳",
    text: "When do gradient vanishing problems occur?",
    color: PURPLE,
  },
  {
    who: "AI Teacher",
    text: "Great question Priya! Vanishing gradients occur in deep networks when activation functions saturate repeatedly.",
    color: CYAN,
  },
  {
    who: "Carlos R. 🇲🇽",
    text: "Can we use batch normalization to solve this?",
    color: MAGENTA,
  },
  {
    who: "AI Teacher",
    text: "Exactly Carlos! Batch normalization is one of the key techniques along with residual connections (ResNet).",
    color: CYAN,
  },
];

interface ChatMsg {
  who: string;
  text: string;
  color: string;
}

export function ClassroomPage() {
  const [subIdx, setSubIdx] = useState(0);
  const [chat, setChat] = useState<ChatMsg[]>(CHAT_MSGS);
  const [input, setInput] = useState("");
  const [reactions, setReactions] = useState({ "👍": 0, "✋": 0, "❤️": 0 });
  const [typing, setTyping] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Cycle subtitles
  useEffect(() => {
    const t = setInterval(
      () => setSubIdx((i) => (i + 1) % SUBTITLES.length),
      4000,
    );
    return () => clearInterval(t);
  }, []);

  // Timer
  useEffect(() => {
    const t = setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: chat scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat]);

  const fmt = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const sendQ = () => {
    const text = input.trim();
    if (!text || typing) return;
    setChat((prev) => [...prev, { who: "You", text, color: PURPLE }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setChat((prev) => [
        ...prev,
        {
          who: "AI Teacher",
          text: "Excellent question! Let me address this clearly. The key principle here involves understanding the mathematical foundations and their practical applications in real neural network architectures.",
          color: CYAN,
        },
      ]);
      setTyping(false);
    }, 1500);
  };

  return (
    <div style={{ minHeight: "100vh", padding: "80px 0 0" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "32px 48px" }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 32,
          }}
        >
          <div>
            <p
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: 11,
                letterSpacing: "0.2em",
                color: CYAN,
                marginBottom: 8,
              }}
            >
              LIVE SESSION
            </p>
            <h1
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: "clamp(20px, 3vw, 32px)",
                fontWeight: 800,
                color: TEXT,
                margin: 0,
              }}
            >
              LIVE AI CLASSROOM
            </h1>
          </div>
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(239,68,68,0.15)",
                border: "1px solid rgba(239,68,68,0.4)",
                borderRadius: 999,
                padding: "8px 16px",
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "#EF4444",
                  animation: "pulseGlowCyan 1.5s infinite",
                }}
              />
              <span
                style={{
                  color: "#EF4444",
                  fontSize: 12,
                  fontFamily: "'Orbitron', sans-serif",
                  letterSpacing: "0.1em",
                }}
              >
                LIVE
              </span>
              <span style={{ color: MUTED, fontSize: 12 }}>{fmt(elapsed)}</span>
            </div>
            <div style={{ color: MUTED, fontSize: 13 }}>
              👥 {STUDENTS.filter((s) => s.active).length} active
            </div>
          </div>
        </div>

        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 24 }}
        >
          {/* Classroom view */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* Digital board */}
            <div
              style={{
                ...glassCard,
                background:
                  "linear-gradient(135deg, rgba(7,10,18,0.95), rgba(11,22,48,0.95))",
                borderColor: `${CYAN}30`,
                minHeight: 420,
                position: "relative",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Grid background */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  opacity: 0.08,
                  backgroundImage: `linear-gradient(${CYAN}30 1px, transparent 1px), linear-gradient(90deg, ${CYAN}30 1px, transparent 1px)`,
                  backgroundSize: "40px 40px",
                }}
              />

              {/* AI Teacher Avatar */}
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                  padding: "24px",
                }}
              >
                {/* Board content */}
                <div
                  style={{
                    position: "absolute",
                    top: 20,
                    left: 20,
                    right: 20,
                    background: "rgba(25,230,255,0.05)",
                    border: `1px solid ${CYAN}20`,
                    borderRadius: 12,
                    padding: "16px 20px",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Orbitron', sans-serif",
                      fontSize: 10,
                      color: CYAN,
                      marginBottom: 10,
                      letterSpacing: "0.1em",
                    }}
                  >
                    NEURAL NETWORK ARCHITECTURE
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      flexWrap: "wrap",
                    }}
                  >
                    {[
                      "INPUT\n(784)",
                      "HIDDEN\n(512)",
                      "HIDDEN\n(256)",
                      "OUTPUT\n(10)",
                    ].map((layer, i) => (
                      <div
                        key={layer}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                        }}
                      >
                        <div
                          style={{
                            padding: "8px 12px",
                            borderRadius: 8,
                            textAlign: "center",
                            background:
                              i === 0
                                ? `${CYAN}18`
                                : i === 3
                                  ? `${PURPLE}18`
                                  : "rgba(255,255,255,0.06)",
                            border: `1px solid ${i === 0 ? CYAN : i === 3 ? PURPLE : "rgba(255,255,255,0.15)"}40`,
                            fontSize: 10,
                            color: TEXT,
                            whiteSpace: "pre",
                            lineHeight: 1.3,
                          }}
                        >
                          {layer}
                        </div>
                        {i < 3 && (
                          <div style={{ color: CYAN, fontSize: 14 }}>→</div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* AI Teacher */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    right: 40,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  <div
                    style={{
                      width: 80,
                      height: 80,
                      borderRadius: "50%",
                      background: `linear-gradient(135deg, ${CYAN}25, ${PURPLE}25)`,
                      border: `2px solid ${CYAN}60`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 36,
                      boxShadow: `0 0 30px ${CYAN}50`,
                      animation: "avatarFloat 4s ease-in-out infinite",
                    }}
                  >
                    🤖
                  </div>
                  <div
                    style={{
                      fontFamily: "'Orbitron', sans-serif",
                      fontSize: 9,
                      color: CYAN,
                      letterSpacing: "0.1em",
                      marginTop: 6,
                    }}
                  >
                    AI TEACHER
                  </div>
                </div>
              </div>

              {/* Subtitles */}
              <div
                style={
                  {
                    padding: "14px 20px",
                    background: "rgba(0,0,0,0.6)",
                    borderTop: `1px solid ${CYAN}20`,
                    animation: "fadeIn 0.5s ease",
                    key: subIdx,
                  } as React.CSSProperties
                }
              >
                <p
                  style={{
                    color: TEXT,
                    fontSize: 13,
                    margin: 0,
                    lineHeight: 1.5,
                    textAlign: "center",
                  }}
                >
                  <span style={{ color: CYAN, fontWeight: 600 }}>
                    AI Teacher:{" "}
                  </span>
                  {SUBTITLES[subIdx]}
                </p>
              </div>
            </div>

            {/* Reactions + Participants */}
            <div style={{ display: "flex", gap: 16 }}>
              <div
                style={{
                  ...glassCard,
                  padding: "16px 24px",
                  display: "flex",
                  gap: 16,
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    color: MUTED,
                    fontSize: 12,
                    fontFamily: "'Orbitron', sans-serif",
                  }}
                >
                  REACTIONS:
                </span>
                {(Object.keys(reactions) as Array<keyof typeof reactions>).map(
                  (r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() =>
                        setReactions((prev) => ({ ...prev, [r]: prev[r] + 1 }))
                      }
                      style={{
                        background: "rgba(255,255,255,0.06)",
                        border: "1px solid rgba(255,255,255,0.12)",
                        borderRadius: 999,
                        padding: "7px 14px",
                        cursor: "pointer",
                        fontSize: 16,
                        color: TEXT,
                        transition: "all 0.2s",
                      }}
                      data-ocid={"classroom.button"}
                    >
                      {r}{" "}
                      <span
                        style={{
                          color: CYAN,
                          fontSize: 13,
                          fontWeight: 600,
                          marginLeft: 4,
                        }}
                      >
                        {reactions[r]}
                      </span>
                    </button>
                  ),
                )}
              </div>
              <div
                style={{
                  ...glassCard,
                  padding: "16px 20px",
                  flex: 1,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    fontFamily: "'Orbitron', sans-serif",
                    fontSize: 9,
                    color: PURPLE,
                    letterSpacing: "0.1em",
                    marginBottom: 10,
                  }}
                >
                  LIVE PARTICIPANTS
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: 8,
                    flexWrap: "nowrap",
                    overflow: "hidden",
                  }}
                >
                  {STUDENTS.map((s) => (
                    <div
                      key={s.name}
                      title={s.name}
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 4,
                        opacity: s.active ? 1 : 0.5,
                      }}
                    >
                      <div
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: "50%",
                          fontSize: 18,
                          border: s.active
                            ? `1px solid ${CYAN}50`
                            : "1px solid rgba(255,255,255,0.1)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          boxShadow: s.active ? `0 0 8px ${CYAN}30` : "none",
                        }}
                      >
                        {s.flag}
                      </div>
                      <span style={{ color: MUTED, fontSize: 9 }}>
                        {s.name.split(" ")[0]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Q&A Panel */}
          <div
            style={{
              ...glassCard,
              display: "flex",
              flexDirection: "column",
              height: 600,
            }}
            data-ocid="classroom.panel"
          >
            <div
              style={{
                padding: "18px 22px",
                borderBottom: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <div
                style={{
                  fontFamily: "'Orbitron', sans-serif",
                  fontSize: 11,
                  color: CYAN,
                  letterSpacing: "0.1em",
                }}
              >
                LIVE Q&A CHAT
              </div>
            </div>
            <div
              className="scrollbar-hide"
              style={{
                flex: 1,
                overflowY: "auto",
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              {chat.map((msg, i) => (
                <div
                  key={`chat-${i}-${msg.who.slice(0, 3)}`}
                  style={{
                    padding: "10px 14px",
                    borderRadius: 10,
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.07)",
                    borderLeft: `3px solid ${msg.color}`,
                  }}
                >
                  <div
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      color: msg.color,
                      marginBottom: 4,
                    }}
                  >
                    {msg.who}
                  </div>
                  <div style={{ color: TEXT, fontSize: 13, lineHeight: 1.5 }}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {typing && (
                <div
                  style={{
                    padding: "10px 14px",
                    borderLeft: `3px solid ${CYAN}`,
                  }}
                >
                  <div style={{ fontSize: 11, color: CYAN, marginBottom: 4 }}>
                    AI Teacher
                  </div>
                  <div style={{ display: "flex", gap: 4 }}>
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        style={{
                          width: 7,
                          height: 7,
                          borderRadius: "50%",
                          background: CYAN,
                          animation: `pulseGlowCyan 1s infinite ${i * 0.2}s`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>
            <div
              style={{
                padding: "14px 16px",
                borderTop: "1px solid rgba(255,255,255,0.08)",
                display: "flex",
                gap: 10,
              }}
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendQ()}
                placeholder="Ask the AI teacher..."
                data-ocid="classroom.input"
                style={{
                  flex: 1,
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 8,
                  padding: "10px 14px",
                  color: TEXT,
                  fontSize: 13,
                  outline: "none",
                  fontFamily: "inherit",
                }}
              />
              <button
                type="button"
                onClick={sendQ}
                data-ocid="classroom.primary_button"
                className="btn-neon-cyan"
                style={{ padding: "10px 16px", fontSize: 11 }}
              >
                ASK
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
