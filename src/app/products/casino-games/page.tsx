"use client";

import Navbar from "../../components/Navbar";
import ContactSection from "../../components/ContactSection";
import Footer from "../../components/Footer";
import Image from "next/image";
import Link from "next/link";

const whyCards = [
  {
    id: "unique-games",
    icon: "🎮",
    text: "UNIQUE GAME OFFERING\nNO REPEATED GAMES",
  },
  {
    id: "teenpatti",
    icon: "🃏",
    text: "TEENPATTI AND ITS VARIATIONS ARE AMONG THE PLATFORM'S TOP REVENUE STREAMS.",
  },
  {
    id: "real-time",
    icon: "⚡",
    text: "REAL-TIME GAME MANAGEMENT AND PLAYER ANALYTICS DASHBOARD.",
  },
  {
    id: "multi-currency",
    icon: "💰",
    text: "MULTI-CURRENCY AND MULTI-LANGUAGE SUPPORT FOR GLOBAL OPERATORS.",
  },
];

const features = [
  {
    id: "rewards",
    title: "EXCLUSIVE REWARDS",
    desc: "Unlock special bonuses, promotions, and VIP perks.",
    emoji: "💎",
  },
  {
    id: "variety",
    title: "GAME VARIETY",
    desc: "Casino offers an extensive and diverse collection of games, catering to every type of player.",
    emoji: "🎰",
  },
  {
    id: "api",
    title: "SIMPLE API",
    desc: "Our Casino API provides a powerful and flexible solution",
    emoji: "🔌",
  },
];

const gameSlider = [
  { id: "7updown", name: "7 UP DOWN", img: "/game-7updown.png" },
  { id: "andar", name: "ANDAR BAHAR", img: "/game-andarbahar.png" },
  { id: "dragon", name: "DRAGON TIGER", img: "/game-dragontiger.png" },
  { id: "highlow", name: "HIGH LOW", img: "/game-highlow.png" },
  { id: "teenpatti", name: "TEEN PATTI", img: "/game-teenpatti.png" },
  { id: "lucky7", name: "LUCKY 7", img: "/game-lucky7.png" },
];

const stats = [
  { value: "30+", label: "Live Dealer Games" },
  { value: "10+", label: "Years in Business" },
  { value: "25+", label: "Virtual Casino Games" },
  { value: "15+", label: "Newly Built RNG games" },
];

