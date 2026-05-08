"use client";

import Image from "next/image";

const games = [
  {
    id: "7updown",
    title: "7 UP DOWN",
    brand: "RV GAMING",
    img: "/game-7updown.png",
    gradient: "linear-gradient(to top, rgba(255,120,30,0.92) 0%, rgba(255,80,0,0.4) 50%, transparent 100%)",
  },
  {
    id: "andarbahar",
    title: "ANDAR BAHAR",
    brand: "RV GAMING",
    img: "/game-andarbahar.png",
    gradient: "linear-gradient(to top, rgba(80,40,180,0.92) 0%, rgba(60,30,140,0.4) 50%, transparent 100%)",
  },
  {
    id: "dragontiger",
    title: "DRAGON TIGER",
    brand: "RV GAMING",
    img: "/game-dragontiger.png",
    gradient: "linear-gradient(to top, rgba(200,30,30,0.92) 0%, rgba(160,20,20,0.4) 50%, transparent 100%)",
  },
  {
    id: "highlow",
    title: "HIGH LOW",
    brand: "RV GAMING",
    img: "/game-highlow.png",
    gradient: "linear-gradient(to top, rgba(180,30,120,0.92) 0%, rgba(140,20,90,0.4) 50%, transparent 100%)",
  },
  {
    id: "teenpatti",
    title: "TEEN PATTI ONE DAY",
    brand: "RV GAMING",
    img: "/game-teenpatti.png",
    gradient: "linear-gradient(to top, rgba(20,120,100,0.92) 0%, rgba(10,80,70,0.4) 50%, transparent 100%)",
  },
  {
    id: "lucky7",
    title: "TEEN PATTI T20",
    brand: "RV GAMING",
    img: "/game-lucky7.png",
    gradient: "linear-gradient(to top, rgba(20,90,180,0.92) 0%, rgba(10,60,140,0.4) 50%, transparent 100%)",
  },
];

export default function GamesSection() {
  return (
    <section
      id="games"
      style={{
        background: "var(--bg)",
        padding: "60px 0",
      }}
    >
      <div
        style={{
          maxWidth: "1300px",
          margin: "0 auto",
          padding: "0 32px",
        }}
      >
        {/* 3-column game card grid */}
        <div className="games-grid">
          {games.map((game) => (
            <div
              key={game.id}
              id={`game-${game.id}`}
              className="card-hover"
              style={{
                position: "relative",
                borderRadius: "16px",
                overflow: "hidden",
                aspectRatio: "3/4",
                cursor: "pointer",
              }}
            >
              {/* Game image */}
              <Image
                src={game.img}
                alt={game.title}
                fill
                style={{ objectFit: "cover" }}
                sizes="(max-width: 768px) 100vw, 33vw"
              />

              {/* Gradient overlay */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: game.gradient,
                }}
              />

              {/* Text at bottom */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: "20px 22px",
                }}
              >
                <h3
                  className="font-barlow-cond"
                  style={{
                    fontSize: "clamp(22px, 3vw, 32px)",
                    fontWeight: 900,
                    color: "white",
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    lineHeight: 1.1,
                    marginBottom: "4px",
                    textShadow: "0 2px 8px rgba(0,0,0,0.4)",
                  }}
                >
                  {game.title}
                </h3>
                <p
                  className="font-barlow-cond"
                  style={{
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "rgba(255,255,255,0.7)",
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                  }}
                >
                  {game.brand}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
