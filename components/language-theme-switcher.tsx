"use client"

import { useLanguage } from "@/lib/contexts"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function LanguageThemeSwitcher({ className }: { className?: string }) {
  const { language, setLanguage } = useLanguage()

  return (
    <div className={className}>
      <Select value={language} onValueChange={(v) => setLanguage(v as any)}>
        <SelectTrigger size="sm" className="min-w-24">
          <SelectValue placeholder="Language" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem value="uk">ukr</SelectItem>
            <SelectItem value="ru">ru</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  )
}
