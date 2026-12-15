"use client"

import { useTranslations } from "next-intl"
import { Badge } from "@/components/ui/badge"

type SkillCategory = {
  title: string
  skills: string[]
}

type Language = {
  name: string
  level: string
}

export function Skills() {
  const t = useTranslations("skills")
  const categories = t.raw("categories") as SkillCategory[]
  const languages = t.raw("languages") as Language[]

  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-sm uppercase tracking-widest text-primary font-mono mb-12">
          {t("title")}
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          {categories.map((category) => (
            <div key={category.title}>
              <h3 className="text-lg font-medium text-foreground mb-4">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="outline"
                    className="border-border text-muted-foreground hover:border-primary hover:text-primary transition-colors font-mono text-sm py-1.5 px-3">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Languages */}
        <h2 className="text-sm uppercase tracking-widest text-primary font-mono mb-12 mt-24">
          {t("languagesTitle")}
        </h2>
        <div className="grid md:grid-cols-2 gap-12">
          {languages.map((lang) => (
            <div key={lang.name}>
              <h3 className="text-lg font-medium text-foreground mb-4">
                {lang.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                <Badge
                  variant="outline"
                  className="border-border text-muted-foreground hover:border-primary hover:text-primary transition-colors font-mono text-sm py-1.5 px-3">
                  {lang.level}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
