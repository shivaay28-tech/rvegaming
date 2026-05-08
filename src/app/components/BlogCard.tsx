"use client";

import Link from "next/link";
import Image from "next/image";

interface Post {
  id: string;
  slug: string;
  title: string;
  date: string;
  img: string;
}

interface BlogCardProps {
  post: Post;
}

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      id={`blog-card-${post.id}`}
      style={{
        display: "block",
        textDecoration: "none",
        borderRadius: "14px",
        overflow: "hidden",
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.09)",
        transition: "transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.transform = "translateY(-5px)";
        el.style.boxShadow = "0 20px 50px rgba(168,85,247,0.18)";
        el.style.borderColor = "rgba(168,85,247,0.35)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.transform = "translateY(0)";
        el.style.boxShadow = "none";
        el.style.borderColor = "rgba(255,255,255,0.09)";
      }}
    >
      {/* Thumbnail */}
      <div
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: "16/9",
          overflow: "hidden",
          background: "rgba(168,85,247,0.08)",
        }}
      >
        <Image
          src={post.img}
          alt={post.title}
          fill
          style={{ objectFit: "cover" }}
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>

      {/* Card body */}
      <div style={{ padding: "24px 22px 26px" }}>
        <h2
          className="font-barlow-cond"
          style={{
            fontSize: "clamp(18px, 2.5vw, 24px)",
            fontWeight: 800,
            color: "white",
            lineHeight: 1.3,
            marginBottom: "14px",
            letterSpacing: "0.3px",
          }}
        >
          {post.title}
        </h2>

        {/* Date with calendar icon */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="rgba(168,85,247,0.8)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <span
            className="font-barlow-cond"
            style={{
              fontSize: "14px",
              fontWeight: 600,
              color: "rgba(168,85,247,0.85)",
              letterSpacing: "0.5px",
            }}
          >
            {post.date}
          </span>
        </div>
      </div>
    </Link>
  );
}
