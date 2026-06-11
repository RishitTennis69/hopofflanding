import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "HopOff — Stop Scrolling. Start Living.",
  description:
    "HopOff fights your doomscrolling habits with personalized motivational interventions, a custom video library, and goal integration. Start your 7-day free trial.",
  openGraph: {
    title: "HopOff — Stop Scrolling. Start Living.",
    description:
      "Break the doomscroll loop with personalized interventions that actually stick.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full scroll-smooth`}>
      <body className="min-h-full bg-black font-sans antialiased">{children}</body>
    </html>
  );
}
