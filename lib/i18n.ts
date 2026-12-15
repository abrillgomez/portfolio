import { defineRouting } from "next-intl/routing"

export const locales = ["es", "en"] as const
export const defaultLocale = "es" as const
export const timeZone = "America/Argentina/Buenos_Aires" as const

export type Locale = (typeof locales)[number]

export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: "never",
  localeDetection: true,
  localeCookie: {
    name: "NEXT_LOCALE",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  },
})
