"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"
import { useLanguage } from "@/lib/contexts"

export function Testimonials() {
  const { t } = useLanguage()
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = [
    {
      name: t("testimonial1Name"),
      text: t("testimonial1Text"),
      rating: 5,
      location: t("testimonial1Location"),
    },
    {
      name: t("testimonial2Name"),
      text: t("testimonial2Text"),
      rating: 5,
      location: t("testimonial2Location"),
    },
    {
      name: t("testimonial3Name"),
      text: t("testimonial3Text"),
      rating: 5,
      location: t("testimonial3Location"),
    },
  ]

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-12">{t("testimonialsTitle")}</h2>

          <div className="relative">
            <Card className="bg-card border-border">
              <CardContent className="p-8">
                <div className="flex justify-center mb-4">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                  ))}
                </div>

                <blockquote className="text-lg text-foreground mb-6 text-pretty">
                  "{testimonials[currentIndex].text}"
                </blockquote>

                <div className="text-muted-foreground">
                  <p className="font-medium">{testimonials[currentIndex].name}</p>
                  <p className="text-sm">{testimonials[currentIndex].location}</p>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-center gap-4 mt-8">
              <Button
                variant="outline"
                size="icon"
                onClick={prevTestimonial}
                className="border-border hover:bg-muted bg-transparent"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>

              <div className="flex items-center gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === currentIndex ? "bg-primary" : "bg-muted"
                    }`}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={nextTestimonial}
                className="border-border hover:bg-muted bg-transparent"
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
