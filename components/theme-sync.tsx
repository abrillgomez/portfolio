"use client"

import { useEffect } from "react"
import { applyTheme, getPreferredTheme } from "@/lib/theme"

/**
 * Keeps the theme class on <html> in sync with the user's preference.
 *
 * When the locale changes, the root layout re-renders and React can reset the
 * <html> class attribute from the server markup (which has no knowledge of the
 * stored theme). The MutationObserver re-applies the theme in the same task,
 * before the browser paints, so there's no flash of the light theme.
 */
export function ThemeSync() {
  useEffect(() => {
    const sync = () => applyTheme(getPreferredTheme())

    sync()

    const observer = new MutationObserver(() => {
      const theme = getPreferredTheme()
      const isDark = document.documentElement.classList.contains("dark")

      if (isDark !== (theme === "dark")) {
        applyTheme(theme)
      }
    })

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    })

    const media = window.matchMedia("(prefers-color-scheme: dark)")
    const onMediaChange = () => {
      try {
        if (!localStorage.getItem("theme")) sync()
      } catch {
        sync()
      }
    }
    const onStorage = (event: StorageEvent) => {
      if (event.key === "theme") sync()
    }

    media.addEventListener("change", onMediaChange)
    window.addEventListener("storage", onStorage)

    return () => {
      observer.disconnect()
      media.removeEventListener("change", onMediaChange)
      window.removeEventListener("storage", onStorage)
    }
  }, [])

  return null
}
