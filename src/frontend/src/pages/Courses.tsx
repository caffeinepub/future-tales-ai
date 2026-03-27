import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { CYAN, MAGENTA, MUTED, PURPLE, TEXT, glassCard } from "../styles/neon";

const ALL_COURSES = [
  // School Subjects
  {
    id: "1",
    title: "Mathematics: Calculus & Beyond",
    category: "School Subjects",
    teacher: "Prof. Aria Chen",
    lang: "🇺🇸🇮🇳🇨🇳",
    duration: "48h",
    difficulty: "Intermediate",
    color: CYAN,
  },
  {
    id: "2",
    title: "Advanced Physics: Quantum Mechanics",
    category: "School Subjects",
    teacher: "Dr. Nova Singh",
    lang: "🇺🇸🇬🇧🇮🇳",
    duration: "52h",
    difficulty: "Advanced",
    color: CYAN,
  },
  {
    id: "3",
    title: "English Literature & Writing",
    category: "School Subjects",
    teacher: "Ms. Luna Brooks",
    lang: "🇺🇸🇬🇧🇦🇺",
    duration: "36h",
    difficulty: "Beginner",
    color: CYAN,
  },
  {
    id: "4",
    title: "World History: Ancient to Modern",
    category: "School Subjects",
    teacher: "Prof. Atlas Reed",
    lang: "🇺🇸🇮🇳🇫🇷",
    duration: "44h",
    difficulty: "Intermediate",
    color: CYAN,
  },
  {
    id: "5",
    title: "Geography: Our Dynamic Earth",
    category: "School Subjects",
    teacher: "Dr. Terra Moss",
    lang: "🇺🇸🇬🇧🇨🇳",
    duration: "32h",
    difficulty: "Beginner",
    color: CYAN,
  },
  // Competitive Exams
  {
    id: "6",
    title: "UPSC Civil Services: Complete Prep",
    category: "Competitive Exams",
    teacher: "IAS Mentor Arun",
    lang: "🇮🇳🇺🇸",
    duration: "120h",
    difficulty: "Advanced",
    color: PURPLE,
  },
  {
    id: "7",
    title: "IAS Prelims: GS Paper Mastery",
    category: "Competitive Exams",
    teacher: "Prof. Sharma IRS",
    lang: "🇮🇳",
    duration: "80h",
    difficulty: "Advanced",
    color: PURPLE,
  },
  {
    id: "8",
    title: "GMAT: 750+ Score Strategy",
    category: "Competitive Exams",
    teacher: "Dr. Elite Prep",
    lang: "🇺🇸🇮🇳",
    duration: "60h",
    difficulty: "Advanced",
    color: PURPLE,
  },
  {
    id: "9",
    title: "GRE: Verbal & Quantitative Mastery",
    category: "Competitive Exams",
    teacher: "Ms. Score Pro",
    lang: "🇺🇸🇬🇧",
    duration: "55h",
    difficulty: "Intermediate",
    color: PURPLE,
  },
  // Programming
  {
    id: "10",
    title: "Python Programming: Zero to Hero",
    category: "Programming",
    teacher: "Dev Master Kai",
    lang: "🇺🇸🇮🇳🇨🇳🇯🇵",
    duration: "72h",
    difficulty: "Beginner",
    color: MAGENTA,
  },
  {
    id: "11",
    title: "JavaScript: Modern ES2026",
    category: "Programming",
    teacher: "Code Ninja Alex",
    lang: "🇺🇸🇬🇧🇩🇪",
    duration: "64h",
    difficulty: "Intermediate",
    color: MAGENTA,
  },
  {
    id: "12",
    title: "C++ Systems Programming",
    category: "Programming",
    teacher: "Systems Guru Rex",
    lang: "🇺🇸🇩🇪🇭🇰",
    duration: "80h",
    difficulty: "Advanced",
    color: MAGENTA,
  },
  {
    id: "13",
    title: "Java Enterprise Development",
    category: "Programming",
    teacher: "Enterprise Lead Sam",
    lang: "🇺🇸🇮🇳🇯🇵",
    duration: "76h",
    difficulty: "Intermediate",
    color: MAGENTA,
  },
  {
    id: "14",
    title: "Ethical Hacking & Penetration Testing",
    category: "Cybersecurity",
    teacher: "Hacker Pro Zion",
    lang: "🇺🇸🇬🇧🇮🇳",
    duration: "90h",
    difficulty: "Advanced",
    color: "#FF6B6B",
  },
  {
    id: "15",
    title: "Cybersecurity Fundamentals",
    category: "Cybersecurity",
    teacher: "SecureNet Nova",
    lang: "🇺🇸🇬🇧",
    duration: "48h",
    difficulty: "Intermediate",
    color: "#FF6B6B",
  },
  // AI & Data Science
  {
    id: "16",
    title: "Artificial Intelligence: Deep Learning",
    category: "AI & Data Science",
    teacher: "AI Scientist Lexa",
    lang: "🇺🇸🇮🇳🇨🇳🇯🇵",
    duration: "88h",
    difficulty: "Advanced",
    color: CYAN,
  },
  {
    id: "17",
    title: "Data Science with Python & R",
    category: "AI & Data Science",
    teacher: "Data Guru Mia",
    lang: "🇺🇸🇮🇳🇬🇧",
    duration: "70h",
    difficulty: "Intermediate",
    color: CYAN,
  },
  {
    id: "18",
    title: "Machine Learning Engineering",
    category: "AI & Data Science",
    teacher: "ML Pro Jordan",
    lang: "🇺🇸🇮🇳",
    duration: "84h",
    difficulty: "Advanced",
    color: CYAN,
  },
  // Business
  {
    id: "19",
    title: "Digital Marketing Mastery",
    category: "Business",
    teacher: "Marketing Maven Sara",
    lang: "🇺🇸🇬🇧🇪🇸",
    duration: "42h",
    difficulty: "Beginner",
    color: "#FFB800",
  },
  {
    id: "20",
    title: "Business Strategy & Innovation",
    category: "Business",
    teacher: "CEO Mentor Blake",
    lang: "🇺🇸🇬🇧🇨🇳",
    duration: "56h",
    difficulty: "Intermediate",
    color: "#FFB800",
  },
  {
    id: "21",
    title: "Entrepreneurship: Launch Your Startup",
    category: "Business",
    teacher: "Founder Elite Chris",
    lang: "🇺🇸🇮🇳🇬🇧",
    duration: "48h",
    difficulty: "Intermediate",
    color: "#FFB800",
  },
  // Creative
  {
    id: "22",
    title: "Video Editing: Professional Production",
    category: "Creative Skills",
    teacher: "Director Lux",
    lang: "🇺🇸🇬🇧🇨🇳",
    duration: "40h",
    difficulty: "Intermediate",
    color: "#FF6B6B",
  },
  {
    id: "23",
    title: "Graphic Design with Adobe Suite",
    category: "Creative Skills",
    teacher: "Designer Pro Eli",
    lang: "🇺🇸🇬🇧🇪🇸",
    duration: "44h",
    difficulty: "Beginner",
    color: "#FF6B6B",
  },
  {
    id: "24",
    title: "Content Creation & Social Media",
    category: "Creative Skills",
    teacher: "Creator Max Ray",
    lang: "🇺🇸🇬🇧🇦🇺",
    duration: "36h",
    difficulty: "Beginner",
    color: "#FF6B6B",
  },
];

