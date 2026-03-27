import { CYAN, MAGENTA, MUTED, PURPLE, TEXT, glassCard } from "../styles/neon";

const TEAM = [
  {
    name: "Dr. Aria Nova",
    role: "Founder & CEO",
    avatar: "👩‍💻",
    country: "🇺🇸 San Francisco",
  },
  {
    name: "Prof. Kiran Mehta",
    role: "Chief AI Officer",
    avatar: "🧑‍🔬",
    country: "🇮🇳 Bangalore",
  },
  {
    name: "Yuki Tanaka",
    role: "Head of Learning Design",
    avatar: "👩‍🎨",
    country: "🇯🇵 Tokyo",
  },
  {
    name: "Marcus Reed",
    role: "Director of Engineering",
    avatar: "🧑‍💻",
    country: "🇬🇧 London",
  },
];

const VALUES = [
  {
    icon: "🌍",
    title: "Global Accessibility",
    desc: "Education should transcend borders, languages, and economic barriers. We build for everyone.",
  },
  {
    icon: "🤖",
    title: "AI-First Learning",
    desc: "We believe AI will democratize world-class education for every student on the planet.",
  },
  {
    icon: "🏆",
    title: "Student Success",
    desc: "Every feature, every decision is guided by one question: does this help our students succeed?",
  },
  {
    icon: "🔮",
    title: "Continuous Innovation",
    desc: "Learning is evolving faster than ever. We stay at the bleeding edge so our students always have the best.",
  },
];

