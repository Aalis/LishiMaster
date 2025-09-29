const GOOGLE_MAPS_API_KEY = "AIzaSyAYTt34x-hjsly5CPj5V9BLXIZ1x1xFLl0"

declare global {
  interface Window {
    google: any
    initMap: () => void
  }
}

let isLoading = false
let isLoaded = false
const callbacks: (() => void)[] = []

export const loadGoogleMaps = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    console.log("[v0] Loading Google Maps API...")

    if (window.google && window.google.maps) {
      console.log("[v0] Google Maps already loaded")
      resolve()
      return
    }

    callbacks.push(resolve)

    if (isLoading) {
      console.log("[v0] Google Maps already loading, waiting...")
      return
    }

    isLoading = true

    const existingScript = document.querySelector(`script[src*="maps.googleapis.com"]`)
    if (existingScript) {
      console.log("[v0] Found existing Google Maps script")
      // Check if it's already loaded
      if (window.google && window.google.maps) {
        isLoaded = true
        callbacks.forEach((callback) => callback())
        callbacks.length = 0
        return
      }

      // Wait for existing script to load
      existingScript.addEventListener("load", () => {
        console.log("[v0] Existing Google Maps script loaded")
        isLoaded = true
        callbacks.forEach((callback) => callback())
        callbacks.length = 0
      })

      existingScript.addEventListener("error", () => {
        console.error("[v0] Existing Google Maps script failed to load")
        isLoading = false
        callbacks.forEach((callback) => reject(new Error("Failed to load Google Maps")))
        callbacks.length = 0
      })
      return
    }

    console.log("[v0] Creating new Google Maps script")
    const script = document.createElement("script")
    script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&libraries=geometry`
    script.async = true
    script.defer = true

    script.onload = () => {
      console.log("[v0] Google Maps script loaded successfully")
      isLoaded = true
      isLoading = false
      callbacks.forEach((callback) => callback())
      callbacks.length = 0
    }

    script.onerror = (error) => {
      console.error("[v0] Failed to load Google Maps API:", error)
      isLoading = false
      callbacks.forEach((callback) => reject(new Error("Failed to load Google Maps API")))
      callbacks.length = 0
    }

    document.head.appendChild(script)
  })
}
