"use client";

import Navbar from "../components/Navbar";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import Image from "next/image";
import { useEffect, useRef } from "react";

export default function AboutPage() {
  const tickerRef = useRef<HTMLDivElement>(null);

  /* Auto-scroll the ticker */
  useEffect(() => {
    const el = tickerRef.current;
    if (!el) return;
    let x = 0;
    const speed = 1;
    const tick = () => {
      x -= speed;
      if (x <= -el.scrollWidth / 2) x = 0;
      el.style.transform = `translateX(${x}px)`;
      requestAnimationFrame(tick);
    };
    const raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <>
      <Navbar />

      <main style={{ background: "var(--bg)", minHeight: "100vh", paddingTop: "70px" }}>

        {/* ══════════════════════════════════════
            1. HERO — full-width image + marquee
        ══════════════════════════════════════ */}
        <section style={{ position: "relative", height: "520px", overflow: "hidden" }}>
          {/* Background image */}
          <Image
            src="/about-hero.png"
            alt="RV Gaming live dealers at casino table"
            fill
            style={{ objectFit: "cover", objectPosition: "center 30%" }}
            priority
          />
          {/* Dark gradient overlay at bottom */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to bottom, rgba(10,11,20,0.25) 0%, rgba(10,11,20,0.85) 100%)",
            }}
          />

          {/* Scrolling marquee text */}
          <div
            style={{
              position: "absolute",
              bottom: "60px",
              left: 0,
              right: 0,
              overflow: "hidden",
              whiteSpace: "nowrap",
            }}
          >
            <div ref={tickerRef} style={{ display: "inline-flex", gap: "80px" }}>
              {[...Array(6)].map((_, i) => (
                <span
                  key={i}
                  className="font-barlow-cond"
                  style={{
                    fontSize: "clamp(48px, 7vw, 80px)",
                    fontWeight: 900,
                    color: "white",
                    textTransform: "uppercase",
                    letterSpacing: "2px",
                    userSelect: "none",
                    flexShrink: 0,
                  }}
                >
                  EXPERIENCE THE BEST GAMING
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            2. ABOUT RV GAMING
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
            {/* Left: decorative 3-D ring */}
            <div style={{ display: "flex", justifyContent: "center" }}>
              <div
                style={{
                  position: "relative",
                  width: "260px",
                  height: "260px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {/* Outer ring */}
                <div
                  style={{
                    position: "absolute",
                    width: "240px",
                    height: "240px",
                    borderRadius: "50%",
                    border: "32px solid transparent",
                    background:
                      "linear-gradient(rgba(10,11,20,1), rgba(10,11,20,1)) padding-box, linear-gradient(135deg, #a855f7, #60a5fa, #c026d3) border-box",
                    boxShadow:
                      "0 0 60px rgba(168,85,247,0.35), 0 0 120px rgba(168,85,247,0.15)",
                    transform: "rotate(-15deg)",
                  }}
                />
                {/* Inner ring */}
                <div
                  style={{
                    position: "absolute",
                    width: "160px",
                    height: "160px",
                    borderRadius: "50%",
                    border: "20px solid transparent",
                    background:
                      "linear-gradient(rgba(10,11,20,1), rgba(10,11,20,1)) padding-box, linear-gradient(135deg, #c026d3, #a855f7) border-box",
                    boxShadow: "0 0 40px rgba(168,85,247,0.25)",
                    transform: "rotate(25deg)",
                  }}
                />
              </div>
            </div>

            {/* Right: text */}
            <div>
              <h1
                className="font-barlow-cond"
                style={{
                  fontSize: "clamp(36px, 5vw, 60px)",
                  fontWeight: 900,
                  color: "white",
                  textTransform: "uppercase",
                  letterSpacing: "2px",
                  marginBottom: "24px",
                }}
              >
                ABOUT RV GAMING
              </h1>
              <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.72)", lineHeight: 1.85, marginBottom: "16px" }}>
                RV Gaming is a premier iGaming solutions provider dedicated to delivering world-class casino software, sportsbook platforms, and white-label solutions to operators around the globe.
              </p>
              <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.72)", lineHeight: 1.85 }}>
                Our journey, while not long, is grounded in expertise and an unwavering commitment to quality. We take pride in delivering cutting-edge, secure, and engaging gaming solutions that empower operators to thrive in a competitive marketplace.
              </p>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            3. HISTORY
        ══════════════════════════════════════ */}
        <section style={{ padding: "80px 0", background: "var(--bg)" }}>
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
            {/* Left: heading + body */}
            <div>
              <h2
                className="font-barlow-cond"
                style={{
                  fontSize: "clamp(36px, 5vw, 60px)",
                  fontWeight: 900,
                  color: "white",
                  textTransform: "uppercase",
                  lineHeight: 1.1,
                  marginBottom: "28px",
                }}
              >
                HISTORY OF<br />RV GAMING
              </h2>
              <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.72)", lineHeight: 1.85 }}>
                The history of RV Gaming is fascinating! It all started with a vision to create a gaming platform that would revolutionize the industry. The founders of RV Gaming came together with a passion for gaming and a drive to provide players with an unparalleled gaming experience. They worked tirelessly to develop a platform that offers a wide range of games, seamless gameplay, and a vibrant community. Over the years, RV Gaming has grown and evolved, constantly adapting to the changing landscape of the gaming world. Today, it stands as a leading name in the industry, loved by operators and gamers all around the world.
              </p>
            </div>

            {/* Right: decorative twisted 3-D shape */}
            <div style={{ display: "flex", justifyContent: "center" }}>
              <div style={{ position: "relative", width: "280px", height: "280px" }}>
                {/* Simulated twisted/spring shape with overlapping rings */}
                {[0, 1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    style={{
                      position: "absolute",
                      left: "50%",
                      top: "50%",
                      width: `${200 - i * 20}px`,
                      height: `${60 - i * 4}px`,
                      borderRadius: "50%",
                      border: "6px solid transparent",
                      background:
                        "linear-gradient(rgba(10,11,20,0), rgba(10,11,20,0)) padding-box, linear-gradient(135deg, #a855f7, #60a5fa, #c026d3) border-box",
                      transform: `translate(-50%, -50%) translateY(${(i - 2) * 30}px) rotateX(60deg)`,
                      boxShadow: "0 0 20px rgba(168,85,247,0.3)",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            4. VISION / MISSION
        ══════════════════════════════════════ */}
        <section style={{ padding: "0 48px 80px", background: "var(--bg)" }}>
          <div
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "20px",
            }}
          >
            {/* Vision — purple gradient */}
            <div
              style={{
                background: "linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #c026d3 100%)",
                borderRadius: "20px",
                padding: "48px 40px",
              }}
            >
              <h3
                style={{
                  fontSize: "32px",
                  fontWeight: 800,
                  color: "white",
                  marginBottom: "20px",
                  fontFamily: "'Barlow Condensed', sans-serif",
                  letterSpacing: "1px",
                }}
              >
                Our Vision
              </h3>
              <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.9)", lineHeight: 1.8, fontWeight: 600, fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.5px" }}>
                To provide the most authentic and immersive live casino gaming experience to our clients and to their end users.
              </p>
            </div>

            {/* Mission — dark with purple border */}
            <div
              style={{
                background: "#0a0b14",
                border: "1px solid rgba(168,85,247,0.3)",
                borderRadius: "20px",
                padding: "48px 40px",
              }}
            >
              <h3
                style={{
                  fontSize: "32px",
                  fontWeight: 800,
                  color: "white",
                  marginBottom: "20px",
                  fontFamily: "'Barlow Condensed', sans-serif",
                  letterSpacing: "1px",
                }}
              >
                Our Mission
              </h3>
              <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.75)", lineHeight: 1.8 }}>
                Our Mission is to create the most enjoyable online games and to provide an excellent user experience for their end users.
              </p>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            5. OUR ENGINEERS
        ══════════════════════════════════════ */}
        <section style={{ padding: "0 48px 40px", background: "var(--bg2)" }}>
          <div
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(168,85,247,0.15)",
              borderRadius: "20px",
              padding: "56px 60px",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "60px",
              alignItems: "center",
            }}
          >
            {/* Left: text */}
            <div>
              <h2
                className="font-barlow-cond"
                style={{
                  fontSize: "clamp(32px, 4vw, 52px)",
                  fontWeight: 900,
                  color: "white",
                  textTransform: "uppercase",
                  letterSpacing: "2px",
                  marginBottom: "24px",
                }}
              >
                OUR ENGINEERS
              </h2>
              <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.7)", lineHeight: 1.85 }}>
                The RV Gaming engineers are a talented and innovative group who play a crucial role in developing and maintaining the gaming platform. They ensure smooth, secure, and enjoyable experiences through expertise in programming and software development. They tirelessly create new features, fix bugs, and optimize performance to deliver a top-notch gaming experience, making them the backbone of RV Gaming.
              </p>
            </div>

            {/* Right: laptop image */}
            <div style={{ position: "relative", height: "300px", borderRadius: "12px", overflow: "hidden" }}>
              <Image
                src="/about-engineers.png"
                alt="RV Gaming engineers"
                fill
                style={{ objectFit: "cover" }}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            6. OUR DEALERS
        ══════════════════════════════════════ */}
        <section style={{ padding: "40px 48px 80px", background: "var(--bg2)" }}>
          <div
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(168,85,247,0.15)",
              borderRadius: "20px",
              padding: "56px 60px",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "60px",
              alignItems: "center",
            }}
          >
            {/* Left: dealers image */}
            <div style={{ position: "relative", height: "340px", borderRadius: "12px", overflow: "hidden" }}>
              <Image
                src="/about-hero.png"
                alt="RV Gaming dealers"
                fill
                style={{ objectFit: "cover", objectPosition: "center 20%" }}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            {/* Right: text */}
            <div>
              <h2
                className="font-barlow-cond"
                style={{
                  fontSize: "clamp(32px, 4vw, 52px)",
                  fontWeight: 900,
                  color: "white",
                  textTransform: "uppercase",
                  letterSpacing: "2px",
                  marginBottom: "24px",
                }}
              >
                OUR DEALERS
              </h2>
              <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.7)", lineHeight: 1.85 }}>
                The RV Gaming dealer team consists of skilled professionals who bring the thrill of a real casino to the online gaming world. With expertise in various casino games like blackjack, roulette, and poker, they ensure fair gameplay and interact with players in a friendly manner, creating an immersive gaming experience.
              </p>
            </div>
          </div>
        </section>

        {/* Contact + Footer */}
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
