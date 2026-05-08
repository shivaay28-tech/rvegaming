"use client";

import Navbar from "../../components/Navbar";
import ContactSection from "../../components/ContactSection";
import Footer from "../../components/Footer";
import Image from "next/image";
import Link from "next/link";

/* ─── Sport photos from Unsplash ─── */
const sports = [
  { id: "cricket",  name: "Cricket",          img: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=500&q=80" },
  { id: "football", name: "Football",         img: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=500&q=80" },
  { id: "tennis",   name: "Tennis",           img: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=500&q=80" },
  { id: "horse",    name: "Horse Racing",     img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80" },
  { id: "grey",     name: "Greyhound Racing", img: "https://images.unsplash.com/photo-1560807707-8cc77767d783?w=500&q=80" },
];

/* ─── SVG icons for top 3 feature cards ─── */
const FancyIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="18" r="8" stroke="#a855f7" strokeWidth="2.5"/>
    <path d="M8 40c0-8.837 7.163-16 16-16s16 7.163 16 16" stroke="#a855f7" strokeWidth="2.5" strokeLinecap="round"/>
    <circle cx="24" cy="18" r="3" fill="#a855f7"/>
    <path d="M16 28l-4 4M32 28l4 4" stroke="#a855f7" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);
const LiveBetIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="24" r="10" stroke="#eab308" strokeWidth="2.5"/>
    <path d="M24 14v-4M24 38v-4M14 24h-4M38 24h-4" stroke="#eab308" strokeWidth="2.5" strokeLinecap="round"/>
    <circle cx="24" cy="24" r="4" fill="#eab308"/>
    <path d="M17.5 17.5l-2-2M32.5 30.5l-2-2M30.5 17.5l2-2M17.5 30.5l2-2" stroke="#eab308" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);
const PaymentIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <path d="M24 8l14 8v16L24 40 10 32V16L24 8z" stroke="#ec4899" strokeWidth="2.5"/>
    <path d="M18 24l4 4 8-8" stroke="#ec4899" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default function SportsbookPage() {
  return (
    <>
      <Navbar />
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50%       { opacity: 1;   transform: scale(1.08); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-12px); }
        }
        .sb-card:hover { transform: translateY(-4px); transition: transform 0.3s ease; }
        .sb-sport-card:hover .sb-sport-overlay { opacity: 1 !important; }
        .sb-sport-card:hover img { transform: scale(1.07) !important; }
        .sb-feature-card:hover { border-color: rgba(168,85,247,0.7) !important; }
        .sb-arrow-btn:hover { opacity: 0.85; transform: scale(1.03); }
      `}</style>

      <main style={{ background: "var(--bg)", minHeight: "100vh", paddingTop: "70px", overflow: "hidden" }}>

        {/* ══ 1. HERO ══ */}
        <section style={{
          minHeight: "88vh", display: "flex", alignItems: "center", position: "relative",
          background: "radial-gradient(ellipse at 12% 55%, rgba(55,25,180,0.5) 0%, transparent 55%), radial-gradient(ellipse at 85% 75%, rgba(20,70,180,0.35) 0%, transparent 50%), #080a14",
        }}>
          {/* Animated glowing orbs */}
          <div style={{ position:"absolute", left:"-60px", top:"20%", width:"420px", height:"420px", borderRadius:"50%",
            background:"radial-gradient(circle, rgba(80,40,220,0.3) 0%, transparent 70%)",
            filter:"blur(50px)", animation:"pulseGlow 4s ease-in-out infinite", pointerEvents:"none" }} />
          <div style={{ position:"absolute", right:"-40px", bottom:"10%", width:"320px", height:"320px", borderRadius:"50%",
            background:"radial-gradient(circle, rgba(20,100,200,0.25) 0%, transparent 70%)",
            filter:"blur(40px)", animation:"pulseGlow 5s ease-in-out infinite 1s", pointerEvents:"none" }} />

          <div style={{ maxWidth:"1280px", margin:"0 auto", padding:"80px 48px", position:"relative", zIndex:1,
            animation:"fadeUp 0.8s ease both" }}>
            <h1 className="font-barlow-cond" style={{
              fontSize:"clamp(52px, 9vw, 108px)", fontWeight:900, color:"white",
              lineHeight:1.0, textTransform:"uppercase", maxWidth:"800px", marginBottom:"48px",
            }}>
              BET ON YOUR FAVORITE SPORTS WITH RV SPORTSBOOK
            </h1>
            <Link href="/contact" id="sportsbook-get-presentation-btn" className="sb-arrow-btn" style={{
              display:"inline-flex", alignItems:"center", background:"transparent",
              border:"2px solid rgba(168,85,247,0.65)", borderRadius:"100px",
              padding:"4px 4px 4px 28px", textDecoration:"none", transition:"all 0.25s",
            }}>
              <span className="font-barlow-cond" style={{ fontSize:"15px", fontWeight:800, color:"white", letterSpacing:"2.5px", marginRight:"16px" }}>
                GET PRESENTATION
              </span>
              <div style={{ width:"44px", height:"44px", borderRadius:"50%",
                background:"linear-gradient(135deg,#7c3aed,#a855f7)", display:"flex",
                alignItems:"center", justifyContent:"center", fontSize:"20px", color:"white" }}>
                »
              </div>
            </Link>
          </div>
        </section>

        {/* ══ 2. TOP 3 FEATURE CARDS ══ */}
        <section style={{ padding:"0 48px 64px", background:"var(--bg)" }}>
          <div style={{ maxWidth:"1280px", margin:"0 auto", display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"16px" }}>
            {[
              { id:"fancy",   border:"rgba(168,85,247,0.6)",  Icon: FancyIcon,   title:"FANCY MARKETS",     desc:"Reactive Fancy / Session markets for cricket" },
              { id:"live",    border:"rgba(234,179,8,0.6)",   Icon: LiveBetIcon, title:"LIVE BETTING",      desc:"Bet in real-time with live odds and updates." },
              { id:"secured", border:"rgba(236,72,153,0.6)",  Icon: PaymentIcon, title:"SECURED PAYMENTS",  desc:"Multiple payment options with fast withdrawals." },
            ].map((f) => (
              <div key={f.id} className="sb-card sb-feature-card" style={{
                background:"#0a0b14", border:`1.5px solid ${f.border}`,
                borderRadius:"16px", padding:"28px 28px 32px", transition:"all 0.3s",
                boxShadow:`0 0 20px ${f.border.replace("0.6","0.12")}`, position:"relative",
              }}>
                {/* Top-right arrow */}
                <div style={{ position:"absolute", top:"20px", right:"20px", fontSize:"20px",
                  color: f.border.includes("168") ? "#a855f7" : f.border.includes("234") ? "#eab308" : "#ec4899" }}>↗</div>
                <div style={{ marginBottom:"20px" }}><f.Icon /></div>
                <h3 className="font-barlow-cond" style={{ fontSize:"20px", fontWeight:800, color:"white",
                  textTransform:"uppercase", letterSpacing:"1.5px", marginBottom:"10px" }}>
                  {f.title}
                </h3>
                <p style={{ fontSize:"14px", color:"rgba(255,255,255,0.62)", lineHeight:1.7 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ══ 3. REVENUE BENTO GRID ══ */}
        <section style={{ padding:"60px 48px", background:"var(--bg2)" }}>
          <div style={{ maxWidth:"1280px", margin:"0 auto" }}>
            <h2 className="font-barlow-cond" style={{
              fontSize:"clamp(32px,5.5vw,68px)", fontWeight:900, color:"white",
              textTransform:"uppercase", textAlign:"center", lineHeight:1.1,
              marginBottom:"48px", letterSpacing:"2px",
            }}>
              SPORTS BET SOFTWARE THAT<br />WILL INCREASE YOUR REVENUE
            </h2>

            {/* Row 1 */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:"14px", marginBottom:"14px" }}>
              {/* Live Sport Data Feeds — with cricket photo */}
              <div className="sb-card" style={{ background:"#0a0b14", border:"1px solid rgba(168,85,247,0.2)",
                borderRadius:"16px", padding:"28px", minHeight:"260px", display:"flex", flexDirection:"column",
                justifyContent:"space-between", overflow:"hidden", position:"relative" }}>
                <div>
                  <h3 className="font-barlow-cond" style={{ fontSize:"20px", fontWeight:800, color:"white",
                    textTransform:"uppercase", marginBottom:"12px", letterSpacing:"1px" }}>
                    LIVE SPORT DATA FEEDS
                  </h3>
                  <p style={{ fontSize:"13px", color:"rgba(255,255,255,0.62)", lineHeight:1.7 }}>
                    Real-time sports data API covering a wide choice of sports, events, bets, and odds
                  </p>
                </div>
                {/* Cricket photo at bottom */}
                <div style={{ position:"relative", height:"110px", borderRadius:"10px", overflow:"hidden", marginTop:"16px" }}>
                  <Image src="https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600&q=70"
                    alt="Cricket" fill style={{ objectFit:"cover", filter:"brightness(0.6) saturate(1.4)" }} sizes="400px"/>
                  <div style={{ position:"absolute", inset:0, background:"linear-gradient(to right, rgba(8,10,20,0.5) 0%, transparent 100%)" }}/>
                </div>
              </div>

              {/* Live Streaming */}
              <div className="sb-card" style={{ background:"#0a0b14", border:"1px solid rgba(168,85,247,0.2)",
                borderRadius:"16px", padding:"28px", minHeight:"260px", display:"flex",
                flexDirection:"column", justifyContent:"space-between" }}>
                <div style={{ fontSize:"52px", color:"#e040fb", lineHeight:1, animation:"float 3s ease-in-out infinite" }}>✳</div>
                <h3 className="font-barlow-cond" style={{ fontSize:"26px", fontWeight:900, color:"white",
                  textTransform:"uppercase", letterSpacing:"1px" }}>
                  LIVE<br />STREAMING
                </h3>
              </div>

              {/* 3000+ Tournaments — with ring decoration */}
              <div className="sb-card" style={{ background:"#0a0b14", border:"1px solid rgba(168,85,247,0.2)",
                borderRadius:"16px", padding:"28px", minHeight:"260px", display:"flex",
                flexDirection:"column", justifyContent:"flex-end", position:"relative", overflow:"hidden" }}>
                {/* 3D holographic ring */}
                <div style={{ position:"absolute", right:"-30px", top:"-10px", animation:"float 4s ease-in-out infinite 0.5s" }}>
                  <div style={{ width:"190px", height:"190px", borderRadius:"50%",
                    border:"28px solid transparent",
                    background:"linear-gradient(#0a0b14,#0a0b14) padding-box, linear-gradient(135deg,#a855f7,#60a5fa,#c026d3,#6366f1) border-box",
                    boxShadow:"0 0 40px rgba(168,85,247,0.3), inset 0 0 30px rgba(100,60,200,0.15)",
                    transform:"rotate(-15deg) scaleY(0.55)" }} />
                </div>
                <h3 className="font-barlow-cond" style={{ fontSize:"30px", fontWeight:900, color:"white",
                  lineHeight:1.2, position:"relative", zIndex:1 }}>
                  3000+<br />Tournaments
                </h3>
              </div>
            </div>

            {/* Row 2 */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:"14px" }}>
              {/* Easy Customization */}
              <div className="sb-card" style={{ background:"#0a0b14", border:"1px solid rgba(168,85,247,0.2)",
                borderRadius:"16px", padding:"28px", minHeight:"200px", display:"flex",
                flexDirection:"column", justifyContent:"space-between" }}>
                <div style={{ display:"flex", gap:"12px", alignItems:"flex-start" }}>
                  <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
                    <rect x="4" y="4" width="14" height="14" rx="2" stroke="white" strokeWidth="2.5"/>
                    <rect x="26" y="4" width="14" height="14" rx="2" stroke="white" strokeWidth="2.5"/>
                    <rect x="4" y="26" width="14" height="14" rx="2" stroke="white" strokeWidth="2.5"/>
                    <rect x="26" y="26" width="14" height="14" rx="2" stroke="white" strokeWidth="2.5"/>
                  </svg>
                  <div style={{ fontSize:"32px", color:"#e040fb", lineHeight:1 }}>✳</div>
                </div>
                <h3 className="font-barlow-cond" style={{ fontSize:"22px", fontWeight:800, color:"white",
                  textTransform:"uppercase", letterSpacing:"1px" }}>
                  EASY<br />CUSTOMIZATION
                </h3>
              </div>

              {/* Highest Engagement — badminton photo */}
              <div className="sb-card sb-sport-card" style={{ background:"#0a0b14", border:"1px solid rgba(168,85,247,0.2)",
                borderRadius:"16px", minHeight:"200px", overflow:"hidden", position:"relative",
                background:"linear-gradient(135deg, #0d1420 0%, #0a1530 100%)" }}>
                <Image src="https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=600&q=70"
                  alt="Live Events" fill style={{ objectFit:"cover", filter:"brightness(0.5) saturate(1.3)",
                  transition:"transform 0.4s ease" }} sizes="400px"/>
                <div className="sb-sport-overlay" style={{ position:"absolute", inset:0,
                  background:"linear-gradient(to top, rgba(8,10,20,0.9) 0%, rgba(8,10,20,0.3) 60%)",
                  opacity:0.85, transition:"opacity 0.3s" }}/>
                <div style={{ position:"absolute", bottom:"20px", left:"20px", right:"20px", zIndex:1 }}>
                  <h3 className="font-barlow-cond" style={{ fontSize:"20px", fontWeight:900, color:"white",
                    lineHeight:1.3 }}>
                    Highest Engagement<br />in Live Events
                  </h3>
                </div>
              </div>

              {/* 28+ Competitions */}
              <div className="sb-card" style={{ background:"#0a0b14", border:"1px solid rgba(168,85,247,0.2)",
                borderRadius:"16px", padding:"28px", minHeight:"200px", display:"flex",
                flexDirection:"column", justifyContent:"space-between" }}>
                <div style={{ fontSize:"32px", color:"#a855f7", lineHeight:1, animation:"float 3.5s ease-in-out infinite 0.8s" }}>✳</div>
                <h3 className="font-barlow-cond" style={{ fontSize:"28px", fontWeight:900, color:"white",
                  textTransform:"uppercase", letterSpacing:"1px" }}>
                  28+<br />COMPETITIONS
                </h3>
              </div>

              {/* Fast Cash-out */}
              <div className="sb-card" style={{ background:"#0a0b14", border:"1px solid rgba(168,85,247,0.2)",
                borderRadius:"16px", padding:"28px", minHeight:"200px", display:"flex",
                flexDirection:"column", justifyContent:"space-between" }}>
                <div style={{ width:"48px", height:"48px", borderRadius:"50%",
                  border:"2px solid rgba(255,255,255,0.5)", display:"flex", alignItems:"center",
                  justifyContent:"center", fontSize:"22px" }}>
                  💰
                </div>
                <h3 className="font-barlow-cond" style={{ fontSize:"20px", fontWeight:800, color:"white",
                  textTransform:"uppercase", letterSpacing:"1px" }}>
                  FAST CASH–OUT<br />OPTION
                </h3>
              </div>
            </div>
          </div>
        </section>

        {/* ══ 4. NICHE SPORT FOR ASIAN PLAYER ══ */}
        <section style={{ padding:"60px 48px", background:"var(--bg)" }}>
          <div style={{ maxWidth:"1280px", margin:"0 auto" }}>
            <div style={{ background:"#0a0b14", border:"1px solid rgba(168,85,247,0.15)",
              borderRadius:"20px", padding:"48px 40px" }}>
              <h2 className="font-barlow-cond" style={{ fontSize:"clamp(24px,3.5vw,44px)",
                fontWeight:900, color:"white", textTransform:"uppercase",
                letterSpacing:"3px", marginBottom:"36px" }}>
                NICHE SPORT FOR ASIAN PLAYER
              </h2>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:"14px" }}>
                {sports.map((s) => (
                  <div key={s.id} className="sb-sport-card" style={{ textAlign:"center", cursor:"pointer" }}>
                    <div style={{ position:"relative", height:"190px", borderRadius:"14px",
                      overflow:"hidden", marginBottom:"12px",
                      border:"1px solid rgba(168,85,247,0.25)" }}>
                      <Image src={s.img} alt={s.name} fill
                        style={{ objectFit:"cover", transition:"transform 0.4s ease" }}
                        sizes="(max-width:768px) 50vw, 20vw"/>
                      <div className="sb-sport-overlay" style={{ position:"absolute", inset:0,
                        background:"linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 55%)",
                        opacity:0, transition:"opacity 0.3s" }}/>
                    </div>
                    <span style={{ fontSize:"14px", fontWeight:600, color:"rgba(255,255,255,0.85)" }}>
                      {s.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ══ 5. SAFE AND SECURE BETTING ══ */}
        <section style={{ padding:"0 48px 80px", background:"var(--bg)" }}>
          <div style={{ maxWidth:"1280px", margin:"0 auto",
            background:"rgba(255,255,255,0.03)", border:"1px solid rgba(168,85,247,0.2)",
            borderRadius:"20px", padding:"56px 60px", position:"relative", overflow:"hidden" }}>
            <div style={{ position:"absolute", right:"-40px", top:"-40px", width:"280px", height:"280px",
              borderRadius:"50%", background:"radial-gradient(circle, rgba(168,85,247,0.15) 0%, transparent 70%)",
              animation:"pulseGlow 5s ease-in-out infinite", pointerEvents:"none" }}/>
            <div style={{ position:"absolute", right:"60px", top:"-30px", animation:"float 4s ease-in-out infinite" }}>
              <div style={{ width:"160px", height:"160px", borderRadius:"50%",
                border:"22px solid transparent",
                background:"linear-gradient(#0a0b14,#0a0b14) padding-box, linear-gradient(135deg,#a855f7,#60a5fa,#c026d3) border-box",
                opacity:0.35, transform:"rotate(-20deg) scaleY(0.6)" }}/>
            </div>
            <h2 className="font-barlow-cond" style={{ fontSize:"clamp(28px,4.5vw,56px)",
              fontWeight:900, color:"white", textTransform:"uppercase",
              letterSpacing:"2px", marginBottom:"20px", maxWidth:"680px" }}>
              SAFE AND SECURE BETTING
            </h2>
            <p style={{ fontSize:"15px", color:"rgba(255,255,255,0.7)", lineHeight:1.8,
              maxWidth:"580px", marginBottom:"36px" }}>
              With RV Gaming, your safety comes first. We offer secure transactions, multiple payment methods, and fast withdrawals for a smooth and reliable betting experience.
            </p>
            <Link href="/about" id="sportsbook-about-btn" className="sb-arrow-btn" style={{
              display:"inline-flex", alignItems:"center", background:"transparent",
              border:"2px solid rgba(168,85,247,0.6)", borderRadius:"100px",
              padding:"4px 4px 4px 24px", textDecoration:"none", transition:"all 0.25s" }}>
              <span className="font-barlow-cond" style={{ fontSize:"14px", fontWeight:800,
                color:"white", letterSpacing:"2px", marginRight:"14px" }}>ABOUT US</span>
              <div style={{ width:"40px", height:"40px", borderRadius:"50%",
                background:"linear-gradient(135deg,#7c3aed,#a855f7)", display:"flex",
                alignItems:"center", justifyContent:"center", fontSize:"18px", color:"white" }}>↗</div>
            </Link>
          </div>
        </section>

        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
