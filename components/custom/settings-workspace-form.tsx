"use client"

import * as React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { loadSettings, saveSettings } from "@/lib/settings-storage"

export function SettingsWorkspaceForm() {
  const [googleData, setGoogleData] = React.useState(true)
  const [memory, setMemory] = React.useState(true)
  const [ready, setReady] = React.useState(false)

  React.useEffect(() => {
    const s = loadSettings()
    setGoogleData(s.googleData)
    setMemory(s.memory)
    setReady(true)
  }, [])

  React.useEffect(() => {
    if (!ready) return
    saveSettings({ googleData, memory })
  }, [googleData, memory, ready])

  return (
    <Card className="rounded-2xl border-zinc-200/90 shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg">Workspace</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <Label className="text-sm font-medium text-zinc-900">
              Include latest Google data
            </Label>
            <p className="text-xs text-zinc-500">Default for new chats</p>
          </div>
          <Switch
            checked={googleData}
            onCheckedChange={setGoogleData}
            className="data-checked:bg-violet-600"
          />
        </div>
        <Separator />
        <div className="flex items-center justify-between gap-4">
          <div>
            <Label className="text-sm font-medium text-zinc-900">
              Enable Memory
            </Label>
            <p className="text-xs text-zinc-500">
              Remember context across sessions
            </p>
          </div>
          <Switch
            checked={memory}
            onCheckedChange={setMemory}
            className="data-checked:bg-violet-600"
          />
        </div>
      </CardContent>
    </Card>
  )
}
