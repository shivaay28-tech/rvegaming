"use client";

import Navbar from "../../components/Navbar";
import ContactSection from "../../components/ContactSection";
import Footer from "../../components/Footer";
import Image from "next/image";
import Link from "next/link";

/* ── SVG Icons ── */
const CasinoIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="24" r="20" stroke="white" strokeWidth="2.5"/>
    <circle cx="24" cy="24" r="8" stroke="white" strokeWidth="2.5"/>
    <path d="M24 4v8M24 36v8M4 24h8M36 24h8" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
  </svg>
);
const SportIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <path d="M24 8l6 4v8l-6 4-6-4v-8l6-4z" stroke="white" strokeWidth="2.5" strokeLinejoin="round"/>
    <path d="M6 36l8-10h20l8 10" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="38" cy="38" r="5" stroke="white" strokeWidth="2.5"/>
    <path d="M10 38h24" stroke="white" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);
const BackendIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="24" r="7" stroke="white" strokeWidth="2.5"/>
    <path d="M24 4v6M24 38v6M4 24h6M38 24h6M8.7 8.7l4.2 4.2M35.1 35.1l4.2 4.2M39.3 8.7l-4.2 4.2M12.9 35.1l-4.2 4.2"
      stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
  </svg>
);
const PaymentIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <rect x="4" y="12" width="40" height="28" rx="4" stroke="white" strokeWidth="2.5"/>
    <path d="M4 20h40" stroke="white" strokeWidth="2.5"/>
    <rect x="10" y="28" width="10" height="5" rx="1.5" fill="white"/>
  </svg>
);

/* ── Services section SVGs ── */
const WLIcon = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
    <circle cx="22" cy="16" r="6" stroke="white" strokeWidth="2.5"/>
    <path d="M8 40c0-7.732 6.268-14 14-14s14 6.268 14 14" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M22 10v3M22 19v3" stroke="white" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);
const RiskIcon = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
    <path d="M22 4l18 32H4L22 4z" stroke="white" strokeWidth="2.5" strokeLinejoin="round"/>
    <path d="M22 18v8" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
    <circle cx="22" cy="30" r="1.5" fill="white"/>
    <circle cx="32" cy="30" r="6" fill="#0a0b14" stroke="white" strokeWidth="2.5"/>
    <path d="M30 30l1.5 1.5L34 28" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const MarketingIcon = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
    <rect x="12" y="6" width="20" height="32" rx="4" stroke="white" strokeWidth="2.5"/>
    <path d="M18 16h8M18 22h8M18 28h5" stroke="white" strokeWidth="2" strokeLinecap="round"/>
    <path d="M34 10l4-2v20l-4-2" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const AffiliateIcon = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
    <circle cx="22" cy="22" r="5" stroke="white" strokeWidth="2.5"/>
    <circle cx="8"  cy="12" r="4" stroke="white" strokeWidth="2"/>
    <circle cx="36" cy="12" r="4" stroke="white" strokeWidth="2"/>
    <circle cx="8"  cy="32" r="4" stroke="white" strokeWidth="2"/>
    <circle cx="36" cy="32" r="4" stroke="white" strokeWidth="2"/>
    <path d="M12 14l6 6M26 24l6 6M32 14l-6 6M18 24l-6 6" stroke="white" strokeWidth="1.5"/>
  </svg>
);
const BackOfficeIcon = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
    <circle cx="16" cy="14" r="5" stroke="white" strokeWidth="2.5"/>
    <path d="M6 36c0-5.523 4.477-10 10-10" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M26 24l3 3 6-6" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="32" cy="24" r="9" stroke="white" strokeWidth="2"/>
  </svg>
);
const SupportIcon = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
    <path d="M8 30V22C8 13.163 14.163 7 23 7s15 6.163 15 15v8" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
    <rect x="4"  y="28" width="8"  height="10" rx="3" stroke="white" strokeWidth="2.5"/>
    <rect x="32" y="28" width="8"  height="10" rx="3" stroke="white" strokeWidth="2.5"/>
    <path d="M22 37c2 2 5 2 7 0" stroke="white" strokeWidth="2" strokeLinecap="round"/>
    <circle cx="19" cy="22" r="1.5" fill="white"/>
    <circle cx="25" cy="22" r="1.5" fill="white"/>
  </svg>
);