export default function CasinoGamesPage() {
  return (
    <>
      <Navbar />

      <main style={{ background: "var(--bg)", minHeight: "100vh", paddingTop: "70px" }}>

        {/* ══════════════════════════════════════
            1. HERO
        ══════════════════════════════════════ */}
        <section
          style={{
            position: "relative",
            minHeight: "90vh",
            display: "flex",
            alignItems: "center",
            overflow: "hidden",
          }}
        >
          {/* BG image */}
          <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
            <Image
              src="/casino-hero.png"
              alt="Casino background"
              fill
              style={{ objectFit: "cover" }}
              priority
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to right, rgba(10,11,20,0.92) 45%, rgba(10,11,20,0.5) 100%)",
              }}
            />
          </div>

          <div
            style={{
              position: "relative",
              zIndex: 1,
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "80px 48px",
            }}
          >
            <h1
              className="font-barlow-cond"
              style={{
                fontSize: "clamp(48px, 8vw, 96px)",
                fontWeight: 900,
                color: "white",
                lineHeight: 1.05,
                textTransform: "uppercase",
                maxWidth: "700px",
                marginBottom: "40px",
              }}
            >
              WELCOME TO THE ULTIMATE CASINO EXPERIENCE
            </h1>

            {/* DEMO LOBBY button */}
            <Link
              href="/demo"
              id="casino-demo-lobby-btn"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0",
                background: "linear-gradient(135deg, #7c3aed, #a855f7)",
                borderRadius: "100px",
                padding: "4px 4px 4px 28px",
                textDecoration: "none",
                border: "2px solid rgba(168,85,247,0.4)",
              }}
            >
              <span
                className="font-barlow-cond"
                style={{
                  fontSize: "15px",
                  fontWeight: 800,
                  color: "white",
                  letterSpacing: "2px",
                  marginRight: "20px",
                }}
              >
                DEMO LOBBY
              </span>
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.15)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "18px",
                }}
              >
                »
              </div>
            </Link>
          </div>
        </section>

        {/* ══════════════════════════════════════
            2. CASINO SOFTWARE
        ══════════════════════════════════════ */}
        <section style={{ padding: "80px 0", background: "var(--bg2)" }}>
          <div
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "0 48px",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "60px",
              alignItems: "center",
            }}
          >
            {/* Left */}
            <div>
              <h2
                className="font-barlow-cond"
                style={{
                  fontSize: "clamp(40px, 6vw, 72px)",
                  fontWeight: 900,
                  color: "white",
                  textTransform: "uppercase",
                  lineHeight: 1.05,
                  marginBottom: "32px",
                }}
              >
                CASINO<br />SOFTWARE
              </h2>
              {/* Decorative 3D ring shape */}
              <div
                style={{
                  width: "180px",
                  height: "180px",
                  borderRadius: "50%",
                  border: "28px solid rgba(168,85,247,0.2)",
                  boxShadow:
                    "0 0 60px rgba(168,85,247,0.15), inset 0 0 40px rgba(100,60,200,0.1)",
                  transform: "rotate(-20deg) scale(1.1)",
                }}
              />
            </div>

            {/* Right */}
            <div>
              <p
                style={{
                  fontSize: "16px",
                  lineHeight: 1.8,
                  color: "rgba(255,255,255,0.75)",
                  marginBottom: "0",
                }}
              >
                Our cutting-edge Casino API is designed to enhance both the player experience and operational efficiency. Whether you're looking to access real-time game data, manage player profiles, or offer dynamic content like slots and live games, our API supports your needs with robust functionality and easy-to-use endpoints. By leveraging our Casino API, you can streamline operations and deliver a superior gaming experience in a rapidly evolving market.
              </p>
            </div>
          </div>

          {/* WHY CHOOSE section */}
          <div
            style={{
              maxWidth: "1280px",
              margin: "60px auto 0",
              padding: "0 48px",
            }}
          >
            <div
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(168,85,247,0.2)",
                borderRadius: "20px",
                padding: "48px",
              }}
            >
              <h2
                className="font-barlow-cond"
                style={{
                  fontSize: "clamp(28px, 4vw, 48px)",
                  fontWeight: 900,
                  color: "white",
                  textTransform: "uppercase",
                  textAlign: "center",
                  letterSpacing: "2px",
                  marginBottom: "40px",
                }}
              >
                WHY CHOOSE RV GAMING?<br />LIVE CASINO SOFTWARE
              </h2>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "16px",
                }}
              >
                {whyCards.map((card) => (
                  <div
                    key={card.id}
                    style={{
                      background: "rgba(10,11,20,0.8)",
                      border: "1px solid rgba(168,85,247,0.25)",
                      borderRadius: "12px",
                      padding: "24px 28px",
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "18px",
                    }}
                  >
                    <span style={{ fontSize: "28px", flexShrink: 0 }}>{card.icon}</span>
                    <span
                      className="font-barlow-cond"
                      style={{
                        fontSize: "15px",
                        fontWeight: 700,
                        color: "white",
                        letterSpacing: "1px",
                        lineHeight: 1.5,
                        whiteSpace: "pre-line",
                      }}
                    >
                      {card.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            3. FEATURES
        ══════════════════════════════════════ */}
        <section style={{ padding: "80px 0", background: "var(--bg)" }}>
          <div
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "0 48px",
            }}
          >
            <h2
              className="font-barlow-cond"
              style={{
                fontSize: "clamp(36px, 6vw, 64px)",
                fontWeight: 900,
                color: "white",
                textTransform: "uppercase",
                textAlign: "center",
                letterSpacing: "3px",
                marginBottom: "48px",
              }}
            >
              FEATURES
            </h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "20px",
              }}
            >
              {features.map((f) => (
                <div
                  key={f.id}
                  style={{
                    background: "#0a0b14",
                    border: "1px solid rgba(168,85,247,0.3)",
                    borderRadius: "16px",
                    padding: "36px 28px",
                  }}
                >
                  {/* Large emoji icon */}
                  <div
                    style={{
                      fontSize: "52px",
                      marginBottom: "24px",
                      filter: "drop-shadow(0 0 12px rgba(168,85,247,0.4))",
                    }}
                  >
                    {f.emoji}
                  </div>
                  <h3
                    className="font-barlow-cond"
                    style={{
                      fontSize: "22px",
                      fontWeight: 800,
                      color: "white",
                      textTransform: "uppercase",
                      letterSpacing: "1.5px",
                      marginBottom: "12px",
                    }}
                  >
                    {f.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "14px",
                      color: "rgba(255,255,255,0.62)",
                      lineHeight: 1.7,
                    }}
                  >
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            4. GAME SLIDER
        ══════════════════════════════════════ */}
        <section style={{ padding: "60px 0", background: "var(--bg2)", overflow: "hidden" }}>
          <div
            style={{
              display: "flex",
              gap: "16px",
              paddingLeft: "48px",
              overflowX: "auto",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
            className="game-slider-hide-scroll"
          >
            {[...gameSlider, ...gameSlider].map((game, idx) => (
              <div
                key={`${game.id}-${idx}`}
                style={{
                  position: "relative",
                  minWidth: "260px",
                  height: "320px",
                  borderRadius: "16px",
                  overflow: "hidden",
                  flexShrink: 0,
                  cursor: "pointer",
                }}
              >
                <Image
                  src={game.img}
                  alt={game.name}
                  fill
                  style={{ objectFit: "cover" }}
                  sizes="260px"
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 55%)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    bottom: "16px",
                    left: "16px",
                  }}
                >
                  <div
                    className="font-barlow-cond"
                    style={{
                      fontSize: "22px",
                      fontWeight: 900,
                      color: "white",
                      letterSpacing: "1px",
                      textTransform: "uppercase",
                    }}
                  >
                    {game.name}
                  </div>
                  <div
                    className="font-barlow-cond"
                    style={{ fontSize: "11px", color: "rgba(255,255,255,0.5)", letterSpacing: "2px" }}
                  >
                    RV GAMING
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════════
            5. DEDICATED TABLES BANNER
        ══════════════════════════════════════ */}
        <section style={{ padding: "32px 48px", background: "var(--bg)" }}>
          <div
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              background: "linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #c026d3 100%)",
              borderRadius: "20px",
              padding: "56px 60px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "-60px",
                right: "-60px",
                width: "300px",
                height: "300px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.06)",
              }}
            />
            <h2
              className="font-barlow-cond"
              style={{
                fontSize: "clamp(28px, 4vw, 48px)",
                fontWeight: 900,
                color: "white",
                textTransform: "uppercase",
                letterSpacing: "2px",
                marginBottom: "20px",
                maxWidth: "700px",
              }}
            >
              DEDICATED TABLES AND ENVIRONMENTS
            </h2>
            <p
              style={{
                fontSize: "15px",
                color: "rgba(255,255,255,0.85)",
                lineHeight: 1.8,
                maxWidth: "680px",
                marginBottom: "36px",
                fontFamily: "'Courier New', monospace",
              }}
            >
              Step into RV Gaming's exclusive tables and custom environments, where your brand is front and center. Enjoy endless options for personalization and branding, with complete control over player experiences, betting limits, and promotional offers. You can craft a one-of-a-kind online Live Casino experience designed just for you. Strengthen player loyalty, boost revenue, and explore the full potential of dedicated tables and tailored environments.
            </p>
            <Link
              href="#contact"
              id="casino-contact-btn"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0",
                background: "white",
                borderRadius: "100px",
                padding: "4px 4px 4px 28px",
                textDecoration: "none",
              }}
            >
              <span
                className="font-barlow-cond"
                style={{
                  fontSize: "14px",
                  fontWeight: 800,
                  color: "#0a0b14",
                  letterSpacing: "2px",
                  marginRight: "16px",
                }}
              >
                CONTACT US
              </span>
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: "#0a0b14",
                  color: "white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "16px",
                }}
              >
                »
              </div>
            </Link>
          </div>
        </section>

        {/* ══════════════════════════════════════
            6. ALL IN ONE / FULLY CUSTOMISABLE
        ══════════════════════════════════════ */}
        <section style={{ padding: "60px 48px", background: "var(--bg2)" }}>
          <div
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "20px",
            }}
          >
            {/* All In One */}
            <div
              style={{
                background: "rgba(10,11,20,0.9)",
                border: "1px solid rgba(168,85,247,0.2)",
                borderRadius: "16px",
                padding: "36px 32px",
              }}
            >
              <h3
                className="font-barlow-cond"
                style={{
                  fontSize: "28px",
                  fontWeight: 900,
                  color: "white",
                  textTransform: "uppercase",
                  letterSpacing: "2px",
                  marginBottom: "16px",
                }}
              >
                ALL IN ONE SOLUTION
              </h3>
              <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.65)", lineHeight: 1.7, marginBottom: "20px" }}>
                Our platform integrates all essential casino operations into a single, streamlined system. This streamlined approach ensures smooth operations and maximizes efficiency for operators, all within one powerful system.
              </p>
            </div>

            {/* Fully Customisable */}
            <div
              style={{
                background: "rgba(10,11,20,0.9)",
                border: "1px solid rgba(168,85,247,0.2)",
                borderRadius: "16px",
                padding: "36px 32px",
              }}
            >
              <h3
                className="font-barlow-cond"
                style={{
                  fontSize: "28px",
                  fontWeight: 900,
                  color: "white",
                  textTransform: "uppercase",
                  letterSpacing: "2px",
                  marginBottom: "16px",
                }}
              >
                FULLY CUSTOMISABLE
              </h3>
              <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
                {[
                  "Access to top-tier game providers worldwide",
                  "Extensive payment options",
                  "In-depth reporting and analytics tools",
                  "Integrated agent and affiliate systems",
                ].map((item, i) => (
                  <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                    <span style={{ color: "#a855f7", marginTop: "2px", flexShrink: 0 }}>•</span>
                    <span style={{ fontSize: "14px", color: "rgba(255,255,255,0.7)", lineHeight: 1.6 }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            7. DYNAMIC DESIGNS
        ══════════════════════════════════════ */}
        <section style={{ padding: "60px 48px", background: "var(--bg)" }}>
          <div
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              background: "rgba(168,85,247,0.07)",
              border: "1px solid rgba(168,85,247,0.15)",
              borderRadius: "20px",
              padding: "56px 60px",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "60px",
              alignItems: "center",
            }}
          >
            <div>
              <h2
                className="font-barlow-cond"
                style={{
                  fontSize: "clamp(32px, 5vw, 56px)",
                  fontWeight: 900,
                  color: "white",
                  textTransform: "uppercase",
                  letterSpacing: "2px",
                  marginBottom: "16px",
                }}
              >
                DYNAMIC DESIGNS
              </h2>
              <p
                className="font-barlow-cond"
                style={{
                  fontSize: "16px",
                  fontWeight: 700,
                  color: "rgba(255,255,255,0.85)",
                  marginBottom: "20px",
                  letterSpacing: "0.5px",
                }}
              >
                Solutions that work on all platforms such as Web, iOS and Android
              </p>
              <p
                style={{
                  fontSize: "14px",
                  color: "rgba(255,255,255,0.62)",
                  lineHeight: 1.8,
                }}
              >
                RV Gaming provides seamless solutions that work effortlessly across all platforms, including Web, iOS, and Android. Whether you're accessing our platform on desktop, tablet, or mobile, you'll experience the same powerful performance, intuitive interface, and fully optimized features. Our technology ensures that your users can engage and enjoy the platform anytime, anywhere, with no compromise in quality—guaranteeing a smooth, reliable experience on every device.
              </p>
            </div>

            <div style={{ position: "relative", height: "300px" }}>
              <Image
                src="/casino-devices.png"
                alt="Casino on multiple devices"
                fill
                style={{ objectFit: "contain" }}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            8. STATS — GAMING CONTENT FOR MARKETS
        ══════════════════════════════════════ */}
        <section
          style={{
            padding: "80px 48px",
            background: "radial-gradient(ellipse at center, rgba(60,20,120,0.35) 0%, rgba(10,11,20,1) 70%)",
          }}
        >
          <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
            <h2
              className="font-barlow-cond"
              style={{
                fontSize: "clamp(32px, 5vw, 56px)",
                fontWeight: 900,
                color: "white",
                textTransform: "uppercase",
                textAlign: "center",
                letterSpacing: "3px",
                marginBottom: "60px",
              }}
            >
              GAMING CONTENT FOR MARKETS
            </h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: "40px 80px",
                maxWidth: "700px",
                margin: "0 auto",
              }}
            >
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div
                    className="font-barlow-cond"
                    style={{
                      fontSize: "clamp(48px, 7vw, 72px)",
                      fontWeight: 900,
                      color: "#a855f7",
                      lineHeight: 1,
                      marginBottom: "8px",
                    }}
                  >
                    {stat.value}
                  </div>
                  <div
                    style={{
                      fontSize: "15px",
                      color: "rgba(255,255,255,0.7)",
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            Contact + Footer
        ══════════════════════════════════════ */}
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
