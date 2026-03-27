import { CYAN, MUTED, PURPLE, TEXT, glassCard } from "../styles/neon";

const SECTIONS = [
  {
    title: "1. INTRODUCTION",
    content:
      "Future Tales AI (“we,” “our,” or “us”) is committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our platform at futuretalesai.com and use our AI-powered educational services. Please read this policy carefully. If you disagree with its terms, please discontinue use of our platform. We reserve the right to make changes to this Privacy Policy at any time and for any reason.",
  },
  {
    title: "2. INFORMATION WE COLLECT",
    content:
      "We collect information that you provide directly to us, including: (a) Account Information: When you create an account, we collect your name, email address, password, country, and preferred language. (b) Profile Information: Profile picture, learning preferences, and demographic information you optionally provide. (c) Learning Data: Course enrollment, lesson completion status, quiz answers, progress metrics, and interaction data with AI teachers. (d) Communications: Messages sent to our AI Mentor, support requests, and contact form submissions. (e) Usage Data: Pages visited, features used, time spent, click patterns, and device/browser information collected automatically.",
  },
  {
    title: "3. HOW WE USE YOUR DATA",
    content:
      "We use the information we collect to: deliver, personalize, and improve our educational services; provide AI-powered adaptive learning experiences tailored to your skill level and learning style; deliver real-time translated content in your preferred language; process transactions and send related information; send push notifications and emails about course updates, new classes, and platform announcements (you may opt-out at any time); analyze usage patterns to improve platform functionality; detect and prevent fraudulent activity; comply with legal obligations; and respond to your inquiries and support requests.",
  },
  {
    title: "4. COOKIES AND TRACKING",
    content:
      "We use cookies and similar tracking technologies to track activity on our platform and hold certain information. Cookies are files with small amounts of data that may include an anonymous unique identifier. We use: (a) Essential Cookies: Required for the platform to function, including authentication and session management. (b) Performance Cookies: Help us understand how visitors interact with our platform. (c) Preference Cookies: Remember your settings such as preferred language, playback speed, and UI preferences. (d) Analytics Cookies: Google Analytics and similar tools to measure platform performance. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent, though some features may not function properly as a result.",
  },
  {
    title: "5. THIRD-PARTY SERVICES",
    content:
      "Our platform may contain links to third-party websites and services. We may use third-party providers for: cloud hosting and data storage (encrypted and GDPR-compliant); payment processing (Stripe, with PCI DSS compliance); analytics (Google Analytics, Mixpanel); communication tools (SendGrid for email); and AI model providers (OpenAI, Anthropic). We do not sell, trade, or rent your personal information to third parties for their marketing purposes. All third-party service providers are bound by data processing agreements that comply with applicable privacy laws.",
  },
  {
    title: "6. DATA SECURITY",
    content:
      "We implement industry-standard security measures to protect your personal information, including: TLS/SSL encryption for all data in transit; AES-256 encryption for data at rest; regular security audits and penetration testing; strict access controls and authentication requirements; and incident response procedures for potential data breaches. However, no method of transmission over the internet or electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your personal data, we cannot guarantee absolute security.",
  },
  {
    title: "7. YOUR RIGHTS",
    content:
      "Depending on your location, you may have the following rights regarding your personal data: (a) Access: Request a copy of the personal data we hold about you. (b) Rectification: Request correction of inaccurate or incomplete data. (c) Erasure: Request deletion of your personal data (“right to be forgotten”). (d) Portability: Receive your data in a structured, machine-readable format. (e) Restriction: Request that we limit processing of your data. (f) Objection: Object to processing based on legitimate interests. (g) Withdrawal of Consent: Withdraw consent at any time for consent-based processing. To exercise any of these rights, contact us at privacy@futuretalesai.com. We will respond within 30 days.",
  },
  {
    title: "8. CHILDREN'S PRIVACY",
    content: `Future Tales AI is designed to be used by learners of all ages. For users under the age of 13 (or applicable age of consent in your jurisdiction), we require verifiable parental consent before collecting any personal information. Parents may review, delete, or refuse further collection of their child\'s information by contacting us at privacy@futuretalesai.com. We do not knowingly collect personal information from children under 13 without parental consent.`,
  },
  {
    title: "9. CONTACT US",
    content:
      "If you have questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact our Privacy Team: Email: privacy@futuretalesai.com | Data Protection Officer: dpo@futuretalesai.com | Mailing Address: Future Tales AI, Attn: Privacy Team, 100 AI Boulevard, San Francisco, CA 94105, USA. This Privacy Policy was last updated on March 27, 2026.",
  },
];

export function PrivacyPage() {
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
          LEGAL
        </p>
        <h1
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: "clamp(28px, 4vw, 52px)",
            fontWeight: 800,
            color: TEXT,
            margin: "0 0 16px",
          }}
        >
          PRIVACY POLICY
        </h1>
        <p style={{ color: MUTED, fontSize: 14 }}>
          Last Updated: March 27, 2026
        </p>
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "64px" }}>
        <div
          style={{
            ...glassCard,
            padding: "20px 28px",
            marginBottom: 40,
            background: "rgba(25,230,255,0.06)",
            borderColor: `${CYAN}30`,
          }}
        >
          <p
            style={{
              color: "#E9EEF7",
              fontSize: 14,
              lineHeight: 1.7,
              margin: 0,
            }}
          >
            <strong style={{ color: CYAN }}>Summary:</strong> We collect only
            what we need to provide you great AI education. We do not sell your
            data. We protect it with industry-standard security. You have full
            control over your information at any time.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          {SECTIONS.map((s) => (
            <div key={s.title} style={{ ...glassCard, padding: 32 }}>
              <h2
                style={{
                  fontFamily: "'Orbitron', sans-serif",
                  fontSize: 13,
                  letterSpacing: "0.08em",
                  color: CYAN,
                  margin: "0 0 16px",
                  textShadow: `0 0 10px ${CYAN}50`,
                }}
              >
                {s.title}
              </h2>
              <p
                style={{
                  color: MUTED,
                  fontSize: 14,
                  lineHeight: 1.9,
                  margin: 0,
                }}
              >
                {s.content}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
