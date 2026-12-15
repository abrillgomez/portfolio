"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react"
import { NextIntlClientProvider, useLocale, useTranslations } from "next-intl"
import { timeZone, type Locale } from "@/lib/i18n"

type Messages = NonNullable<
  ComponentProps<typeof NextIntlClientProvider>["messages"]
>

type LocaleSwitcherValue = {
  locale: Locale
  setLocale: (locale: Locale) => void
}

const LocaleSwitcherContext = createContext<LocaleSwitcherValue | null>(null)

export function useLocaleSwitcher() {
  const context = useContext(LocaleSwitcherContext)

  if (!context) {
    throw new Error("useLocaleSwitcher must be used within a LocaleProvider")
  }

  return context
}

/**
 * Applies locale-dependent side effects (document language and title) without
 * a server round trip, so switching languages is instant.
 */
function LocaleEffects() {
  const locale = useLocale()
  const t = useTranslations("metadata")

  useEffect(() => {
    document.documentElement.lang = locale
    document.title = t("title")
  }, [locale, t])

  return null
}

type LocaleProviderProps = {
  initialLocale: Locale
  messages: Record<Locale, Messages>
  children: ReactNode
}

export function LocaleProvider({
  initialLocale,
  messages,
  children,
}: LocaleProviderProps) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale)

  // Keep in sync when the server resolves a different locale.
  useEffect(() => {
    setLocaleState(initialLocale)
  }, [initialLocale])

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    // Persist the choice so refreshes and new tabs keep the same locale.
    document.cookie = `NEXT_LOCALE=${next};path=/;max-age=31536000;samesite=lax`
  }, [])

  const value = useMemo(() => ({ locale, setLocale }), [locale, setLocale])

  return (
    <LocaleSwitcherContext.Provider value={value}>
      <NextIntlClientProvider
        locale={locale}
        messages={messages[locale]}
        timeZone={timeZone}>
        <LocaleEffects />
        {children}
      </NextIntlClientProvider>
    </LocaleSwitcherContext.Provider>
  )
}
