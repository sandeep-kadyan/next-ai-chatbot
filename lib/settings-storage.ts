const SETTINGS_KEY = "chatsonic-settings-v1"

export type AppSettings = {
  googleData: boolean
  memory: boolean
}

const DEFAULT: AppSettings = {
  googleData: true,
  memory: true,
}

export function loadSettings(): AppSettings {
  if (typeof window === "undefined") return DEFAULT
  try {
    const raw = localStorage.getItem(SETTINGS_KEY)
    if (!raw) return DEFAULT
    const p = JSON.parse(raw) as Partial<AppSettings>
    return {
      googleData:
        typeof p.googleData === "boolean" ? p.googleData : DEFAULT.googleData,
      memory: typeof p.memory === "boolean" ? p.memory : DEFAULT.memory,
    }
  } catch {
    return DEFAULT
  }
}

export function saveSettings(settings: AppSettings) {
  if (typeof window === "undefined") return
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
}
