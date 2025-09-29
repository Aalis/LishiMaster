"use client"

import { Car } from "lucide-react"
import { useLanguage } from "@/lib/contexts"
import { GoogleMap } from "./google-map"
import { useState, useEffect } from "react"

interface JobMarker {
  id: string
  position: { lat: number; lng: number }
  title: string
  time: string
  address: string
  description?: string
}

export function RescueMap() {
  const { t } = useLanguage()
  const [jobMarkers, setJobMarkers] = useState<JobMarker[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadJobs = async () => {
      try {
        const response = await fetch("/api/jobs")
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        const jobs = await response.json()
        if (jobs.error) {
          throw new Error(jobs.error)
        }
        setJobMarkers(jobs)
      } catch (error) {
        console.error("Error loading jobs:", error)
        setJobMarkers([
          {
            id: "1",
            position: { lat: 46.4825, lng: 30.7233 },
            title: "BMW X5 - Центр",
            time: "14:30",
            address: "вул. Дерибасівська, 15",
            description: "Відкриття замків після втрати ключів",
          },
          {
            id: "2",
            position: { lat: 46.4108, lng: 30.7394 },
            title: "Mercedes E-Class - Аркадія",
            time: "16:45",
            address: "Французький бульвар, 85",
            description: "Ремонт замка водійських дверей",
          },
        ])
      } finally {
        setIsLoading(false)
      }
    }

    loadJobs()
  }, [])

  const mapCenter = { lat: 46.4825, lng: 30.7233 } // Odessa coordinates
  const mapMarkers = jobMarkers.map((job) => ({
    position: job.position,
    title: job.title,
    time: job.time,
  }))

  const recentCalls = jobMarkers.slice(0, 4).map((job) => ({
    area: job.title,
    time: job.time,
    status: "completed",
    position: job.position,
  }))

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">{t("mapTitle")}</h2>

          <p className="text-xl text-muted-foreground mb-12 text-pretty">{t("mapText")}</p>

          <div className="bg-card border border-border rounded-2xl p-8 mb-8">
            {isLoading ? (
              <div className="h-80 flex items-center justify-center">
                <div className="text-center">
                  <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-2"></div>
                  <div className="text-muted-foreground">Завантаження карти...</div>
                </div>
              </div>
            ) : (
              <GoogleMap center={mapCenter} zoom={12} markers={mapMarkers} showLogin={false} />
            )}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {recentCalls.map((call, index) => (
              <div key={index} className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Car className="w-4 h-4 text-primary" />
                  <span className="font-medium text-card-foreground">{call.area}</span>
                </div>
                <p className="text-sm text-muted-foreground">{call.time}</p>
                <div className="mt-2">
                  <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-2" />
                  <span className="text-xs text-green-500">{t("statusCompleted")}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
