import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import dynamic from "next/dynamic"

const inter = Inter({ subsets: ["latin", "cyrillic"] })
const FoxGuide = dynamic(() => import("@/components/FoxGuide"), { ssr: false })

export const metadata: Metadata = {
  title: "Smart.on — ремонт телефонів, ноутбуків, планшетів",
  description:
    "Smart.on — сервісний центр: ремонт телефонів, ноутбуків, планшетів, прошивка, скидання паролів. Швидко, якісно, з гарантією.",
  keywords:
    "ремонт телефонів, ремонт ноутбуків, ремонт планшетів, прошивка, скидання паролів, сервісний центр, Smart.on",
  authors: [{ name: "Smart.on" }],
  openGraph: {
    title: "Smart.on — ремонт телефонів, ноутбуків, планшетів",
    description:
      "Smart.on — сервісний центр: ремонт телефонів, ноутбуків, планшетів, прошивка, скидання паролів. Швидко, якісно, з гарантією.",
    type: "website",
    locale: "uk_UA",
    siteName: "Smart.on",
  },
  twitter: {
    card: "summary_large_image",
    title: "Smart.on — ремонт телефонів, ноутбуків, планшетів",
    description:
      "Smart.on — сервісний центр: ремонт телефонів, ноутбуків, планшетів, прошивка, скидання паролів. Швидко, якісно, з гарантією.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
}

const businessInfo = {
  name: "Smart.on",
  phone: "+380000000000",
  address: "вул. Прикладова, 1, м. Івано-Франківськ",
  geo: {
    latitude: 48.9226,
    longitude: 24.7111,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: businessInfo.name,
    telephone: businessInfo.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: businessInfo.address,
      addressLocality: "Івано-Франківськ",
      addressCountry: "UA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: businessInfo.geo.latitude,
      longitude: businessInfo.geo.longitude,
    },
    url: "https://smart.on",
    priceRange: "$$",
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "18:00",
    },
  }

  return (
    <html lang="uk">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={inter.className}>
        {children}
        <FoxGuide />
      </body>
    </html>
  )
}

