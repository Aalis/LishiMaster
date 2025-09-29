import { type NextRequest, NextResponse } from "next/server"

interface JobMarker {
  id: string
  position: { lat: number; lng: number }
  title: string
  time: string
  address: string
  description?: string
}

let jobsData: JobMarker[] = [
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
  {
    id: "3",
    position: { lat: 46.4691, lng: 30.6886 },
    title: "Toyota Camry - Молдаванка",
    time: "18:20",
    address: "вул. Балківська, 42",
    description: "Виготовлення дублікату ключа",
  },
  {
    id: "4",
    position: { lat: 46.4775, lng: 30.7326 },
    title: "Audi A4 - Приморський район",
    time: "09:15",
    address: "вул. Преображенська, 28",
    description: "Заміна батарейки в ключі",
  },
  {
    id: "5",
    position: { lat: 46.4512, lng: 30.7058 },
    title: "Volkswagen Golf - Слободка",
    time: "11:40",
    address: "вул. Академіка Корольова, 67",
    description: "Відкриття замків після поломки ключа",
  },
  {
    id: "6",
    position: { lat: 46.4389, lng: 30.7512 },
    title: "Honda Civic - Котовського",
    time: "13:25",
    address: "вул. Маршала Малиновського, 101",
    description: "Програмування нового ключа",
  },
  {
    id: "7",
    position: { lat: 46.4623, lng: 30.7445 },
    title: "Ford Focus - Таїрова",
    time: "15:50",
    address: "вул. Академіка Вільямса, 45",
    description: "Ремонт центрального замка",
  },
  {
    id: "8",
    position: { lat: 46.4298, lng: 30.6789 },
    title: "Skoda Octavia - Суворовський район",
    time: "17:30",
    address: "вул. Чорноморського козацтва, 123",
    description: "Відкриття багажника після поломки замка",
  },
]

export async function GET() {
  try {
    return NextResponse.json(jobsData)
  } catch (error) {
    console.error("Error reading jobs:", error)
    return NextResponse.json({ error: "Failed to load jobs" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const jobs: JobMarker[] = await request.json()
    jobsData = jobs
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error saving jobs:", error)
    return NextResponse.json({ error: "Failed to save jobs" }, { status: 500 })
  }
}
