"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Check } from "lucide-react"
import { useLanguage } from "@/lib/contexts"

export function MythsFacts() {
  const { t } = useLanguage()

  const mythsFacts = [
    {
      myth: t("myth1"),
      fact: t("myth1Answer"),
    },
    {
      myth: t("myth2"),
      fact: t("myth2Answer"),
    },
    {
      myth: t("myth3"),
      fact: t("myth3Answer"),
    },
  ]

  return (
    <section className="py-16 lg:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-12 text-center">{t("mythsTitle")}</h2>

          <Accordion type="single" collapsible className="space-y-4">
            {mythsFacts.map((item, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-background border border-border rounded-lg px-6"
              >
                <AccordionTrigger className="text-left hover:no-underline py-6">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-primary" />
                    </div>
                    <span className="font-semibold text-foreground">{item.myth}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-6 pl-11">
                  <p className="text-muted-foreground text-pretty">{item.fact}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
