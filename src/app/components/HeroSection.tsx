"use client";

import Link from "next/link";

export default function HeroSection() {
  return (
    <section
      id="hero"
      style={{
        position: "relative",
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        alignItems: "flex-end",
        overflow: "hidden",
      }}
    >
      {/* Background image */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "url('/hero-bg.png')",
          backgroundSize: "cover",
          backgroundPosition: "center top",
          backgroundRepeat: "no-repeat",
          filter: "brightness(0.55)",
        }}
      />

      {/* Dark gradient overlay — left side stronger */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to right, rgba(10,11,20,0.85) 40%, rgba(10,11,20,0.2) 100%), linear-gradient(to top, rgba(10,11,20,0.9) 0%, transparent 50%)",
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1300px",
          margin: "0 auto",
          padding: "0 32px 80px",
          width: "100%",
          paddingTop: "180px",
        }}
      >
        {/* Big headline */}
        <h1
          className="font-barlow-cond"
          style={{
            fontSize: "clamp(52px, 9vw, 100px)",
            fontWeight: 900,
            lineHeight: 0.95,
            letterSpacing: "2px",
            textTransform: "uppercase",
            color: "white",
            maxWidth: "780px",
            marginBottom: "32px",
            textShadow: "0 4px 30px rgba(0,0,0,0.5)",
          }}
        >
          ELEGANT AND RELIABLE{" "}
          <span style={{ display: "inline-block" }}>iGAMING</span>{" "}
          <span style={{ display: "inline-block" }}>SOLUTION PROVIDER</span>
        </h1>

        {/* CTA Button */}
        <Link
          href="https://dollar365.com"
          target="_blank"
          rel="noopener noreferrer"
          id="hero-cta-btn"
          className="font-barlow-cond"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "14px",
            padding: "14px 32px",
            borderRadius: "100px",
            background: "rgba(255,255,255,0.12)",
            border: "1.5px solid rgba(255,255,255,0.45)",
            backdropFilter: "blur(10px)",
            color: "white",
            fontSize: "16px",
            fontWeight: 700,
            letterSpacing: "2px",
            textDecoration: "none",
            textTransform: "uppercase",
            transition: "all 0.3s",
            marginBottom: "28px",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.background = "rgba(168,85,247,0.35)";
            (e.currentTarget as HTMLElement).style.borderColor = "#a855f7";
            (e.currentTarget as HTMLElement).style.boxShadow = "0 0 30px rgba(168,85,247,0.4)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.12)";
            (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.45)";
            (e.currentTarget as HTMLElement).style.boxShadow = "none";
          }}
        >
          GET PRESENTATION
          <span
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "50%",
              background: "rgba(168,85,247,0.7)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "16px",
            }}
          >
            »
          </span>
        </Link>

        {/* Tagline with left border accent */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: "14px",
            maxWidth: "480px",
          }}
        >
          <div
            style={{
              width: "3px",
              minHeight: "52px",
              background: "linear-gradient(to bottom, #a855f7, #60a5fa)",
              borderRadius: "2px",
              flexShrink: 0,
              marginTop: "2px",
            }}
          />
          <p
            className="font-barlow"
            style={{
              fontSize: "clamp(14px, 1.8vw, 17px)",
              color: "rgba(255,255,255,0.85)",
              lineHeight: 1.6,
              fontWeight: 400,
            }}
          >
            Experience the excellence of RV Gaming with our captivating Live Casino solutions.
          </p>
        </div>
      </div>
    </section>
  );
}
