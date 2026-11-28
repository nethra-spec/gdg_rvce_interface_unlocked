import { KineticMotionAndAudio } from "@/components/KineticMotionAndAudio";
import { ScrollParallaxBg } from "@/components/ScrollParallaxBg";
import { RetroBootSplash } from "@/components/RetroBootSplash";
import type { Metadata, Viewport } from "next";
import Header from "@/components/header";
import "./globals.css";
import "./interactions.css";
import "./lab.css";

export const metadata: Metadata = {
  title: {
    default: "GDG on Campus RVCE",
    template: "%s | GDG on Campus RVCE",
  },
  description:
    "A student-led developer community at RV College of Engineering, Bengaluru.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <RetroBootSplash />
        <ScrollParallaxBg />
        <div style={{ position: "relative", zIndex: 1 }}>
          <a href="#main" className="skip">
            Skip to content
          </a>
          <Header />
          <KineticMotionAndAudio/>
          {children}
        </div>
      </body>
    </html>
  );
}
