"use client"

import { Button } from "@/components/ui/button"
import { Phone, Clock, Shield } from "lucide-react"
import { useLanguage } from "@/lib/contexts"

export function ContactFooter() {
  const { t } = useLanguage()

  return (
    <footer className="py-16 lg:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-8">{t("contactTitle")}</h2>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              size="lg"
              className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground"
              asChild
            >
              <a href="tel:+380661120441" className="flex items-center gap-2">
                <Phone className="w-5 h-5" />
                {t("phoneNumber")}
              </a>
            </Button>

            <Button
              size="lg"
              className="text-lg px-8 py-6 bg-[#229ED9] hover:bg-[#229ED9]/90 text-white"
              asChild
            >
              <a href="https://t.me/+380661120441" className="flex items-center gap-2">
                <TelegramIcon className="w-5 h-5" />
                {t("whatsappText")}
              </a>
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-background border border-border rounded-lg p-6">
              <Clock className="w-8 h-8 text-primary mx-auto mb-4" />
              <h3 className="font-semibold text-foreground mb-2">{t("workingHours")}</h3>
              <p className="text-muted-foreground text-sm">{t("workingHoursDesc")}</p>
            </div>

            <div className="bg-background border border-border rounded-lg p-6">
              <Shield className="w-8 h-8 text-primary mx-auto mb-4" />
              <h3 className="font-semibold text-foreground mb-2">{t("qualityGuarantee")}</h3>
              <p className="text-muted-foreground text-sm">{t("qualityGuaranteeDesc")}</p>
            </div>
          </div>

          <div className="border-t border-border pt-8">
            <p className="text-sm text-muted-foreground mb-4">{t("ownershipNote")}</p>

            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <Shield className="w-4 h-4" />
              <span>{t("footerText")}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

function TelegramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 240 240"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      fill="currentColor"
    >
      <path d="M120 0c66.274 0 120 53.726 120 120s-53.726 120-120 120S0 186.274 0 120 53.726 0 120 0z" fill="currentColor" opacity="0"/>
      <path d="M178.5 70.2c2.1-0.8 4.3 0.9 3.7 3.2l-22.6 95.4c-0.6 2.6-3.3 3.9-5.6 2.6l-31.1-18.2-16.5 16.1c-1.1 1.1-2.9 0.7-3.5-0.7l-9.6-31.5-26.9-10.5c-2.3-0.9-2.4-4.1-0.1-5.1l112.2-51.3zM96.6 126.1l6.3 20.6 10.2-9.9 41.4-39.8c1.2-1.2-0.2-3.1-1.7-2.3l-56.2 31.4z"/>
    </svg>
  )
}
