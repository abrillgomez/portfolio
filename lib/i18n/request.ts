import { hasLocale } from "next-intl"
import { getRequestConfig } from "next-intl/server"
import { routing, timeZone } from "@/lib/i18n"

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale

  return {
    locale,
    timeZone,
    messages: (await import(`../../messages/${locale}.json`)).default,
  }
})
