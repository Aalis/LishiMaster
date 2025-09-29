"use client"

import { useLanguage } from "@/lib/contexts"

export function LishiSimulator() {
  const { t } = useLanguage()

  return (
    <section className="py-16 lg:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-card-foreground mb-6">{t("simulatorTitle")}</h2>

          

          <div className="bg-background border border-border rounded-2xl p-4 md:p-12 mb-8">
            <div className="relative">
              <video
                src="/Lishi.webm"
                className="w-full rounded-xl border border-border"
                autoPlay
                muted
                playsInline
                loop
              />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 text-sm">
            <div className="bg-background border border-border rounded-lg p-4">
              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold mb-2">
                1
              </div>
              <p className="text-muted-foreground">{t("simulatorStep1")}</p>
            </div>
            <div className="bg-background border border-border rounded-lg p-4">
              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold mb-2">
                2
              </div>
              <p className="text-muted-foreground">{t("simulatorStep2")}</p>
            </div>
            <div className="bg-background border border-border rounded-lg p-4">
              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold mb-2">
                3
              </div>
              <p className="text-muted-foreground">{t("simulatorStep3")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
