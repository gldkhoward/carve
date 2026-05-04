import type { Metadata, Viewport } from "next"
import { Geist, Instrument_Serif } from "next/font/google"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
})

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "Carve.ai — The private AI workspace for building great businesses",
    template: "%s · Carve.ai",
  },
  description:
    "Carve.ai is a premium, private AI workspace built for founders and operators. Curate context, capture decisions, and execute with Stephen — your in-house operating mind.",
  applicationName: "Carve.ai",
  keywords: ["Carve.ai", "BGB", "AI workspace", "business operating system", "Stephen"],
  authors: [{ name: "Carve.ai" }],
  openGraph: {
    title: "Carve.ai — The private AI workspace for building great businesses",
    description:
      "A premium, private AI workspace built for founders and operators.",
    siteName: "Carve.ai",
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${instrumentSerif.variable} h-full antialiased bg-background`}
      suppressHydrationWarning
    >
      <body className="min-h-full font-sans text-foreground">{children}</body>
    </html>
  )
}
