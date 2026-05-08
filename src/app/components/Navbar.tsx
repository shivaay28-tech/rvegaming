"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

const products = [
  {
    id: "casino-games",
    title: "CASINO GAMES",
    desc: "Robust casino software that stands out among the competition",
    img: "/product-casino.png",
    href: "/products/casino-games",
  },
  {
    id: "sportsbook",
    title: "SPORTSBOOK",
    desc: "Launch your own casino brand with a fully customizable platform.",
    img: "/product-sportsbook.png",
    href: "/products/sportsbook",
  },
  {
    id: "white-label",
    title: "WHITE LABEL",
    desc: "A comprehensive solution that can be rebranded and customized for your business.",
    img: "/product-whitelabel.png",
    href: "/products/white-label",
  },
];

const navLinks = [
  { label: "HOME", href: "/", hasDropdown: false },
  { label: "PRODUCTS", href: "/products", hasDropdown: true },
  { label: "BLOG", href: "/blog", hasDropdown: false },
  { label: "ABOUT US", href: "/about", hasDropdown: false },
  { label: "CONTACT US", href: "/contact", hasDropdown: false },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [productsOpen, setProductsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const productsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        productsRef.current &&
        !productsRef.current.contains(e.target as Node)
      ) {
        setProductsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <header
      id="navbar"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: scrolled ? "rgba(10,11,20,0.97)" : "rgba(10,11,20,0.75)",
        backdropFilter: "blur(16px)",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.07)" : "none",
        transition: "all 0.3s ease",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 28px",
          height: "70px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "24px",
        }}
      >
        {/* ── Logo ── */}
        <Link
          href="/"
          id="nav-logo"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            textDecoration: "none",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: "38px",
              height: "38px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, #a855f7, #60a5fa)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 16px rgba(168,85,247,0.45)",
              flexShrink: 0,
            }}
          >
            <span
              className="font-barlow-cond"
              style={{ fontSize: "15px", fontWeight: 900, color: "white", letterSpacing: "-0.5px" }}
            >
              RV
            </span>
          </div>
          <div style={{ lineHeight: 1.15 }}>
            <div
              className="font-barlow-cond"
              style={{ fontSize: "18px", fontWeight: 800, color: "white", letterSpacing: "1px" }}
            >
              RV GAMING
            </div>
            <div
              className="font-barlow-cond"
              style={{ fontSize: "8px", color: "rgba(255,255,255,0.4)", letterSpacing: "3px" }}
            >
              IGAMING SOLUTIONS
            </div>
          </div>
        </Link>

        {/* ── Desktop nav links ── */}
        <nav
          id="desktop-nav"
          className="nav-desktop"
          style={{ alignItems: "center", gap: "32px", flex: 1, justifyContent: "center" }}
        >
          {navLinks.map((link, i) =>
            link.hasDropdown ? (
              /* PRODUCTS with dropdown */
              <div
                key={link.href}
                ref={productsRef}
                style={{ position: "relative" }}
              >
                <button
                  id="nav-products-btn"
                  className="font-barlow-cond"
                  onClick={() => setProductsOpen((v) => !v)}
                  onMouseEnter={() => setProductsOpen(true)}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontSize: "14px",
                    fontWeight: 600,
                    letterSpacing: "1.5px",
                    color: productsOpen || activeIndex === i ? "#a855f7" : "rgba(255,255,255,0.72)",
                    transition: "color 0.2s",
                    display: "flex",
                    alignItems: "center",
                    gap: "5px",
                    padding: 0,
                    whiteSpace: "nowrap",
                  }}
                >
                  {link.label}
                  <span
                    style={{
                      display: "inline-block",
                      fontSize: "9px",
                      transition: "transform 0.2s",
                      transform: productsOpen ? "rotate(180deg)" : "rotate(0deg)",
                      marginTop: "1px",
                    }}
                  >
                    ▼
                  </span>
                </button>

                {/* ── Products Dropdown Panel ── */}
                {productsOpen && (
                  <div
                    ref={dropdownRef}
                    id="products-dropdown"
                    onMouseLeave={() => setProductsOpen(false)}
                    style={{
                      position: "absolute",
                      top: "calc(100% + 18px)",
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "460px",
                      background: "rgba(8,9,18,0.98)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "12px",
                      padding: "8px",
                      boxShadow: "0 24px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(168,85,247,0.1)",
                      backdropFilter: "blur(20px)",
                      zIndex: 200,
                    }}
                  >
                    {products.map((product, idx) => (
                      <Link
                        key={product.id}
                        href={product.href}
                        id={`dropdown-${product.id}`}
                        onClick={() => setProductsOpen(false)}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "16px",
                          padding: "14px 16px",
                          borderRadius: "8px",
                          textDecoration: "none",
                          borderBottom:
                            idx < products.length - 1
                              ? "1px solid rgba(255,255,255,0.06)"
                              : "none",
                          transition: "background 0.18s",
                        }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLElement).style.background =
                            "rgba(168,85,247,0.1)";
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLElement).style.background = "transparent";
                        }}
                      >
                        {/* Thumbnail */}
                        <div
                          style={{
                            width: "64px",
                            height: "64px",
                            borderRadius: "8px",
                            overflow: "hidden",
                            flexShrink: 0,
                            position: "relative",
                          }}
                        >
                          <Image
                            src={product.img}
                            alt={product.title}
                            fill
                            style={{ objectFit: "cover" }}
                            sizes="64px"
                          />
                        </div>

                        {/* Text */}
                        <div>
                          <div
                            className="font-barlow-cond"
                            style={{
                              fontSize: "15px",
                              fontWeight: 800,
                              color: "white",
                              letterSpacing: "1.5px",
                              marginBottom: "5px",
                            }}
                          >
                            {product.title}
                          </div>
                          <div
                            className="font-barlow-cond"
                            style={{
                              fontSize: "11px",
                              color: "rgba(255,255,255,0.5)",
                              letterSpacing: "0.8px",
                              lineHeight: 1.5,
                              textTransform: "uppercase",
                            }}
                          >
                            {product.desc}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              /* Regular nav link */
              <Link
                key={link.href}
                href={link.href}
                id={`nav-${link.label.toLowerCase().replace(" ", "-")}`}
                className="font-barlow-cond"
                onClick={() => setActiveIndex(i)}
                style={{
                  fontSize: "14px",
                  fontWeight: 600,
                  letterSpacing: "1.5px",
                  textDecoration: "none",
                  color: activeIndex === i ? "#a855f7" : "rgba(255,255,255,0.72)",
                  transition: "color 0.2s",
                  whiteSpace: "nowrap",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "#a855f7";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color =
                    activeIndex === i ? "#a855f7" : "rgba(255,255,255,0.72)";
                }}
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        {/* ── Right: SEE DEMO + hamburger ── */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", flexShrink: 0 }}>
          <Link
            href="https://dollar365.com"
            target="_blank"
            rel="noopener noreferrer"
            id="nav-demo-btn"
            className="nav-demo-desktop font-barlow-cond"
            style={{
              padding: "9px 26px",
              borderRadius: "100px",
              border: "2px solid white",
              color: "white",
              fontSize: "13px",
              fontWeight: 700,
              letterSpacing: "1.5px",
              textDecoration: "none",
              textTransform: "uppercase" as const,
              transition: "all 0.25s",
              background: "transparent",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = "white";
              el.style.color = "#0a0b14";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = "transparent";
              el.style.color = "white";
            }}
          >
            SEE DEMO
          </Link>

          {/* Mobile hamburger */}
          <button
            id="mobile-menu-btn"
            className="nav-mobile-btn"
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "white",
              padding: "4px",
              flexDirection: "column",
              gap: "5px",
            }}
          >
            <span style={{ display: "block", width: "22px", height: "2px", background: "white", borderRadius: "2px" }} />
            <span style={{ display: "block", width: "22px", height: "2px", background: "white", borderRadius: "2px" }} />
            <span style={{ display: "block", width: "22px", height: "2px", background: "white", borderRadius: "2px" }} />
          </button>
        </div>
      </div>

      {/* ── Mobile menu ── */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          style={{
            background: "rgba(10,11,20,0.99)",
            borderTop: "1px solid rgba(255,255,255,0.07)",
            padding: "12px 28px 20px",
          }}
        >
          {navLinks.map((link, i) => (
            <div key={link.href}>
              <Link
                href={link.href}
                className="font-barlow-cond"
                style={{
                  display: "block",
                  padding: "11px 0",
                  fontSize: "15px",
                  fontWeight: 600,
                  letterSpacing: "1.5px",
                  color: i === 0 ? "#a855f7" : "rgba(255,255,255,0.75)",
                  textDecoration: "none",
                  borderBottom: "1px solid rgba(255,255,255,0.05)",
                }}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
              {/* Mobile products submenu */}
              {link.hasDropdown && (
                <div style={{ paddingLeft: "16px" }}>
                  {products.map((product) => (
                    <Link
                      key={product.id}
                      href={product.href}
                      className="font-barlow-cond"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        padding: "10px 0",
                        fontSize: "13px",
                        fontWeight: 600,
                        letterSpacing: "1px",
                        color: "rgba(255,255,255,0.55)",
                        textDecoration: "none",
                        borderBottom: "1px solid rgba(255,255,255,0.04)",
                      }}
                      onClick={() => setMobileOpen(false)}
                    >
                      <div
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "6px",
                          overflow: "hidden",
                          position: "relative",
                          flexShrink: 0,
                        }}
                      >
                        <Image
                          src={product.img}
                          alt={product.title}
                          fill
                          style={{ objectFit: "cover" }}
                          sizes="36px"
                        />
                      </div>
                      {product.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link
            href="https://dollar365.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-barlow-cond"
            style={{
              display: "inline-block",
              marginTop: "16px",
              padding: "9px 26px",
              borderRadius: "100px",
              border: "2px solid white",
              color: "white",
              fontSize: "13px",
              fontWeight: 700,
              letterSpacing: "1.5px",
              textDecoration: "none",
            }}
            onClick={() => setMobileOpen(false)}
          >
            SEE DEMO
          </Link>
        </div>
      )}
    </header>
  );
}
