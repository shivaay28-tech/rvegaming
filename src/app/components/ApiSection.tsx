"use client";

export default function ApiSection() {
  return (
    <section
      id="api-section"
      style={{
        background: "var(--bg2)",
        padding: "0 0 70px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative 3D shape on the left — matches reference */}
      <div
        style={{
          position: "absolute",
          left: "-40px",
          top: "50%",
          transform: "translateY(-50%)",
          width: "220px",
          height: "220px",
          background: "linear-gradient(135deg, rgba(168,85,247,0.15), rgba(96,165,250,0.08))",
          borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%",
          filter: "blur(2px)",
          border: "1px solid rgba(168,85,247,0.2)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "1300px",
          margin: "0 auto",
          padding: "0 32px",
        }}
      >
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.08)",
            paddingTop: "56px",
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
              marginBottom: "20px",
            }}
          >
            POWERFUL APIs
          </h2>
          <p
            className="font-barlow"
            style={{
              fontSize: "clamp(13px, 1.5vw, 15px)",
              color: "rgba(255,255,255,0.55)",
              lineHeight: 1.75,
              maxWidth: "680px",
              fontFamily: "'Courier New', monospace",
              letterSpacing: "0.3px",
            }}
          >
            Built for flexibility, speed, and seamless integration, our powerful
            API suite connects your platform with our solutions, enabling
            everything from real-time data sharing to advanced player analytics.
          </p>
        </div>
      </div>
    </section>
  );
}
