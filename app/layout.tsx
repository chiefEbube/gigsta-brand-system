import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  title: "Gigsta - Trusted Home Services in Uyo",
  description:
    "Connect with vetted cleaning and cooking professionals in Uyo, Nigeria. Trust-first, dignity-focused service marketplace.",
  keywords: ["home services", "cleaning", "cooking", "Uyo", "Nigeria", "trusted professionals"],
  openGraph: {
    title: "Gigsta - Trusted Home Services in Uyo",
    description: "Connect with vetted cleaning and cooking professionals. Trust-first service marketplace.",
    type: "website",
  },
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: "#0D5C63",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
