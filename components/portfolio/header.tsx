"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { useTranslations } from "next-intl"
import { Button } from "@/components/ui/button"
import { LanguageToggle } from "./language-toggle"
import { ThemeToggle } from "./theme-toggle"

export function Header() {
  const t = useTranslations("nav")
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { name: t("about"), href: "#about" },
    { name: t("experience"), href: "#experience" },
    { name: t("projects"), href: "#projects" },
    { name: t("skills"), href: "#skills" },
    { name: t("contact"), href: "#contact" },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="max-w-6xl mx-auto py-4">
        <div className="flex items-center justify-between">
          <a
            href="#"
            aria-label="Abril Gómez"
            className="flex items-center hover:opacity-80 transition-opacity"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: "smooth" })
            }}>
            <img src="/icon.svg" alt="Abril Gómez" className="h-9 w-9 rounded-lg block dark:hidden" />
            <img src="/icon-light.svg" alt="Abril Gómez" className="h-9 w-9 rounded-lg hidden dark:block" />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {item.name}
              </a>
            ))}
            <ThemeToggle />
            <LanguageToggle />
            <Button
              asChild
              size="sm"
              className="bg-primary text-primary-foreground hover:bg-primary/90">
              <a href="mailto:abrillgxmez@gmail.com">{t("contactCta")}</a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <LanguageToggle />
            <button
              className="text-foreground"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? t("closeMenu") : t("openMenu")}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pt-4 pb-2 space-y-3">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block text-muted-foreground hover:text-foreground transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}>
                {item.name}
              </a>
            ))}
            <Button
              asChild
              size="sm"
              className="w-full mt-4 bg-primary text-primary-foreground hover:bg-primary/90">
              <a href="mailto:abrillgxmez@gmail.com">{t("contactCta")}</a>
            </Button>
          </div>
        )}
      </nav>
    </header>
  )
}
