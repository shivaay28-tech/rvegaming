import type { Metadata } from "next";
import "./globals.css";
import DisableDevTools from "./components/DisableDevTools";

export const metadata: Metadata = {
  title: "RV Gaming – Elegant & Reliable iGaming Solution Provider",
  description:
    "Experience the excellence of RV Gaming. Captivating live casino solutions, sportsbook platforms, and white-label iGaming software for operators worldwide.",
  keywords: "iGaming, casino software, sportsbook, white label casino, live dealer games, crash games",
  openGraph: {
    title: "RV Gaming – iGaming Solutions",
    description: "Elegant & Reliable iGaming Solution Provider",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <DisableDevTools />
        {children}
      </body>
    </html>
  );
}

