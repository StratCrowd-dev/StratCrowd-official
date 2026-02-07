import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "StratCrowd - Digital Marketing Excellence",
  description: "StratCrowd is Pune's leading digital marketing agency. We specialize in performance marketing, social media, SEO, web development, and branding to grow your business exponentially.",
  keywords: ["digital marketing", "performance marketing", "SEO", "social media marketing", "Pune", "Maharashtra", "StratCrowd", "Facebook ads", "Google ads", "web development"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
