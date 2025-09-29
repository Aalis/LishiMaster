import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { LanguageProvider, ThemeProvider } from "@/lib/contexts"
import { Suspense } from "react"

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: "Аварійне розкриття авто дверей Lishi — 24/7 без пошкоджень",
    template: "%s | LishiMaster",
  },
  description:
    "Відкриємо авто за 3–5 хв. Приїзд 20–40 хв по місту. Lishi — без пошкоджень. Телефонуйте: +380661120441.",
  alternates: {
    canonical: "/",
    languages: {
      uk: "/",
      ru: "/?lang=ru",
    },
  },
  openGraph: {
    title: "Аварійне розкриття авто дверей Lishi — 24/7 без пошкоджень",
    description:
      "Відкриємо авто за 3–5 хв. Приїзд 20–40 хв по місту. Lishi — без пошкоджень.",
    url: "/",
    siteName: "LishiMaster",
    images: [{ url: "/hero.webp", width: 1200, height: 630, alt: "LishiMaster — аварійне розкриття авто" }],
    locale: "uk_UA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Аварійне розкриття авто дверей Lishi — 24/7 без пошкоджень",
    description:
      "Відкриємо авто за 3–5 хв. Приїзд 20–40 хв по місту. Lishi — без пошкоджень.",
    images: ["/hero.webp"],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="uk" className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}>
      <body>
        <Suspense fallback={<div>Loading...</div>}>
          <ThemeProvider>
            <LanguageProvider>{children}</LanguageProvider>
          </ThemeProvider>
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
