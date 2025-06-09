"use client"

import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

export function ThemeDebug() {
  const { theme, systemTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="fixed bottom-4 left-4 z-50 bg-card/90 backdrop-blur-sm border border-border rounded-lg p-3 text-xs opacity-50 hover:opacity-100 transition-opacity">
      <div>Theme: <span className="font-mono">{theme}</span></div>
      <div>System: <span className="font-mono">{systemTheme}</span></div>
      <div>Resolved: <span className="font-mono">{theme === 'system' ? systemTheme : theme}</span></div>
      <div>Mounted: {mounted ? 'Yes' : 'No'}</div>
      <div className="flex gap-1 mt-2">
        <button 
          onClick={() => setTheme('system')} 
          className="px-2 py-1 text-xs bg-accent/20 hover:bg-accent/40 rounded border"
          title="Reset to system preference"
        >
          System
        </button>
        <button 
          onClick={() => setTheme('light')} 
          className="px-2 py-1 text-xs bg-accent/20 hover:bg-accent/40 rounded border"
        >
          Light
        </button>
        <button 
          onClick={() => setTheme('dark')} 
          className="px-2 py-1 text-xs bg-accent/20 hover:bg-accent/40 rounded border"
        >
          Dark
        </button>
      </div>
    </div>
  )
}
