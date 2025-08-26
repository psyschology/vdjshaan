import type React from "react"
import type { Metadata } from "next"
import { Montserrat } from "next/font/google"
import { Open_Sans } from "next/font/google"
import "./globals.css"

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
  weight: ["400", "600", "700", "900"],
})

const openSans = Open_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-open-sans",
  weight: ["400", "500", "600"],
})

export const metadata: Metadata = {
  title: "VDJ Shaan - India's No 1 VDJ | Premium Music & Video Content",
  description:
    "VDJ Shaan India's Unrivaled VDJ Sensation. Purchase exclusive music mixes, video content, and premium DJ sets from India's premier VDJ.",
  generator: "v0.app",
  keywords: "VDJ Shaan, India VDJ, DJ music, video DJ, music purchase, exclusive mixes, Bollywood DJ",
  authors: [{ name: "VDJ Shaan" }],
  creator: "VDJ Shaan",
  publisher: "VDJ Shaan",
  openGraph: {
    title: "VDJ Shaan - India's No 1 VDJ",
    description: "Purchase exclusive music and video content from India's premier VDJ",
    url: "https://vdjshaan.com",
    siteName: "VDJ Shaan",
    images: [
      {
        url: "/images/vdj-shaan-award.png",
        width: 1200,
        height: 630,
        alt: "VDJ Shaan - India's No 1 VDJ",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VDJ Shaan - India's No 1 VDJ",
    description: "Purchase exclusive music and video content from India's premier VDJ",
    creator: "@vdjshaan",
    images: ["/images/vdj-shaan-award.png"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${montserrat.variable} ${openSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MusicGroup",
              name: "VDJ Shaan",
              alternateName: "India's No 1 VDJ",
              description:
                "VDJ Shaan India's Unrivaled VDJ Sensation, Premier VDJ DJ with Breathtaking Visuals and Electrifying Music Mixes",
              url: "https://vdjshaan.com",
              sameAs: [
                "https://www.facebook.com/vdjshaan.official",
                "https://www.instagram.com/vdjshaan",
                "https://twitter.com/vdjshaan",
                "https://youtube.com/@VDJShaan",
              ],
              genre: ["Electronic Dance Music", "Bollywood", "Remix"],
              image: "/images/vdj-shaan-award.png",
            }),
          }}
        />
        <style>{`
html {
  font-family: ${openSans.style.fontFamily};
  --font-sans: var(--font-open-sans);
  --font-serif: var(--font-montserrat);
}
        `}</style>
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
