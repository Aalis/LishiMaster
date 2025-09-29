"use client"

import { Button } from "@/components/ui/button"
import { Phone, Shield, Clock } from "lucide-react"
import { useLanguage } from "@/lib/contexts"

export function Header() {
  const { t } = useLanguage()

  return (
    <header className="relative overflow-hidden bg-background">
      {/* Grid pattern background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:24px_24px] dark:bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] light:bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)]" />

      <div className="relative container mx-auto px-4 py-16 lg:py-24">
        <div className="max-w-4xl mx-auto text-center">
          {/* Logo */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="relative">
              <Shield className="w-12 h-12 text-primary" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-6 h-6 border-2 border-primary rounded-full" />
              </div>
            </div>
            <span className="text-2xl font-bold text-foreground">{t("logoText")}</span>
          </div>

          {/* Main heading */}
          <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
            {t("mainHeading").split("Lishi")[0]}
            <span className="text-primary">Lishi</span>
            {t("mainHeading").split("Lishi")[1].split("—")[0]} — <span className="text-primary">{t("speedWord")}</span>
            {t("mainHeading").split(t("speedWord"))[1]}
          </h1>

          {/* Subtitle */}
          <p className="text-xl lg:text-2xl text-muted-foreground mb-8 text-pretty">{t("subtitle")}</p>

          {/* CTA Button */}
          <Button
            size="lg"
            className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground"
            asChild
          >
            <a href="tel:+380661120441" className="flex items-center gap-2">
              <Phone className="w-5 h-5" />
              {t("callButton")}
            </a>
          </Button>

          {/* Quick stats */}
          <div className="flex flex-wrap justify-center gap-8 mt-12 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              <span>{t("arrivalTime")}</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-primary" />
              <span>{t("noDamage")}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-primary" />
              <span>{t("available247")}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
