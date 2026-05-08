"use client";

import Navbar from "../components/Navbar";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import BlogCard from "../components/BlogCard";

const posts = [
  {
    id: "1",
    slug: "most-ondemand-igaming-solutions",
    title: "The Most Ondemand iGaming Solutions: RV Gaming",
    date: "March 21, 2025",
    img: "/blog-1.png",
  },
  {
    id: "2",
    slug: "trusted-igaming-solution-provider",
    title: "Trusted iGaming Solution Provider: RV Gaming",
    date: "March 21, 2025",
    img: "/blog-2.png",
  },
];

export default function BlogPage() {
  return (
    <>
      <Navbar />

      <main
        style={{
          background: "var(--bg2)",
          minHeight: "100vh",
          paddingTop: "70px",
        }}
      >
        {/* ── Page heading ── */}
        <div
          style={{
            paddingTop: "56px",
            paddingBottom: "48px",
            textAlign: "center",
          }}
        >
          <h1
            id="blog-heading"
            className="font-barlow-cond"
            style={{
              fontSize: "clamp(36px, 6vw, 56px)",
              fontWeight: 900,
              color: "white",
              letterSpacing: "3px",
              textTransform: "uppercase",
            }}
          >
            BLOGS
          </h1>
        </div>

        {/* ── Blog card grid ── */}
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            padding: "0 28px 80px",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "24px",
            }}
          >
            {posts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>

          {/* ── Pagination ── */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "8px",
              marginTop: "48px",
            }}
          >
            <button
              id="pagination-prev"
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "6px",
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "rgba(255,255,255,0.6)",
                cursor: "pointer",
                fontSize: "18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              ‹
            </button>

            <button
              id="pagination-page-1"
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "6px",
                background: "linear-gradient(135deg, #a855f7, #7c3aed)",
                border: "none",
                color: "white",
                cursor: "pointer",
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: "14px",
                fontWeight: 700,
              }}
            >
              1
            </button>

            <button
              id="pagination-next"
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "6px",
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "rgba(255,255,255,0.6)",
                cursor: "pointer",
                fontSize: "18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              ›
            </button>
          </div>
        </div>

        {/* ── Contact section (same as homepage) ── */}
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
