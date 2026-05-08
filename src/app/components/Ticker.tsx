"use client";

const items = [
  "Live Dealer Games",
  "Crash Games",
  "Virtual Casino Games",
  "Live Events",
  "Platform Uptime Guarantee",
  "Live Dealer Games",
  "Crash Games",
  "Virtual Casino Games",
  "Live Events",
  "Platform Uptime Guarantee",
];

export default function Ticker() {
  const doubled = [...items, ...items];
  return (
    <div
      id="ticker"
      style={{
        width: "100%",
        overflow: "hidden",
        background: "rgba(168,85,247,0.08)",
        borderTop: "1px solid rgba(168,85,247,0.2)",
        borderBottom: "1px solid rgba(168,85,247,0.2)",
        padding: "10px 0",
      }}
    >
      <div
        style={{
          display: "flex",
          animation: "ticker 28s linear infinite",
          width: "max-content",
        }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="font-barlow-cond"
            style={{
              margin: "0 28px",
              fontSize: "13px",
              fontWeight: 600,
              letterSpacing: "2px",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.7)",
              whiteSpace: "nowrap",
            }}
          >
            <span style={{ color: "#a855f7", marginRight: "16px" }}>◆</span>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
