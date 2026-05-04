import type { Metadata, Viewport } from "next";
import { Inter, DM_Serif_Display, Geist_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const editorial = DM_Serif_Display({
  variable: "--font-editorial",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Carve.ai · The High-Performance Studio",
  description:
    "A premium, private AI coaching workspace for BGB members. Sharpen your strategy with Stephen O'Sullivan.",
};

export const viewport: Viewport = {
  themeColor: "#f4f3ef",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${editorial.variable} ${geistMono.variable} h-full antialiased bg-background`}
    >
      <body className="min-h-full font-sans text-foreground">{children}</body>
    </html>
  );
}
