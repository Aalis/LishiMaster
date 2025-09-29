"use client"

import { Timer } from "lucide-react"
import { useLanguage } from "@/lib/contexts"

export function SpeedGuarantee() {
  const { t } = useLanguage()

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-24 h-24 mx-auto mb-8 bg-primary/10 rounded-full flex items-center justify-center">
            <Timer className="w-12 h-12 text-primary" />
          </div>

          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">{t("speedTitle")}</h2>

          <div className="text-6xl lg:text-8xl font-bold text-primary mb-4">3-5</div>

          <p className="text-xl text-muted-foreground mb-8">
            {t("speedMinutes")} — {t("speedText")}
          </p>

          <div className="bg-card border border-border rounded-lg p-6">
            <p className="text-card-foreground font-medium">{t("speedDescription")}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
