"use client"

import { ExternalLink } from "lucide-react"
import { useTranslations } from "next-intl"
import { Badge } from "@/components/ui/badge"

type Job = {
  period: string
  role: string
  company: string
  description: string[]
  technologies: string[]
}

type Education = {
  period: string
  title: string
  institution: string
  location: string
}

type Certification = {
  period: string
  title: string
  institution: string
  link?: string
}

export function Experience() {
  const t = useTranslations("experience")
  const jobs = t.raw("jobs") as Job[]
  const education = t.raw("education") as Education[]
  const certifications = t.raw("certifications") as Certification[]

  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-sm uppercase tracking-widest text-primary font-mono mb-12">
          {t("title")}
        </h2>

        {/* Work Experience */}
        <div className="space-y-12">
          {jobs.map((job, index) => (
            <ExperienceCard key={index} {...job} />
          ))}
        </div>

        {/* Education */}
        <h2 className="text-sm uppercase tracking-widest text-primary font-mono mb-12 mt-24">
          {t("educationTitle")}
        </h2>
        <div className="space-y-8">
          {education.map((edu, index) => (
            <div key={index} className="grid md:grid-cols-[200px_1fr] gap-4">
              <span className="text-sm text-muted-foreground font-mono">
                {edu.period}
              </span>
              <div>
                <h3 className="text-lg font-medium text-foreground">
                  {edu.title}
                </h3>
                <p className="text-muted-foreground">{edu.institution}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  {edu.location}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <h2 className="text-sm uppercase tracking-widest text-primary font-mono mb-12 mt-24">
          {t("certificationsTitle")}
        </h2>
        <div className="space-y-6">
          {certifications.map((cert, index) => (
            <div key={index} className="grid md:grid-cols-[200px_1fr] gap-4">
              <span className="text-sm text-muted-foreground font-mono">
                {cert.period}
              </span>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-foreground font-medium text-base">
                    {cert.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {cert.institution}
                  </p>
                </div>
                {cert.link && (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-primary hover:underline underline-offset-4 text-sm shrink-0">
                    {t("credential")}
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ExperienceCard({
  period,
  role,
  company,
  description,
  technologies,
}: Job) {
  return (
    <div className="grid md:grid-cols-[200px_1fr] gap-4 group">
      <span className="text-sm text-muted-foreground font-mono">{period}</span>
      <div className="space-y-3">
        <div>
          <h3 className="text-lg font-medium text-foreground group-hover:text-primary transition-colors">
            {role} ·{" "}
            <span className="inline-flex items-center gap-1 text-primary hover:underline underline-offset-4">
              {company}
            </span>
          </h3>
        </div>
        <div className="text-muted-foreground leading-relaxed space-y-2">
          {description.map((line, index) => (
            <p key={index}>{line}</p>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 pt-2">
          {technologies.map((tech) => (
            <Badge
              key={tech}
              variant="secondary"
              className="bg-secondary text-secondary-foreground font-mono text-xs">
              {tech}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  )
}
