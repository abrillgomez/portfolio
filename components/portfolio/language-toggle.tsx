"use client"

import { useLocale, useTranslations } from "next-intl"
import { Button } from "@/components/ui/button"
import { locales, type Locale } from "@/lib/i18n"
import { useLocaleSwitcher } from "@/components/locale-provider"

export function LanguageToggle() {
  const t = useTranslations("nav")
  const locale = useLocale() as Locale
  const { setLocale } = useLocaleSwitcher()

  const nextLocale = locales.find((item) => item !== locale) ?? "es"

  return (
    <Button
      variant="ghost"
      size="icon"
      className="h-9 w-9 font-mono text-xs"
      onClick={() => setLocale(nextLocale)}
      aria-label={t("switchLanguage")}
      title={t("switchLanguage")}>
      {nextLocale.toUpperCase()}
    </Button>
  )
}
