"use client";

const reasons = [
  {
    id: "scalable",
    title: "Scalable Solutions",
    desc: "Our platform is adaptable to operators of all sizes, from emerging brands to established names.",
    icon: "🎮",
  },
  {
    id: "integration",
    title: "Seamless Integration",
    desc: "Quick and smooth onboarding, ensuring you can go live without a hitch.",
    icon: "🎲",
  },
  {
    id: "engagement",
    title: "Player–Engagement Focus",
    desc: "We create captivating and interactive gaming experiences to increase player retention and lifetime value.",
    icon: "🛡️",
  },
  {
    id: "customizable",
    title: "Customizable Solutions",
    desc: "Tailored experiences that fit your brand identity and cater to your player base.",
    icon: "🏆",
  },
  {
    id: "rewards",
    title: "Exclusive rewards",
    desc: "Unlock special bonuses, promotions, and VIP perks.",
    icon: "🎁",
  },
  {
    id: "support",
    title: "24X7 dedicated team",
    desc: "Always here to assist",
    icon: "🕐",
  },
];

export default function WhySection() {
  return (
    <section
      id="why-rv"
      style={{
        background: "var(--bg2)",
        padding: "0",
      }}
    >
      {/* Section heading */}
      <div
        style={{
          maxWidth: "1300px",
          margin: "0 auto",
          padding: "70px 32px 0",
        }}
      >
        <h2
          className="font-barlow-cond"
          style={{
            fontSize: "clamp(32px, 5vw, 52px)",
            fontWeight: 900,
            color: "white",
            letterSpacing: "1px",
            textTransform: "uppercase",
            marginBottom: "8px",
          }}
        >
          WHY RV GAMING
        </h2>
      </div>

      {/* List of reasons */}
      <div
        style={{
          maxWidth: "1300px",
          margin: "0 auto",
          padding: "0 32px 70px",
        }}
      >
        {reasons.map((r, i) => (
          <div
            key={r.id}
            id={`why-${r.id}`}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "28px 0",
              borderBottom: i < reasons.length - 1 ? "1px solid rgba(255,255,255,0.08)" : "none",
              gap: "24px",
            }}
          >
            {/* Left: text */}
            <div style={{ flex: 1 }}>
              <h3
                className="font-barlow-cond"
                style={{
                  fontSize: "clamp(20px, 2.5vw, 28px)",
                  fontWeight: 800,
                  color: "white",
                  letterSpacing: "0.5px",
                  marginBottom: "6px",
                  textTransform: "uppercase",
                }}
              >
                {r.title}
              </h3>
              <p
                className="font-barlow"
                style={{
                  fontSize: "clamp(13px, 1.5vw, 15px)",
                  color: "rgba(255,255,255,0.5)",
                  lineHeight: 1.65,
                  maxWidth: "820px",
                  fontFamily: "'Courier New', monospace",
                  letterSpacing: "0.3px",
                }}
              >
                {r.desc}
              </p>
            </div>

            {/* Right: icon badge */}
            <div
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "12px",
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "26px",
                flexShrink: 0,
              }}
            >
              {r.icon}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
