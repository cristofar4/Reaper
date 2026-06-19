import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { Preloader } from "@/components/layout/Preloader";
import { ScrollProgress } from "@/components/layout/ScrollProgress";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://reaper.systems"),
  title: {
    default: "REAPER — Autonomous Aerospace & Defense Systems",
    template: "%s — REAPER",
  },
  description:
    "Reaper engineers the autonomous aerospace, orbital, and defense systems that secure the next century. Robotics, advanced sensing, satellite networks, and frontier AI.",
  keywords: [
    "aerospace",
    "defense technology",
    "autonomous systems",
    "robotics",
    "satellites",
    "artificial intelligence",
    "advanced sensors",
  ],
  authors: [{ name: "Reaper Systems" }],
  openGraph: {
    title: "REAPER — Autonomous Aerospace & Defense Systems",
    description:
      "The autonomous aerospace, orbital, and defense systems that secure the next century.",
    type: "website",
    siteName: "Reaper",
  },
  twitter: {
    card: "summary_large_image",
    title: "REAPER — Autonomous Aerospace & Defense Systems",
  },
};

export const viewport: Viewport = {
  themeColor: "#06070A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrains.variable} dark`}
      suppressHydrationWarning
    >
      <body className="grain relative min-h-screen bg-ink text-foreground">
        {/* Ambient background field */}
        <div className="pointer-events-none fixed inset-0 z-0 bg-grid opacity-60" />
        <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(61,240,228,0.08),transparent)]" />

        <Preloader />
        <CustomCursor />
        <ScrollProgress />

        <SmoothScrollProvider>
          <Navbar />
          <main className="relative z-10">{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
