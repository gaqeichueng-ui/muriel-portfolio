import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Muriel Bing | AIGC Creator",
  description: "AIGC 创作者作品集 - 探索 AI 与艺术的边界",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={`${geistSans.variable}`}>
      <body className="h-full">{children}</body>
    </html>
  );
}