"use client";

import Link from "next/link";

const products = [
  {
    id: "casino",
    icon: "🎰",
    tag: "FLAGSHIP",
    title: "Casino Games",
    subtitle: "Live Dealer · Slots · Table Games",
    desc: "Robust casino software that stands out among the competition. Offer your players an immersive gaming experience with hundreds of premium titles.",
    features: ["500+ Game Library", "Live Dealer Studios", "Mobile Optimized", "RNG Certified"],
    href: "/casino",
    bg: "linear-gradient(135deg, rgba(201,168,76,0.15) 0%, rgba(154,117,53,0.08) 100%)",
    border: "rgba(201, 168, 76, 0.35)",
    glow: "rgba(201, 168, 76, 0.12)",
    accent: "#c9a84c",
    tagBg: "rgba(201,168,76,0.15)",
  },
  {
    id: "sportsbook",
    icon: "⚽",
    tag: "POPULAR",
    title: "Sportsbook",
    subtitle: "Pre-Match · In-Play · Esports",
    desc: "Launch your own casino brand with a fully customizable sportsbook platform. Cover thousands of events across all major sports.",
    features: ["In-Play Betting", "Esports Coverage", "Custom Odds", "Cash Out Feature"],
    href: "/sportsbook",
    bg: "linear-gradient(135deg, rgba(139,92,246,0.15) 0%, rgba(109,40,217,0.08) 100%)",
    border: "rgba(139, 92, 246, 0.35)",
    glow: "rgba(139, 92, 246, 0.12)",
    accent: "#8b5cf6",
    tagBg: "rgba(139,92,246,0.15)",
  },
  {
    id: "whitelabel",
    icon: "🏷️",
    tag: "TURNKEY",
    title: "White Label",
    subtitle: "Brand · Deploy · Scale",
    desc: "A comprehensive solution that can be rebranded and customized for your business. Go live in weeks, not months.",
    features: ["Full Customization", "Rapid Deployment", "Multi-Currency", "24/7 Support"],
    href: "/whitelabel",
    bg: "linear-gradient(135deg, rgba(0,212,255,0.15) 0%, rgba(0,128,255,0.08) 100%)",
    border: "rgba(0, 212, 255, 0.35)",
    glow: "rgba(0, 212, 255, 0.12)",
    accent: "#00d4ff",
    tagBg: "rgba(0,212,255,0.15)",
  },
];

export default function ProductsSection() {
  return (
    <section
      id="products"
      style={{
        padding: "96px 24px",
        position: "relative",
        overflow: "hidden",
        background: "var(--bg-dark)",
      }}
    >
      {/* Bg decoration */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "800px",
          height: "400px",
          borderRadius: "50%",
          opacity: 0.08,
          filter: "blur(120px)",
          background: "var(--gold)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <p
            className="font-rajdhani"
            style={{
              fontSize: "11px",
              fontWeight: 700,
              color: "var(--gold)",
              textTransform: "uppercase",
              letterSpacing: "4px",
              marginBottom: "12px",
            }}
          >
            OUR PRODUCTS
          </p>
          <h2
            className="font-orbitron"
            style={{ fontSize: "clamp(28px, 5vw, 48px)", fontWeight: 700, color: "white", marginBottom: "16px" }}
          >
            Complete <span className="gradient-text">iGaming</span> Suite
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", maxWidth: "520px", margin: "0 auto", fontSize: "15px" }}>
            Everything you need to launch, manage, and scale your online gaming business.
          </p>
          <div className="section-divider" style={{ maxWidth: "240px", margin: "32px auto 0" }} />
        </div>

        {/* Cards Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "32px",
          }}
        >
          {products.map((product, idx) => (
            <article
              key={product.id}
              id={`product-${product.id}`}
              style={{
                position: "relative",
                borderRadius: "20px",
                overflow: "hidden",
                background: product.bg,
                border: `1px solid ${product.border}`,
                boxShadow: `0 0 40px ${product.glow}`,
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(-8px)";
                (e.currentTarget as HTMLElement).style.boxShadow = `0 20px 60px ${product.glow}, 0 0 40px ${product.glow}`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLElement).style.boxShadow = `0 0 40px ${product.glow}`;
              }}
            >
              {/* dot pattern overlay */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundImage: "radial-gradient(circle, rgba(201,168,76,0.12) 1px, transparent 1px)",
                  backgroundSize: "28px 28px",
                  opacity: 0.4,
                  pointerEvents: "none",
                }}
              />

              <div style={{ position: "relative", padding: "36px" }}>
                {/* Tag */}
                <span
                  className="font-rajdhani"
                  style={{
                    display: "inline-block",
                    fontSize: "10px",
                    fontWeight: 900,
                    letterSpacing: "3px",
                    padding: "4px 12px",
                    borderRadius: "100px",
                    background: product.tagBg,
                    color: product.accent,
                    border: `1px solid ${product.border}`,
                    marginBottom: "20px",
                    textTransform: "uppercase",
                  }}
                >
                  {product.tag}
                </span>

                {/* Icon */}
                <div
                  style={{
                    fontSize: "48px",
                    marginBottom: "16px",
                    animation: `float 4s ease-in-out infinite`,
                    animationDelay: `${idx * 0.5}s`,
                    display: "inline-block",
                  }}
                >
                  {product.icon}
                </div>

                {/* Title */}
                <h3
                  className="font-orbitron"
                  style={{ fontSize: "22px", fontWeight: 700, color: "white", marginBottom: "4px" }}
                >
                  {product.title}
                </h3>
                <p
                  className="font-rajdhani"
                  style={{
                    fontSize: "10px",
                    color: "rgba(255,255,255,0.4)",
                    textTransform: "uppercase",
                    letterSpacing: "2px",
                    marginBottom: "16px",
                  }}
                >
                  {product.subtitle}
                </p>

                {/* Description */}
                <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "13px", lineHeight: 1.7, marginBottom: "24px" }}>
                  {product.desc}
                </p>

                {/* Features */}
                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 32px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  {product.features.map((f) => (
                    <li key={f} style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "rgba(255,255,255,0.7)" }}>
                      <span style={{ color: "var(--gold)", fontSize: "10px" }}>✦</span>
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  href={product.href}
                  className="font-rajdhani"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    fontSize: "13px",
                    fontWeight: 700,
                    color: product.accent,
                    textDecoration: "none",
                    textTransform: "uppercase",
                    letterSpacing: "1.5px",
                    transition: "gap 0.2s",
                  }}
                >
                  Learn More <span>→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
