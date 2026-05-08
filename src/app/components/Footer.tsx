"use client";

export default function Footer() {
  return (
    <footer
      id="footer"
      style={{
        background: "var(--bg2)",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "18px 48px",
        textAlign: "center",
      }}
    >
      <p
        className="font-barlow"
        style={{
          fontSize: "13px",
          color: "rgba(255,255,255,0.32)",
          letterSpacing: "0.3px",
        }}
      >
        RV Gaming Copyright © {new Date().getFullYear()} | RV Gaming
      </p>
    </footer>
  );
}
