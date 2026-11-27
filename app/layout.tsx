import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";

const nunito = localFont({ src: "./fonts/nunito-latin.woff2", weight: "400 800", variable: "--font-nunito", display: "swap" });

const description = "A free guide to the teachings of Vallalar (Ramalinga Adigal), answering from our translations of his writings. Offered by Sanmarkkam Life.";

export const metadata: Metadata = {
  title: "KarunAI · a guide to Vallalar's teachings",
  description,
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, statusBarStyle: "default", title: "KarunAI" },
  icons: { icon: "/icons/karunai-app-icon-192.png", apple: "/icons/karunai-apple-touch-icon.png" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={nunito.variable}>
      <body>
        {children}
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
