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

const FAQS = [
  {
    q: "How does the AI teacher deliver lessons?",
    a: "Our AI teachers use advanced text-to-speech synthesis combined with real-time animated visual content. They adapt their teaching style, pace, and language to each student automatically based on learning patterns and preferences.",
  },
  {
    q: "Is Future Tales AI free to use?",
    a: "Yes! All core courses, live classes, recorded lessons, and AI Mentor chat are completely free. We believe education should be accessible to everyone regardless of financial situation.",
  },
  {
    q: "How does real-time language translation work?",
    a: "During live classes, our system automatically detects your preferred language and delivers both translated audio and subtitles simultaneously. The AI teacher speaks in your language while other students hear it in theirs — all in real-time.",
  },
  {
    q: "Can I earn a recognized certificate?",
    a: "Yes! Upon completing a course and passing the final assessment, you receive a digital certificate with a unique verification ID. While our certificates are issued by Future Tales AI, they demonstrate verified skill competency to employers.",
  },
  {
    q: "What happens if I miss a live class?",
    a: "No worries! Every live AI classroom session is automatically recorded and made available in the Recorded Lessons section within a few hours. You can watch at your own pace, with chapter markers, subtitles, and speed controls.",
  },
];

export function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [open, setOpen] = useState<number | null>(null);
  const [focus, setFocus] = useState<string | null>(null);

  const inp = (f: string): React.CSSProperties => ({
    ...neonInput,
    borderColor: focus === f ? CYAN : "rgba(255,255,255,0.15)",
    boxShadow: focus === f ? "0 0 12px rgba(25,230,255,0.3)" : "none",
  });

  const set =
    (k: string) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [k]: e.target.value }));

  const submit = () => {
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all required fields");
      return;
    }
    toast.success("Message sent! We will reply within 24 hours 🚀");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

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
          REACH OUT
        </p>
        <h1
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: "clamp(32px, 5vw, 60px)",
            fontWeight: 800,
            color: "#E9EEF7",
            margin: "0 0 16px",
          }}
        >
          GET IN TOUCH
        </h1>
        <p style={{ color: MUTED, fontSize: 16, lineHeight: 1.7 }}>
          Have questions? We\'d love to hear from you. Send us a message and
          we\'ll respond as soon as possible.
        </p>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "64px" }}>
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}
        >
          {/* Contact Form */}
          <div>
            <h2
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: 14,
                letterSpacing: "0.1em",
                color: CYAN,
                margin: "0 0 28px",
              }}
            >
              SEND A MESSAGE
            </h2>
            <div
              style={{ display: "flex", flexDirection: "column", gap: 18 }}
              data-ocid="contact.panel"
            >
              {[
                {
                  k: "name",
                  label: "YOUR NAME *",
                  type: "text",
                  placeholder: "John Doe",
                },
                {
                  k: "email",
                  label: "EMAIL ADDRESS *",
                  type: "email",
                  placeholder: "your@email.com",
                },
                {
                  k: "subject",
                  label: "SUBJECT",
                  type: "text",
                  placeholder: "How can we help?",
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
                    type={f.type}
                    value={form[f.k as keyof typeof form] as string}
                    onChange={set(f.k)}
                    onFocus={() => setFocus(f.k)}
                    onBlur={() => setFocus(null)}
                    placeholder={f.placeholder}
                    style={inp(f.k)}
                    data-ocid="contact.input"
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
                  MESSAGE *
                </div>
                <textarea
                  value={form.message}
                  onChange={set("message")}
                  onFocus={() => setFocus("message")}
                  onBlur={() => setFocus(null)}
                  placeholder="Tell us more about your question or feedback..."
                  rows={5}
                  style={{ ...inp("message"), resize: "vertical" as const }}
                  data-ocid="contact.textarea"
                />
              </div>
              <button
                type="button"
                onClick={submit}
                data-ocid="contact.submit_button"
                className="btn-neon-cyan"
                style={{ padding: "14px 32px", fontSize: 13 }}
              >
                SEND MESSAGE →
              </button>
            </div>
          </div>

          {/* Contact Info + FAQ */}
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {[
              {
                icon: "📧",
                title: "EMAIL",
                val: "support@futuretalesai.com",
                color: CYAN,
              },
              {
                icon: "📞",
                title: "PHONE",
                val: "+1 (800) 555-0199",
                color: PURPLE,
              },
              {
                icon: "📍",
                title: "ADDRESS",
                val: "100 AI Boulevard, San Francisco, CA 94105",
                color: "#FFB800",
              },
            ].map((c) => (
              <div
                key={c.title}
                style={{
                  ...glassCard,
                  padding: "20px 24px",
                  display: "flex",
                  gap: 16,
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    fontSize: 22,
                    background: `${c.color}18`,
                    border: `1px solid ${c.color}40`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {c.icon}
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "'Orbitron', sans-serif",
                      fontSize: 10,
                      letterSpacing: "0.1em",
                      color: c.color,
                      marginBottom: 4,
                    }}
                  >
                    {c.title}
                  </div>
                  <div style={{ color: "#E9EEF7", fontSize: 14 }}>{c.val}</div>
                </div>
              </div>
            ))}

            {/* FAQ */}
            <div style={{ ...glassCard, padding: 28 }}>
              <h3
                style={{
                  fontFamily: "'Orbitron', sans-serif",
                  fontSize: 12,
                  color: PURPLE,
                  margin: "0 0 20px",
                  letterSpacing: "0.1em",
                }}
              >
                FREQUENTLY ASKED
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                {FAQS.map((faq, i) => (
                  <div key={faq.q.slice(0, 20)}>
                    <button
                      type="button"
                      onClick={() => setOpen(open === i ? null : i)}
                      data-ocid={`contact.item.${i + 1}`}
                      style={{
                        width: "100%",
                        padding: "12px 0",
                        background: "none",
                        border: "none",
                        borderBottom: "1px solid rgba(255,255,255,0.06)",
                        cursor: "pointer",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        color: open === i ? CYAN : "#E9EEF7",
                        fontSize: 13,
                        textAlign: "left",
                        fontFamily: "inherit",
                        transition: "color 0.2s",
                      }}
                    >
                      {faq.q}
                      <span
                        style={{
                          color: CYAN,
                          fontSize: 14,
                          flexShrink: 0,
                          marginLeft: 8,
                        }}
                      >
                        {open === i ? "−" : "+"}
                      </span>
                    </button>
                    {open === i && (
                      <div
                        style={{
                          padding: "12px 0 16px",
                          color: MUTED,
                          fontSize: 13,
                          lineHeight: 1.7,
                          animation: "fadeInUp 0.3s ease forwards",
                        }}
                      >
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
