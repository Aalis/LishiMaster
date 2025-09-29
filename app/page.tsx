import { Header } from "@/components/header"
import { BenefitsSection } from "@/components/benefits-section"
import { SpeedGuarantee } from "@/components/speed-guarantee"
import { LishiSimulator } from "@/components/lishi-simulator"
import { RescueMap } from "@/components/rescue-map"
import { MythsFacts } from "@/components/myths-facts"
import { Testimonials } from "@/components/testimonials"
import { ContactFooter } from "@/components/contact-footer"
import { translations } from "@/lib/translations"

export default function Home() {
  const t = translations.uk

  const locksmithLd = {
    "@context": "https://schema.org",
    "@type": "Locksmith",
    name: "LishiMaster",
    url: "https://example.com/",
    image: "https://example.com/hero.webp",
    telephone: t.phoneNumber,
    areaServed: [{ "@type": "City", name: "Ваше місто" }],
    openingHours: "Mo-Su 00:00-23:59",
    description:
      "Аварійне розкриття авто дверей Lishi — швидко і без пошкоджень. Приїзд 20–40 хв, розкриття 3–5 хв.",
    sameAs: ["https://t.me/+380661120441"],
  }

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: t.myth1,
        acceptedAnswer: { "@type": "Answer", text: t.myth1Answer },
      },
      {
        "@type": "Question",
        name: t.myth2,
        acceptedAnswer: { "@type": "Answer", text: t.myth2Answer },
      },
      {
        "@type": "Question",
        name: t.myth3,
        acceptedAnswer: { "@type": "Answer", text: t.myth3Answer },
      },
    ],
  }

  return (
    <main className="min-h-screen bg-background">
      {/* JSON-LD: Locksmith */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(locksmithLd) }}
      />
      {/* JSON-LD: FAQ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <Header />
      <BenefitsSection />
      <SpeedGuarantee />
      <LishiSimulator />
      <RescueMap />
      <MythsFacts />
      <Testimonials />
      <ContactFooter />
    </main>
  )
}