const CATEGORIES = [
  "All",
  "School Subjects",
  "Competitive Exams",
  "Programming",
  "Cybersecurity",
  "AI & Data Science",
  "Business",
  "Creative Skills",
];
const DIFFICULTIES = ["All", "Beginner", "Intermediate", "Advanced"];

export function CoursesPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All");
  const [diff, setDiff] = useState("All");

  const filtered = ALL_COURSES.filter((c) => {
    const matchSearch =
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.teacher.toLowerCase().includes(search.toLowerCase());
    const matchCat = cat === "All" || c.category === cat;
    const matchDiff = diff === "All" || c.difficulty === diff;
    return matchSearch && matchCat && matchDiff;
  });

  const selectStyle: React.CSSProperties = {
    background: "rgba(18,22,34,0.8)",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: 10,
    padding: "10px 14px",
    color: TEXT,
    fontSize: 13,
    outline: "none",
    cursor: "pointer",
    fontFamily: "inherit",
    appearance: "none" as const,
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "100px 48px 80px",
        maxWidth: 1400,
        margin: "0 auto",
      }}
    >
      <div
        style={{ marginBottom: 48, animation: "fadeInDown 0.6s ease forwards" }}
      >
        <p
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: 11,
            letterSpacing: "0.2em",
            color: CYAN,
            marginBottom: 12,
          }}
        >
          EXPLORE KNOWLEDGE
        </p>
        <h1
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: "clamp(28px, 4vw, 48px)",
            fontWeight: 800,
            color: TEXT,
            margin: "0 0 16px",
          }}
        >
          COURSE CATALOG
        </h1>
        <p style={{ color: MUTED, fontSize: 15, margin: 0 }}>
          {ALL_COURSES.length} AI-powered courses across all disciplines
        </p>
      </div>

      {/* Filters */}
      <div
        style={{
          display: "flex",
          gap: 16,
          marginBottom: 40,
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="🔍 Search courses, teachers..."
          style={{
            flex: 1,
            minWidth: 240,
            background: "rgba(18,22,34,0.8)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 10,
            padding: "12px 18px",
            color: TEXT,
            fontSize: 14,
            outline: "none",
            fontFamily: "inherit",
          }}
          data-ocid="courses.search_input"
        />
        <select
          value={cat}
          onChange={(e) => setCat(e.target.value)}
          style={selectStyle}
          data-ocid="courses.select"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select
          value={diff}
          onChange={(e) => setDiff(e.target.value)}
          style={selectStyle}
          data-ocid="courses.select"
        >
          {DIFFICULTIES.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </div>

      {/* Results count */}
      <p
        style={{
          color: MUTED,
          fontSize: 13,
          marginBottom: 24,
          fontFamily: "'Orbitron', sans-serif",
          letterSpacing: "0.05em",
        }}
      >
        SHOWING {filtered.length} COURSES
      </p>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div
          data-ocid="courses.empty_state"
          style={{ textAlign: "center", padding: "80px 0", color: MUTED }}
        >
          <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
          <p style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 14 }}>
            NO COURSES FOUND
          </p>
          <p style={{ fontSize: 13 }}>Try adjusting your search or filters</p>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: 24,
          }}
          data-ocid="courses.list"
        >
          {filtered.map((course, i) => (
            <div
              key={course.id}
              data-ocid={`courses.item.${i + 1}`}
              className="glass-card"
              style={{
                padding: 0,
                overflow: "hidden",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.transform = "translateY(-4px)";
                el.style.borderColor = `${course.color}40`;
                el.style.boxShadow = `0 8px 32px ${course.color}15`;
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.transform = "translateY(0)";
                el.style.borderColor = "rgba(255,255,255,0.1)";
                el.style.boxShadow = "none";
              }}
            >
              {/* Course color bar */}
              <div
                style={{
                  height: 4,
                  background: `linear-gradient(90deg, ${course.color}, ${course.color}60)`,
                }}
              />
              <div style={{ padding: "24px 22px" }}>
                {/* Category + Difficulty */}
                <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      fontFamily: "'Orbitron', sans-serif",
                      color: course.color,
                      background: `${course.color}18`,
                      border: `1px solid ${course.color}40`,
                      borderRadius: 999,
                      padding: "3px 10px",
                    }}
                  >
                    {course.category}
                  </span>
                  <span
                    style={{
                      fontSize: 10,
                      fontFamily: "'Orbitron', sans-serif",
                      color: MUTED,
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 999,
                      padding: "3px 10px",
                    }}
                  >
                    {course.difficulty}
                  </span>
                </div>

                <h3
                  style={{
                    color: TEXT,
                    fontSize: 15,
                    fontWeight: 700,
                    margin: "0 0 12px",
                    lineHeight: 1.4,
                  }}
                >
                  {course.title}
                </h3>

                {/* Teacher */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    marginBottom: 16,
                  }}
                >
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      background: `${course.color}20`,
                      border: `1px solid ${course.color}40`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 13,
                    }}
                  >
                    🤖
                  </div>
                  <span style={{ color: MUTED, fontSize: 12 }}>
                    {course.teacher}
                  </span>
                </div>

                {/* Meta */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 18,
                  }}
                >
                  <span style={{ color: MUTED, fontSize: 12 }}>
                    ⏱ {course.duration}
                  </span>
                  <span style={{ fontSize: 13 }}>{course.lang}</span>
                </div>

                <button
                  type="button"
                  onClick={() => navigate({ to: `/course/${course.id}` })}
                  data-ocid={`courses.primary_button.${i + 1}`}
                  className="btn-neon-cyan"
                  style={{
                    width: "100%",
                    padding: "10px",
                    fontSize: 11,
                    letterSpacing: "0.06em",
                    background: `linear-gradient(135deg, ${course.color}DD, ${course.color}99)`,
                    boxShadow: `0 0 16px ${course.color}40`,
                  }}
                >
                  ENROLL NOW
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
