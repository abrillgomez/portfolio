"use client"

import { Github, Linkedin, Mail } from "lucide-react"
import { useTranslations } from "next-intl"

export function Footer() {
  const t = useTranslations("footer")
  const year = new Date().getFullYear()

  return (
    <footer className="py-8 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          {t.rich("copyright", {
            year,
            nextjs: (chunks) => (
              <a
                href="https://nextjs.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline underline-offset-4">
                {chunks}
              </a>
            ),
            tailwind: (chunks) => (
              <a
                href="https://tailwindcss.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline underline-offset-4">
                {chunks}
              </a>
            ),
          })}
        </p>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/abrillgomez"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label={t("github")}>
            <Github size={18} />
          </a>
          <a
            href="https://linkedin.com/in/abrilgomez"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label={t("linkedin")}>
            <Linkedin size={18} />
          </a>
          <a
            href="mailto:abrillgxmez@gmail.com"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label={t("email")}>
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  )
}
