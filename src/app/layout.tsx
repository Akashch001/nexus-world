import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Preloader } from "@/components/ui/Preloader";
import { TawkChat } from "@/components/ui/TawkChat";

// Configure fonts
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

export const metadata: Metadata = {
  title: "Nexus World — Digital Product Design & Development",
  description: "Nexus World designs and builds digital products across strategy, UI/UX, web, mobile, SaaS, branding and AI.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <Preloader />
        <SmoothScroll>{children}</SmoothScroll>
        <TawkChat />
      </body>
    </html>
  );
}