const services = [
  { id:"wl",       Icon: WLIcon,        title:"WHITE LABEL SOLUTION",  border:"rgba(168,85,247,0.7)", arrow:"#a855f7",
    desc:"Get all the fun of RV sportsbook, RV Casino, ready to go live in 10 days." },
  { id:"risk",     Icon: RiskIcon,      title:"RISK MANAGEMENT",       border:"rgba(234,179,8,0.7)",  arrow:"#eab308",
    desc:"Ensure business and player safety with 24/7 risk management, anti-fraud support, suspicious activity checks, responsible gambling measures, GDPR compliance, and player monitoring." },
  { id:"mkt",      Icon: MarketingIcon, title:"APP MARKETING TOOLS",   border:"rgba(236,72,153,0.7)", arrow:"#ec4899",
    desc:"Promote your brand effortlessly with RV Gaming's app marketing tools, featuring push notifications, in-app promotions, personalized offers, and user engagement analytics." },
  { id:"aff",      Icon: AffiliateIcon, title:"AFFILIATE PANEL",       border:"rgba(34,197,94,0.7)",  arrow:"#22c55e",
    desc:"Manage affiliates with ease. Track referrals, manage commissions, generate detailed reports, and optimize your partner network for maximum growth." },
  { id:"backoff",  Icon: BackOfficeIcon,title:"BACK OFFICE",           border:"rgba(168,85,247,0.7)", arrow:"#a855f7",
    desc:"Powerful management dashboard for player management, KYC, reporting, configuration, and full control over your iGaming operation." },
  { id:"support",  Icon: SupportIcon,   title:"SUPPORT PANEL",         border:"rgba(234,179,8,0.7)",  arrow:"#eab308",
    desc:"Integrated support tools with live chat, ticketing, CRM integration, and 24/7 monitoring to ensure your players are always satisfied." },
];

const keyFeatures = [
  { id:"casino-plat",  Icon: CasinoIcon,   title:"Casino Platform",     desc:"Full game portfolio with exclusive games." },
  { id:"sport-bet",    Icon: SportIcon,     title:"Sport Betting",       desc:"Comprehensive markets with premium options." },
  { id:"backend-mgmt", Icon: BackendIcon,   title:"Backend Management",  desc:"Full suite of management and reporting tools." },
  { id:"payment-sol",  Icon: PaymentIcon,   title:"Payment Solutions",   desc:"Advanced integration and security features." },
];

