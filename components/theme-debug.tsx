"use client"

import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

export function ThemeDebug() {
  const { theme, systemTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="fixed bottom-4 left-4 z-50 bg-card/90 backdrop-blur-sm border border-border rounded-lg p-3 text-xs opacity-50 hover:opacity-100 transition-opacity">
      <div>Theme: {theme}</div>
      <div>System: {systemTheme}</div>
      <div>Mounted: {mounted ? 'Yes' : 'No'}</div>
    </div>
  )
}
