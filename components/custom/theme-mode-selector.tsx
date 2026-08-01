"use client"

import * as React from "react"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useThemeMode } from "@/components/theme/theme-provider"

export function ThemeModeSelector() {
  const { theme, setTheme } = useThemeMode()

  return (
    <Select
      value={theme}
      onValueChange={(v) => setTheme(v === "zinc" ? "zinc" : "natural")}
    >
      <SelectTrigger className="h-10 w-[180px] rounded-xl border-zinc-200 bg-white">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="natural">Natural</SelectItem>
        <SelectItem value="zinc">Zinc</SelectItem>
      </SelectContent>
    </Select>
  )
}

