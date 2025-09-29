"use client"
import { useRef, useState, useEffect } from "react"
import { useLanguage } from "@/lib/contexts"
import { Plus, Clock, Lock } from "lucide-react"

interface GoogleMapProps {
  center: { lat: number; lng: number }
  zoom: number
  markers: Array<{
    position: { lat: number; lng: number }
    title: string
    time: string
  }>
  showLogin?: boolean
}

interface JobMarker {
  id: string
  position: { lat: number; lng: number }
  title: string
  time: string
  address: string
  description?: string
}

declare global {
  interface Window {
    L: any
  }
}

export function GoogleMap({ center, zoom, markers, showLogin = false }: GoogleMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const leafletMapRef = useRef<any>(null)
  const [isMapLoaded, setIsMapLoaded] = useState(false)
  const [jobMarkers, setJobMarkers] = useState<JobMarker[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedMarker, setSelectedMarker] = useState<JobMarker | null>(null)
  const [isAddingJob, setIsAddingJob] = useState(false)
  const [isOwnerMode, setIsOwnerMode] = useState(false)
  const [ownerPassword, setOwnerPassword] = useState("")
  const [showJobModal, setShowJobModal] = useState(false)
  const [newJobPosition, setNewJobPosition] = useState<{ lat: number; lng: number } | null>(null)
  const [jobTitle, setJobTitle] = useState("")
  const [jobDescription, setJobDescription] = useState("")
  const { t } = useLanguage()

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
        console.log("[v0] Jobs loaded from server:", jobs.length)
      } catch (error) {
        console.error("[v0] Error loading jobs:", error)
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

  const saveJobsToServer = async (jobs: JobMarker[]) => {
    try {
      const response = await fetch("/api/jobs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(jobs),
      })
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      console.log("[v0] Jobs saved to server:", jobs.length)
    } catch (error) {
      console.error("[v0] Error saving jobs:", error)
    }
  }

  useEffect(() => {
    const loadLeaflet = async () => {
      if (typeof window !== "undefined" && !window.L) {
        // Load Leaflet CSS
        const link = document.createElement("link")
        link.rel = "stylesheet"
        link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
        document.head.appendChild(link)

        // Load Leaflet JS
        const script = document.createElement("script")
        script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
        script.onload = () => {
          initializeMap()
        }
        document.head.appendChild(script)
      } else if (window.L) {
        initializeMap()
      }
    }

    const initializeMap = () => {
      if (!mapRef.current || leafletMapRef.current || isLoading) return

      console.log("[v0] Initializing map...")

      // Initialize map centered on Odessa, Ukraine
      const map = window.L.map(mapRef.current).setView([46.4825, 30.7233], 13)

      // Add OpenStreetMap tiles
      window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
      }).addTo(map)

      // Add job markers
      jobMarkers.forEach((marker) => {
        const leafletMarker = window.L.marker([marker.position.lat, marker.position.lng])
          .addTo(map)
          .bindPopup(`
            <div class="text-sm">
              <div class="font-semibold text-green-600">${marker.title}</div>
              <div class="text-gray-600">${marker.time}</div>
              <div class="text-gray-500 text-xs">${marker.address}</div>
              ${marker.description ? `<div class="text-gray-400 text-xs mt-1">${marker.description}</div>` : ""}
            </div>
          `)
      })

      leafletMapRef.current = map
      setIsMapLoaded(true)
      console.log("[v0] Map loaded successfully")
    }

    if (!isLoading) {
      loadLeaflet()
    }

    return () => {
      if (leafletMapRef.current) {
        leafletMapRef.current.remove()
        leafletMapRef.current = null
      }
    }
  }, [jobMarkers, isLoading])

  useEffect(() => {
    if (leafletMapRef.current && isMapLoaded) {
      // Clear existing markers and re-add all
      leafletMapRef.current.eachLayer((layer: any) => {
        if (layer instanceof window.L.Marker) {
          leafletMapRef.current.removeLayer(layer)
        }
      })

      // Add all job markers
      jobMarkers.forEach((marker) => {
        window.L.marker([marker.position.lat, marker.position.lng])
          .addTo(leafletMapRef.current)
          .bindPopup(`
            <div class="text-sm">
              <div class="font-semibold text-green-600">${marker.title}</div>
              <div class="text-gray-600">${marker.time}</div>
              <div class="text-gray-500 text-xs">${marker.address}</div>
              ${marker.description ? `<div class="text-gray-400 text-xs mt-1">${marker.description}</div>` : ""}
            </div>
          `)
      })
    }
  }, [jobMarkers, isMapLoaded])

  useEffect(() => {
    if (!isLoading) {
      saveJobsToServer(jobMarkers)
    }
  }, [jobMarkers, isLoading])

  useEffect(() => {
    if (leafletMapRef.current && isMapLoaded) {
      const handleMapClick = (e: any) => {
        console.log("[v0] Map clicked, isAddingJob:", isAddingJob, "isOwnerMode:", isOwnerMode)

        if (isAddingJob && isOwnerMode) {
          const { lat, lng } = e.latlng
          console.log("[v0] Setting new job position:", { lat, lng })
          setNewJobPosition({ lat, lng })
          setShowJobModal(true)
          setIsAddingJob(false)
        }
      }

      leafletMapRef.current.on("click", handleMapClick)

      return () => {
        if (leafletMapRef.current) {
          leafletMapRef.current.off("click", handleMapClick)
        }
      }
    }
  }, [isAddingJob, isOwnerMode, isMapLoaded])

  const handleOwnerLogin = () => {
    if (ownerPassword === "locksmith2024") {
      setIsOwnerMode(true)
      setOwnerPassword("")
    } else {
      alert("Неправильний пароль")
    }
  }

  const handleCreateJob = async () => {
    if (!newJobPosition || !jobTitle.trim()) return

    const newJob: JobMarker = {
      id: Date.now().toString(),
      position: newJobPosition,
      title: jobTitle.trim(),
      time: new Date().toLocaleTimeString("uk-UA", { hour: "2-digit", minute: "2-digit" }),
      address: "Одеса, Україна",
      description: jobDescription.trim() || undefined,
    }

    console.log("[v0] New job created:", newJob)
    const updatedJobs = [...jobMarkers, newJob]
    setJobMarkers(updatedJobs)

    await saveJobsToServer(updatedJobs)

    // Add marker to map immediately
    if (leafletMapRef.current) {
      window.L.marker([newJob.position.lat, newJob.position.lng])
        .addTo(leafletMapRef.current)
        .bindPopup(`
          <div class="text-sm">
            <div class="font-semibold text-green-600">${newJob.title}</div>
            <div class="text-gray-600">${newJob.time}</div>
            <div class="text-gray-500 text-xs">${newJob.address}</div>
            ${newJob.description ? `<div class="text-gray-400 text-xs mt-1">${newJob.description}</div>` : ""}
          </div>
        `)
        .openPopup()
    }

    // Reset modal state
    setShowJobModal(false)
    setNewJobPosition(null)
    setJobTitle("")
    setJobDescription("")
  }

  return (
    <div className="relative">
      <div
        ref={mapRef}
        className="h-80 w-full rounded-lg border border-slate-700 relative overflow-hidden"
        style={{ cursor: isAddingJob && isOwnerMode ? "crosshair" : "default" }}
      >
        {(!isMapLoaded || isLoading) && (
          <div className="absolute inset-0 bg-slate-900 flex items-center justify-center">
            <div className="text-white text-center">
              <div className="animate-spin w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full mx-auto mb-2"></div>
              <div>{isLoading ? "Завантаження даних..." : "Завантаження карти..."}</div>
            </div>
          </div>
        )}
        {isMapLoaded && !isLoading && (
          <div className="absolute inset-0 bg-black/35 pointer-events-none" />
        )}
      </div>

      {/* Add job mode indicator */}
      {isAddingJob && isOwnerMode && (
        <div className="absolute top-3 left-1/2 transform -translate-x-1/2 bg-orange-600 bg-opacity-95 text-white text-sm px-4 py-2 rounded-lg animate-pulse shadow-lg z-[1000]">
          Клікніть на карту щоб додати роботу
        </div>
      )}

      {/* Controls */}
      <div className="flex justify-between items-center mt-4">
        {showLogin && (
          <>
            {!isOwnerMode ? (
              <div className="flex items-center gap-3">
                <input
                  type="password"
                  placeholder="Пароль власника"
                  value={ownerPassword}
                  onChange={(e) => setOwnerPassword(e.target.value)}
                  className="px-3 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white text-sm"
                  onKeyPress={(e) => e.key === "Enter" && handleOwnerLogin()}
                />
                <button
                  onClick={handleOwnerLogin}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
                >
                  <Lock className="w-4 h-4" />
                  Увійти
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsAddingJob(!isAddingJob)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isAddingJob ? "bg-orange-600 text-white" : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                  }`}
                >
                  <Plus className="w-4 h-4" />
                  {isAddingJob ? "Скасувати" : "Додати роботу"}
                </button>
                <button
                  onClick={() => setIsOwnerMode(false)}
                  className="px-3 py-2 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-lg text-sm transition-colors"
                >
                  Вийти
                </button>
              </div>
            )}
          </>
        )}

        {!showLogin && <div></div>}

        <div className="flex items-center gap-2 text-sm text-slate-400">
          <Clock className="w-4 h-4" />
          <span>Сьогодні: {jobMarkers.length} робіт</span>
        </div>
      </div>

      {/* Selected job details */}
      {selectedMarker && (
        <div className="mt-3 p-4 bg-slate-800 rounded-lg border border-slate-700">
          <div className="flex justify-between items-start">
            <div>
              <h4 className="font-semibold text-white">{selectedMarker.title}</h4>
              <p className="text-slate-400 text-sm">{selectedMarker.address}</p>
              <p className="text-slate-500 text-xs mt-1">Завершено о {selectedMarker.time}</p>
              {selectedMarker.description && (
                <p className="text-slate-300 text-sm mt-2 bg-slate-700 p-2 rounded">{selectedMarker.description}</p>
              )}
            </div>
            <button onClick={() => setSelectedMarker(null)} className="text-slate-500 hover:text-slate-300">
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Job creation modal */}
      {showJobModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[2000]">
          <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 w-96 max-w-[90vw]">
            <h3 className="text-lg font-semibold text-white mb-4">Додати нову роботу</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Назва роботи</label>
                <input
                  type="text"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white text-sm"
                  placeholder="Наприклад: BMW X5 - Центр"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Опис роботи</label>
                <textarea
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white text-sm h-20 resize-none"
                  placeholder="Опишіть виконану роботу..."
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={handleCreateJob}
                disabled={!jobTitle.trim()}
                className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white rounded-lg text-sm font-medium transition-colors"
              >
                Додати роботу
              </button>
              <button
                onClick={() => {
                  setShowJobModal(false)
                  setNewJobPosition(null)
                  setJobTitle("")
                  setJobDescription("")
                }}
                className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-lg text-sm transition-colors"
              >
                Скасувати
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