export default function WhiteLabelPage() {
  return (
    <>
      <Navbar />
      <style>{`
        @keyframes pulseGlow {
          0%,100% { opacity:0.5; transform:scale(1); }
          50%      { opacity:1;   transform:scale(1.06); }
        }
        @keyframes fadeUp {
          from { opacity:0; transform:translateY(28px); }
          to   { opacity:1; transform:translateY(0); }
        }
        .wl-card:hover { transform:translateY(-4px); transition:transform 0.3s ease; }
        .wl-svc-card:hover { border-color: rgba(255,255,255,0.4) !important; }
        .wl-arrow-btn:hover { opacity:0.85; transform:scale(1.03); }
      `}</style>

      <main style={{ background:"var(--bg)", minHeight:"100vh", paddingTop:"70px" }}>

        {/* ══ 1. HERO ══ */}
        <section style={{
          minHeight:"88vh", display:"flex", alignItems:"center", position:"relative",
          overflow:"hidden",
          background:"radial-gradient(ellipse at 10% 60%, rgba(55,25,180,0.45) 0%, transparent 55%), radial-gradient(ellipse at 90% 30%, rgba(20,70,180,0.3) 0%, transparent 50%), #080a14",
        }}>
          <div style={{ position:"absolute", left:"-80px", top:"20%", width:"480px", height:"480px",
            borderRadius:"50%", background:"radial-gradient(circle, rgba(80,40,220,0.28) 0%, transparent 70%)",
            filter:"blur(55px)", animation:"pulseGlow 5s ease-in-out infinite", pointerEvents:"none" }} />

          <div style={{ maxWidth:"1280px", margin:"0 auto", padding:"80px 48px", position:"relative", zIndex:1,
            animation:"fadeUp 0.8s ease both" }}>
            {/* Badge */}
            <div style={{ display:"inline-flex", alignItems:"center", border:"1px solid rgba(99,102,241,0.6)",
              borderRadius:"100px", padding:"6px 18px", marginBottom:"28px" }}>
              <span style={{ fontSize:"12px", fontWeight:700, color:"rgba(255,255,255,0.75)",
                letterSpacing:"2px", textTransform:"uppercase" }}>WHITE LABEL SOLUTION</span>
            </div>

            <h1 className="font-barlow-cond" style={{
              fontSize:"clamp(48px, 8.5vw, 104px)", fontWeight:900, color:"white",
              lineHeight:1.0, textTransform:"uppercase", maxWidth:"820px", marginBottom:"28px",
            }}>
              LAUNCH YOUR IGAMING BRAND WITH RV'S WHITE LABEL SOLUTIONS
            </h1>

            <div style={{ borderLeft:"3px solid #a855f7", paddingLeft:"16px", marginBottom:"44px", maxWidth:"520px" }}>
              <p style={{ fontSize:"15px", color:"rgba(255,255,255,0.7)", lineHeight:1.7, fontFamily:"monospace" }}>
                A complete, ready-to-deploy solution<br/>tailored to your needs.
              </p>
            </div>

            <Link href="/contact" id="wl-get-started-btn" className="wl-arrow-btn" style={{
              display:"inline-flex", alignItems:"center", background:"transparent",
              border:"2px solid rgba(168,85,247,0.65)", borderRadius:"100px",
              padding:"4px 4px 4px 28px", textDecoration:"none", transition:"all 0.25s",
            }}>
              <span className="font-barlow-cond" style={{ fontSize:"15px", fontWeight:800, color:"white",
                letterSpacing:"2px", marginRight:"16px" }}>GET STARTED TODAY</span>
              <div style={{ width:"44px", height:"44px", borderRadius:"50%",
                background:"linear-gradient(135deg,#7c3aed,#a855f7)", display:"flex",
                alignItems:"center", justifyContent:"center", fontSize:"18px", color:"white" }}>↗</div>
            </Link>
          </div>
        </section>

        {/* ══ 2. EFFORTLESS ENTRY + 2 product cards ══ */}
        <section style={{ padding:"80px 48px", background:"var(--bg2)" }}>
          <div style={{ maxWidth:"1280px", margin:"0 auto" }}>
            <h2 className="font-barlow-cond" style={{
              fontSize:"clamp(28px,4.5vw,56px)", fontWeight:900, color:"white",
              textTransform:"uppercase", textAlign:"center", lineHeight:1.1,
              letterSpacing:"2px", marginBottom:"24px",
            }}>
              EFFORTLESS ENTRY<br />INTO THE IGAMING INDUSTRY
            </h2>
            <p style={{ fontSize:"15px", color:"rgba(255,255,255,0.62)", lineHeight:1.8,
              textAlign:"center", maxWidth:"860px", margin:"0 auto 52px" }}>
              RV White Label solution provides everything you need to launch and manage your own online casino or
              sportsbook, without the complexity of building a platform from scratch. We handle the backend,
              technical infrastructure, and compliance, allowing you to focus on growing your brand and engaging players.
            </p>

            {/* 2-column product cards */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"20px" }}>
              {/* Online Casino Software */}
              <div className="wl-card" style={{ background:"#0a0b14", border:"1px solid rgba(168,85,247,0.2)",
                borderRadius:"20px", overflow:"hidden", cursor:"pointer" }}>
                <div style={{ position:"relative", height:"280px" }}>
                  <Image src="https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=700&q=75"
                    alt="Online Casino Software" fill
                    style={{ objectFit:"cover", filter:"brightness(0.6) saturate(1.3)" }} sizes="50vw"/>
                  <div style={{ position:"absolute", inset:0,
                    background:"linear-gradient(to bottom, transparent 40%, rgba(10,11,20,1) 100%)" }}/>
                </div>
                <div style={{ padding:"24px 28px 32px" }}>
                  <h3 style={{ fontSize:"22px", fontWeight:800, color:"white", marginBottom:"10px",
                    fontFamily:"'Barlow Condensed', sans-serif" }}>Online Casino Software</h3>
                  <p style={{ fontSize:"14px", color:"rgba(255,255,255,0.62)", lineHeight:1.7 }}>
                    Comprehensive online gaming software for the creation, operation, and promotion of your online casino
                    with 15,000+ games from top providers.
                  </p>
                </div>
              </div>

              {/* Sportsbook Software */}
              <div className="wl-card" style={{ background:"#0a0b14", border:"1px solid rgba(168,85,247,0.2)",
                borderRadius:"20px", overflow:"hidden", cursor:"pointer" }}>
                <div style={{ position:"relative", height:"280px" }}>
                  <Image src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=700&q=75"
                    alt="Sportsbook Software" fill
                    style={{ objectFit:"cover", filter:"brightness(0.55) saturate(1.4)" }} sizes="50vw"/>
                  <div style={{ position:"absolute", inset:0,
                    background:"linear-gradient(to bottom, transparent 40%, rgba(10,11,20,1) 100%)" }}/>
                </div>
                <div style={{ padding:"24px 28px 32px" }}>
                  <h3 style={{ fontSize:"22px", fontWeight:800, color:"white", marginBottom:"10px",
                    fontFamily:"'Barlow Condensed', sans-serif" }}>Sportbook Software</h3>
                  <p style={{ fontSize:"14px", color:"rgba(255,255,255,0.62)", lineHeight:1.7 }}>
                    Build a full-featured sports betting website in any jurisdiction of your choice with 100,000+ events
                    and live betting across all major sports.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══ 3. KEY FEATURES — dark card with list ══ */}
        <section style={{ padding:"60px 48px", background:"var(--bg)" }}>
          <div style={{ maxWidth:"1280px", margin:"0 auto" }}>
            <h2 className="font-barlow-cond" style={{
              fontSize:"clamp(24px,4vw,48px)", fontWeight:900, color:"white",
              textTransform:"uppercase", textAlign:"center", letterSpacing:"2px", marginBottom:"12px",
            }}>
              RV'S WHITE LABEL SOLUTION
            </h2>

            <div style={{ background:"#0a0b14", border:"1px solid rgba(168,85,247,0.15)",
              borderRadius:"20px", padding:"48px 48px", marginTop:"32px" }}>
              <h3 className="font-barlow-cond" style={{ fontSize:"clamp(28px,4vw,52px)", fontWeight:900,
                color:"white", textTransform:"uppercase", letterSpacing:"2px", marginBottom:"40px" }}>
                KEY FEATURES
              </h3>

              {keyFeatures.map((f, i) => (
                <div key={f.id}>
                  <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between",
                    padding:"24px 0" }}>
                    <div>
                      <h4 style={{ fontSize:"18px", fontWeight:800, color:"white", marginBottom:"6px",
                        fontFamily:"'Barlow Condensed', sans-serif", letterSpacing:"0.5px" }}>
                        {f.title}
                      </h4>
                      <p style={{ fontSize:"14px", color:"rgba(255,255,255,0.5)", lineHeight:1.6 }}>
                        {f.desc}
                      </p>
                    </div>
                    <div style={{ flexShrink:0, marginLeft:"24px", opacity:0.7 }}>
                      <f.Icon />
                    </div>
                  </div>
                  {i < keyFeatures.length - 1 && (
                    <div style={{ height:"1px", background:"rgba(255,255,255,0.08)" }} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ 4. OUR iGAMING SERVICES ══ */}
        <section style={{ padding:"60px 48px 80px", background:"var(--bg2)" }}>
          <div style={{ maxWidth:"1280px", margin:"0 auto" }}>
            <h2 className="font-barlow-cond" style={{
              fontSize:"clamp(28px,4.5vw,56px)", fontWeight:900, color:"white",
              textTransform:"uppercase", textAlign:"center", letterSpacing:"2px", marginBottom:"44px",
            }}>
              OUR IGAMING SERVICES
            </h2>

            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"16px" }}>
              {services.map((s) => (
                <div key={s.id} className="wl-card wl-svc-card" style={{
                  background:"#0a0b14", border:`1.5px solid ${s.border}`,
                  borderRadius:"16px", padding:"28px 28px 32px", position:"relative",
                  transition:"all 0.3s",
                  boxShadow:`0 0 18px ${s.border.replace(/[\d.]+\)$/, "0.1)")}`,
                }}>
                  {/* Top-right arrow */}
                  <div style={{ position:"absolute", top:"20px", right:"20px",
                    fontSize:"22px", color:s.arrow, fontWeight:700 }}>↗</div>
                  <div style={{ marginBottom:"20px" }}><s.Icon /></div>
                  <h3 className="font-barlow-cond" style={{ fontSize:"19px", fontWeight:900, color:"white",
                    textTransform:"uppercase", letterSpacing:"1px", marginBottom:"12px", paddingRight:"24px" }}>
                    {s.title}
                  </h3>
                  <p style={{ fontSize:"13px", color:"rgba(255,255,255,0.6)", lineHeight:1.75 }}>
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
