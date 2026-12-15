"use client"

import { Github, Linkedin, Mail, MapPin, ArrowDown } from "lucide-react"
import { useTranslations } from "next-intl"

export function Hero() {
  const t = useTranslations("hero")
  const tNav = useTranslations("nav")

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-6">
      <div className="max-w-6xl w-full">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20 items-center">
          {/* Left Column - Navigation & Info */}
          <div className="space-y-8">
            <div>
              <p className="text-primary font-mono text-sm mb-2">
                {t("greeting")}
              </p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground tracking-tight">
                {t("firstName")}
                <br />
                {t("lastName")}
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mt-4">
                {t("role")}
              </p>
            </div>
            <p className="text-muted-foreground leading-relaxed max-w-md">
              {t.rich("tagline", {
                strong: (chunks) => (
                  <span className="text-foreground font-medium">{chunks}</span>
                ),
              })}
            </p>
            {/* Quick Navigation */}
            <nav className="space-y-3 pt-4">
              <NavLink href="#about" active>
                {tNav("about")}
              </NavLink>
              <NavLink href="#experience">{tNav("experience")}</NavLink>
              <NavLink href="#projects">{tNav("projects")}</NavLink>
              <NavLink href="#skills">{tNav("skills")}</NavLink>
            </nav>
            {/* Social Links */}
            <div className="flex items-center gap-4 pt-4">
              <SocialLink href="https://github.com/abrillgomez" label={t("github")}>
                <Github size={20} />
              </SocialLink>
              <SocialLink
                href="https://linkedin.com/in/abrilgomez"
                label={t("linkedin")}>
                <Linkedin size={20} />
              </SocialLink>
              <SocialLink href="mailto:abrillgxmez@gmail.com" label={t("email")}>
                <Mail size={20} />
              </SocialLink>
            </div>
          </div>

          {/* Right Column - About Text */}
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <p className="text-foreground text-lg">
              {t.rich("aboutIntro", {
                primary: (chunks) => (
                  <span className="text-primary font-medium">{chunks}</span>
                ),
                strong: (chunks) => (
                  <span className="text-foreground font-medium">{chunks}</span>
                ),
              })}
            </p>

            <p>
              {t.rich("aboutExperience", {
                strong: (chunks) => (
                  <span className="text-foreground font-medium">{chunks}</span>
                ),
                link: (chunks) => (
                  <a
                    href="#experience"
                    className="text-primary hover:underline underline-offset-4 font-medium">
                    {chunks}
                  </a>
                ),
              })}
            </p>

            <p>
              {t.rich("aboutEducation", {
                strong: (chunks) => (
                  <span className="text-foreground font-medium">{chunks}</span>
                ),
              })}
            </p>

            <div className="flex items-center gap-2 text-sm pt-4">
              <MapPin size={16} className="text-primary" />
              <span>{t("location")}</span>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center mt-16 lg:mt-24">
          <a
            href="#experience"
            className="text-muted-foreground hover:text-primary transition-colors animate-bounce"
            aria-label={tNav("scrollToExperience")}>
            <ArrowDown size={24} />
          </a>
        </div>
      </div>
    </section>
  )
}

function NavLink({
  href,
  children,
  active = false,
}: {
  href: string
  children: React.ReactNode
  active?: boolean
}) {
  return (
    <a
      href={href}
      className={`flex items-center gap-3 text-sm uppercase tracking-widest transition-colors group ${
        active
          ? "text-foreground"
          : "text-muted-foreground hover:text-foreground"
      }`}>
      <span
        className={`h-px transition-all ${
          active
            ? "w-16 bg-foreground"
            : "w-8 bg-muted-foreground group-hover:w-16 group-hover:bg-foreground"
        }`}
      />
      {children}
    </a>
  )
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string
  label: string
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-muted-foreground hover:text-primary transition-colors"
      aria-label={label}>
      {children}
    </a>
  )
}
