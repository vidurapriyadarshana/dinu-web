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
  title: "Dinu Pantry & Furniture | Custom Handcrafted Furniture",
  description:
    "Premium custom furniture, pantry cupboards, home decorations & crafts. Handcrafted with passion by Dinu Pantry & Furniture.",
  keywords: [
    "custom furniture",
    "pantry cupboards",
    "wooden furniture",
    "home decor",
    "crafts",
    "Sri Lanka furniture",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
