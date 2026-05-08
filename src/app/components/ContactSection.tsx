"use client";

import Link from "next/link";

/* ── Telegram SVG ── */
const TelegramIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path d="M21.944 3.103L18.663 19.39c-.243 1.07-.878 1.335-1.781.832l-4.917-3.618-2.374 2.283c-.262.262-.482.482-.989.482l.354-5.003 9.128-8.241c.397-.354-.086-.55-.617-.196L5.996 13.73l-4.847-1.516c-1.054-.33-1.075-1.054.22-1.56L20.41 1.562c.878-.33 1.647.197 1.534 1.541z"
      fill="currentColor"/>
  </svg>
);

/* ── LinkedIn SVG ── */
const LinkedInIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="4" cy="4" r="2" stroke="currentColor" strokeWidth="2"/>
  </svg>
);

/* ── Gaming Curaçao colourful GC logo ── */
const GCLogo = () => (
  <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
    {/* Outer circle gradient */}
    <defs>
      <linearGradient id="gc1" x1="0" y1="0" x2="72" y2="72" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#f43f5e"/>
        <stop offset="40%" stopColor="#a855f7"/>
        <stop offset="100%" stopColor="#3b82f6"/>
      </linearGradient>
    </defs>
    <circle cx="36" cy="36" r="35" fill="url(#gc1)"/>
    <circle cx="36" cy="36" r="28" fill="rgba(10,11,20,0.5)"/>
    <text x="36" y="43" textAnchor="middle" fill="white"
      fontSize="20" fontWeight="900" fontFamily="'Barlow Condensed', sans-serif" letterSpacing="-0.5px">
      GC
    </text>
  </svg>
);

export default function ContactSection() {
  return (
    <section
      id="contact"
      style={{ background: "var(--bg2)", padding: "60px 0 0" }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px 60px" }}>
        <div style={{
          borderTop: "1px solid rgba(255,255,255,0.08)",
          paddingTop: "56px",
          display: "grid",
          gridTemplateColumns: "1fr 1.8fr",
          gap: "40px",
          alignItems: "center",
        }}>

          {/* ── Left: Contact Us + social icons ── */}
          <div>
            <h2 className="font-barlow-cond" style={{
              fontSize: "clamp(28px, 4vw, 44px)",
              fontWeight: 900,
              color: "white",
              letterSpacing: "0.5px",
              marginBottom: "28px",
            }}>
              Contact Us
            </h2>

            <div style={{ display: "flex", gap: "12px" }}>
              {/* Telegram */}
              <a href="https://t.me/" id="contact-telegram" aria-label="Telegram" target="_blank" rel="noopener noreferrer"
                style={{
                  width: "52px", height: "52px", borderRadius: "8px",
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  textDecoration: "none", transition: "all 0.25s", color: "white",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(168,85,247,0.2)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(168,85,247,0.5)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.07)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.12)";
                }}
              >
                <TelegramIcon />
              </a>

              {/* LinkedIn */}
              <a href="https://linkedin.com/" id="contact-linkedin" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"
                style={{
                  width: "52px", height: "52px", borderRadius: "8px",
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  textDecoration: "none", transition: "all 0.25s", color: "white",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(168,85,247,0.2)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(168,85,247,0.5)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.07)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.12)";
                }}
              >
                <LinkedInIcon />
              </a>
            </div>
          </div>

          {/* ── Right: Gaming Curaçao license card ── */}
          <div style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "16px",
            padding: "28px 32px",
            display: "flex",
            alignItems: "center",
            gap: "24px",
          }}>
            <GCLogo />
            <div>
              <p className="font-barlow-cond" style={{
                fontSize: "12px", color: "rgba(255,255,255,0.45)",
                letterSpacing: "2.5px", textTransform: "uppercase", marginBottom: "6px",
              }}>
                GAMING CURACAO
              </p>
              <h3 className="font-barlow-cond" style={{
                fontSize: "clamp(18px, 2.2vw, 26px)",
                fontWeight: 800, color: "white", letterSpacing: "0.3px",
              }}>
                We are licensed to operate casino
              </h3>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