export function AboutPage() {
  return (
    <div style={{ minHeight: "100vh", padding: "80px 0" }}>
      {/* Hero */}
      <div
        style={{
          background:
            "linear-gradient(135deg, rgba(25,230,255,0.08), rgba(178,76,255,0.08))",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          padding: "80px 64px",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: 11,
            letterSpacing: "0.2em",
            color: CYAN,
            marginBottom: 16,
          }}
        >
          OUR STORY
        </p>
        <h1
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: "clamp(32px, 5vw, 60px)",
            fontWeight: 800,
            color: TEXT,
            margin: "0 0 24px",
          }}
        >
          ABOUT{" "}
          <span style={{ color: CYAN, textShadow: `0 0 20px ${CYAN}` }}>
            FUTURE TALES AI
          </span>
        </h1>
        <p
          style={{
            color: MUTED,
            fontSize: 18,
            lineHeight: 1.8,
            maxWidth: 700,
            margin: "0 auto",
          }}
        >
          We are on a mission to make world-class education available to every
          human being, in every language, anywhere on earth — powered by
          artificial intelligence.
        </p>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 64px" }}>
        {/* Mission */}
        <div
          style={{
            ...glassCard,
            padding: "48px",
            marginBottom: 64,
            background:
              "linear-gradient(135deg, rgba(25,230,255,0.06), rgba(178,76,255,0.06))",
            borderColor: `${CYAN}25`,
          }}
        >
          <p
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: 11,
              letterSpacing: "0.2em",
              color: PURPLE,
              marginBottom: 16,
            }}
          >
            OUR MISSION
          </p>
          <h2
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: "clamp(22px, 3vw, 36px)",
              fontWeight: 800,
              color: TEXT,
              margin: "0 0 20px",
            }}
          >
            DEMOCRATIZING EDUCATION THROUGH AI
          </h2>
          <p
            style={{
              color: MUTED,
              fontSize: 16,
              lineHeight: 1.9,
              margin: "0 0 16px",
            }}
          >
            Future Tales AI was founded in 2024 with a single, powerful belief:
            the quality of education you receive should not depend on where you
            were born, how much money your family has, or what language you
            speak.
          </p>
          <p style={{ color: MUTED, fontSize: 16, lineHeight: 1.9, margin: 0 }}>
            By combining cutting-edge large language models, real-time voice
            synthesis, and adaptive learning algorithms, we have built a
            platform where an AI teacher can deliver a world-class physics
            lesson to a student in rural India in Hindi, and simultaneously
            teach that same lesson to a student in Brazil in Portuguese — with
            zero compromise in quality.
          </p>
        </div>

        {/* Team */}
        <div style={{ marginBottom: 64 }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: 11,
                letterSpacing: "0.2em",
                color: CYAN,
                marginBottom: 16,
              }}
            >
              THE PEOPLE
            </p>
            <h2
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: "clamp(24px, 3.5vw, 40px)",
                fontWeight: 800,
                color: TEXT,
                margin: 0,
              }}
            >
              MEET OUR TEAM
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 24,
            }}
          >
            {TEAM.map((m) => (
              <div
                key={m.name}
                style={{ ...glassCard, padding: 32, textAlign: "center" }}
              >
                <div
                  style={{
                    width: 80,
                    height: 80,
                    borderRadius: "50%",
                    margin: "0 auto 16px",
                    background: `linear-gradient(135deg, ${CYAN}20, ${PURPLE}20)`,
                    border: `2px solid ${CYAN}40`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 36,
                    boxShadow: `0 0 20px ${CYAN}20`,
                  }}
                >
                  {m.avatar}
                </div>
                <h3
                  style={{
                    color: TEXT,
                    fontSize: 16,
                    fontWeight: 700,
                    margin: "0 0 6px",
                  }}
                >
                  {m.name}
                </h3>
                <p
                  style={{
                    color: CYAN,
                    margin: "0 0 8px",
                    fontFamily: "'Orbitron', sans-serif",
                    fontSize: 11,
                    letterSpacing: "0.06em",
                  }}
                >
                  {m.role}
                </p>
                <p style={{ color: MUTED, fontSize: 12 }}>{m.country}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div style={{ marginBottom: 64 }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: 11,
                letterSpacing: "0.2em",
                color: PURPLE,
                marginBottom: 16,
              }}
            >
              WHAT WE STAND FOR
            </p>
            <h2
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: "clamp(24px, 3.5vw, 40px)",
                fontWeight: 800,
                color: TEXT,
                margin: 0,
              }}
            >
              OUR VALUES
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 24,
            }}
          >
            {VALUES.map((v) => (
              <div key={v.title} style={{ ...glassCard, padding: 32 }}>
                <div style={{ fontSize: 36, marginBottom: 16 }}>{v.icon}</div>
                <h3
                  style={{
                    fontFamily: "'Orbitron', sans-serif",
                    fontSize: 13,
                    letterSpacing: "0.06em",
                    color: CYAN,
                    margin: "0 0 12px",
                  }}
                >
                  {v.title}
                </h3>
                <p
                  style={{
                    color: MUTED,
                    fontSize: 14,
                    lineHeight: 1.7,
                    margin: 0,
                  }}
                >
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div
          style={{
            ...glassCard,
            padding: 48,
            textAlign: "center",
            background:
              "linear-gradient(135deg, rgba(25,230,255,0.06), rgba(178,76,255,0.06))",
            borderColor: `${PURPLE}25`,
          }}
        >
          <p
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: 11,
              letterSpacing: "0.2em",
              color: MAGENTA,
              marginBottom: 32,
            }}
          >
            BY THE NUMBERS
          </p>
          <div
            style={{
              display: "flex",
              justifyContent: "space-around",
              flexWrap: "wrap",
              gap: 32,
            }}
          >
            {[
              ["50,000+", "Students Worldwide"],
              ["120+", "AI Courses"],
              ["50+", "Languages Supported"],
              ["4.9/5", "Average Rating"],
            ].map(([val, lbl]) => (
              <div key={lbl}>
                <div
                  style={{
                    fontFamily: "'Orbitron', sans-serif",
                    fontSize: 32,
                    fontWeight: 900,
                    color: CYAN,
                    textShadow: `0 0 20px ${CYAN}`,
                  }}
                >
                  {val}
                </div>
                <div style={{ color: MUTED, fontSize: 13, marginTop: 6 }}>
                  {lbl}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const _MAGENTA = "#FF4FD8";
