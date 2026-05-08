"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import Image from "next/image";

const lookingForOptions = [
  "Casino Games Platform",
  "Sportsbook Solution",
  "White Label Casino",
  "API Integration",
  "Partnership Opportunity",
  "General Inquiry",
];

/* Shared input/label style helpers */
const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "14px",
  fontWeight: 700,
  color: "white",
  marginBottom: "8px",
  fontFamily: "'Barlow Condensed', sans-serif",
  letterSpacing: "0.5px",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  background: "rgba(255,255,255,0.06)",
  border: "1px solid rgba(255,255,255,0.15)",
  borderRadius: "8px",
  padding: "13px 16px",
  fontSize: "14px",
  color: "white",
  outline: "none",
  boxSizing: "border-box",
  transition: "border-color 0.2s",
  fontFamily: "inherit",
};

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    lookingFor: "",
    message: "",
    consent: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const target = e.target;
    const value = target.type === "checkbox"
      ? (target as HTMLInputElement).checked
      : target.value;
    setForm((prev) => ({ ...prev, [target.name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Navbar />

      <main style={{ background: "var(--bg)", minHeight: "100vh", paddingTop: "70px" }}>

        {/* ══════════════════════════════════════
            CONTACT FORM SECTION
        ══════════════════════════════════════ */}
        <section
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "64px 48px 80px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "48px",
            alignItems: "start",
          }}
        >
          {/* ── Left column ── */}
          <div>
            <h1
              style={{
                fontSize: "clamp(28px, 4vw, 44px)",
                fontWeight: 800,
                color: "white",
                marginBottom: "32px",
                fontFamily: "'Barlow Condensed', sans-serif",
                letterSpacing: "1px",
              }}
            >
              Contact Us
            </h1>

            {/* ICE Gaming event banner */}
            <div
              style={{
                borderRadius: "16px",
                overflow: "hidden",
                border: "1px solid rgba(255,255,255,0.1)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
              }}
            >
              <Image
                src="/contact-ice-banner.png"
                alt="ICE Gaming Expo 2026 – Fira Barcelona"
                width={560}
                height={420}
                style={{ width: "100%", height: "auto", display: "block" }}
              />
            </div>
          </div>

          {/* ── Right column — form ── */}
          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "20px",
              padding: "40px 36px",
            }}
          >
            {submitted ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "60px 20px",
                }}
              >
                <div style={{ fontSize: "52px", marginBottom: "20px" }}>✅</div>
                <h2
                  className="font-barlow-cond"
                  style={{ fontSize: "28px", fontWeight: 800, color: "white", marginBottom: "12px" }}
                >
                  Message Sent!
                </h2>
                <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "15px" }}>
                  Thank you for reaching out. Our team will get back to you shortly.
                </p>
              </div>
            ) : (
              <>
                <h2
                  style={{
                    fontSize: "22px",
                    fontWeight: 800,
                    color: "white",
                    marginBottom: "8px",
                    fontFamily: "'Barlow Condensed', sans-serif",
                    letterSpacing: "0.5px",
                  }}
                >
                  Get in touch
                </h2>
                <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.55)", lineHeight: 1.7, marginBottom: "28px" }}>
                  We'd love to hear from you! Whether you have a question about our products, want to explore partnership opportunities, or need support, our team is ready to help.
                </p>

                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  {/* Name */}
                  <div>
                    <label htmlFor="contact-name" style={labelStyle}>Name</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="Name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      style={inputStyle}
                      onFocus={(e) => (e.target.style.borderColor = "rgba(168,85,247,0.7)")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.15)")}
                    />
                  </div>

                  {/* Company Name */}
                  <div>
                    <label htmlFor="contact-company" style={labelStyle}>Company Name</label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      placeholder="Company name"
                      value={form.company}
                      onChange={handleChange}
                      style={inputStyle}
                      onFocus={(e) => (e.target.style.borderColor = "rgba(168,85,247,0.7)")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.15)")}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="contact-email" style={labelStyle}>
                      Email<span style={{ color: "#a855f7" }}>*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="example@email.com"
                      required
                      value={form.email}
                      onChange={handleChange}
                      style={inputStyle}
                      onFocus={(e) => (e.target.style.borderColor = "rgba(168,85,247,0.7)")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.15)")}
                    />
                  </div>

                  {/* Are you looking for — dropdown */}
                  <div>
                    <label htmlFor="contact-looking" style={labelStyle}>Are you looking for</label>
                    <select
                      id="contact-looking"
                      name="lookingFor"
                      value={form.lookingFor}
                      onChange={handleChange}
                      style={{
                        ...inputStyle,
                        cursor: "pointer",
                        appearance: "auto",
                        color: form.lookingFor ? "white" : "rgba(255,255,255,0.45)",
                      }}
                      onFocus={(e) => (e.target.style.borderColor = "rgba(168,85,247,0.7)")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.15)")}
                    >
                      <option value="" style={{ background: "#0a0b14" }}>Select an option</option>
                      {lookingForOptions.map((opt) => (
                        <option key={opt} value={opt} style={{ background: "#0a0b14" }}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="contact-message" style={labelStyle}>Message</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      placeholder="Type your message here..."
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      style={{
                        ...inputStyle,
                        resize: "vertical",
                        minHeight: "120px",
                      }}
                      onFocus={(e) => (e.target.style.borderColor = "rgba(168,85,247,0.7)")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.15)")}
                    />
                  </div>

                  {/* Consent checkbox */}
                  <label
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "12px",
                      cursor: "pointer",
                    }}
                  >
                    <input
                      id="contact-consent"
                      name="consent"
                      type="checkbox"
                      required
                      checked={form.consent}
                      onChange={handleChange}
                      style={{
                        width: "16px",
                        height: "16px",
                        marginTop: "2px",
                        flexShrink: 0,
                        accentColor: "#a855f7",
                        cursor: "pointer",
                      }}
                    />
                    <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.6)", lineHeight: 1.6 }}>
                      By clicking "submit" you give consent to RV Gaming to process your personal data so we can contact you.
                    </span>
                  </label>

                  {/* Submit button */}
                  <button
                    id="contact-submit-btn"
                    type="submit"
                    style={{
                      background: "linear-gradient(135deg, #7c3aed, #a855f7)",
                      border: "none",
                      borderRadius: "100px",
                      padding: "14px 40px",
                      color: "white",
                      fontSize: "14px",
                      fontWeight: 700,
                      letterSpacing: "2px",
                      cursor: "pointer",
                      fontFamily: "'Barlow Condensed', sans-serif",
                      textTransform: "uppercase",
                      transition: "opacity 0.2s, transform 0.2s",
                      alignSelf: "flex-end",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.opacity = "0.85";
                      (e.currentTarget as HTMLElement).style.transform = "scale(1.03)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.opacity = "1";
                      (e.currentTarget as HTMLElement).style.transform = "scale(1)";
                    }}
                  >
                    SUBMIT
                  </button>
                </form>
              </>
            )}
          </div>
        </section>

        {/* ══════════════════════════════════════
            Contact + License footer widget
        ══════════════════════════════════════ */}
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
