import type { Metadata } from "next";
import { Anton, Caveat, Geist, Space_Mono } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  variable: "--font-anton",
  subsets: ["latin"],
});

const caveat = Caveat({
  weight: ["600", "700"],
  variable: "--font-caveat",
  subsets: ["latin"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  variable: "--font-space-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "meet Sachin. | creator, speaker & storyteller with chutzpah.",
  description:
    "I turn ideas into stories that people actually feel. Public speaker, content creator, and on-camera personality helping brands connect through powerful storytelling.",
  keywords: [
    "Sachin Pradhan",
    "public speaker",
    "content creator",
    "storyteller",
    "brand communication",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${caveat.variable} ${geistSans.variable} ${spaceMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#f3f3e9] text-[#181818] selection:bg-[#d91c1c] selection:text-[#f3f3e9]">
        {children}
      </body>
    </html>
  );
}
