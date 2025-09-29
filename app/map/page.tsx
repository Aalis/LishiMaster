import { GoogleMap } from "@/components/google-map"
import { LanguageThemeSwitcher } from "@/components/language-theme-switcher"

export default function MapPage() {
  const mapCenter = { lat: 46.4825, lng: 30.7233 } // Odessa coordinates
  const mapMarkers: Array<{
    position: { lat: number; lng: number }
    title: string
    time: string
  }> = []

  return (
    <main className="min-h-screen bg-background">
      <LanguageThemeSwitcher />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Карта виконаних робіт</h1>
            <p className="text-xl text-muted-foreground mb-6">
              Інтерактивна карта з відміченими місцями виконаних робіт по відкриттю автомобілів в Одесі
            </p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-6">
            <GoogleMap center={mapCenter} zoom={13} markers={mapMarkers} showLogin={true} />
          </div>

          <div className="mt-6 text-center text-sm text-muted-foreground">
            <p>Для власників: введіть пароль щоб додавати нові точки виконаних робіт на карту</p>
          </div>
        </div>
      </div>
    </main>
  )
}
