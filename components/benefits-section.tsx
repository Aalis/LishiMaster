"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Shield, Wrench, Clock } from "lucide-react"
import { useLanguage } from "@/lib/contexts"

export function BenefitsSection() {
  const { t } = useLanguage()

  const benefits = [
    {
      icon: Wrench,
      title: t("benefit1Title"),
      description: t("benefit1Text"),
    },
    {
      icon: Shield,
      title: t("benefit2Title"),
      description: t("benefit2Text"),
    },
    {
      icon: Clock,
      title: t("benefit3Title"),
      description: t("benefit3Text"),
    },
  ]

  return (
    <section className="py-16 lg:py-24 bg-card">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl lg:text-4xl font-bold text-center text-card-foreground mb-12">{t("benefitsTitle")}</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <Card key={index} className="bg-background border-border hover:border-primary/50 transition-colors">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center">
                  <benefit.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4 text-balance">{benefit.title}</h3>
                <p className="text-muted-foreground text-pretty">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
