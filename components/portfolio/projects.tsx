"use client"

import Image from "next/image"
import { ExternalLink, Github } from "lucide-react"
import { useTranslations } from "next-intl"
import { Badge } from "@/components/ui/badge"

type Project = {
  title: string
  description: string
  technologies: string[]
  features: string[]
  status?: "in-progress"
  mobile?: boolean
  github: string | null
  demo: string | null
  image: string
}

export function Projects() {
  const t = useTranslations("projects")
  const projects = t.raw("items") as Project[]

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-sm uppercase tracking-widest text-primary font-mono mb-12">
          {t("title")}
        </h2>

        <div className="space-y-16">
          {projects.map((project) => (
            <article
              key={project.title}
              className="grid md:grid-cols-2 gap-8 group">
              {/* Project Image */}
              <div
                className={`relative ${project.mobile ? "aspect-[9/16] w-[260px] mx-auto" : "aspect-video"} rounded-lg overflow-hidden border border-border bg-muted flex items-center justify-center`}
                style={{
                  backgroundImage:
                    "radial-gradient(circle, var(--border) 1px, transparent 1px)",
                  backgroundSize: "28px 28px",
                }}>
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={t("screenshotAlt", { title: project.title })}
                    fill
                    className="object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <span className="text-muted-foreground font-mono text-sm">
                    {t("comingSoon")}
                  </span>
                )}
              </div>

              {/* Project Info */}
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-medium text-foreground">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-3">
                    {project.status === "in-progress" && (
                      <Badge
                        variant="outline"
                        className="border-border text-muted-foreground hover:border-primary hover:text-primary transition-colors font-mono text-xs py-1.5 px-3">
                        {t("inProgress")}
                      </Badge>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors"
                        aria-label={t("viewRepo")}>
                        <Github size={20} />
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors"
                        aria-label={t("viewDemo")}>
                        <ExternalLink size={20} />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>

                {/* Features */}
                <ul className="space-y-1 text-sm text-muted-foreground">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <span className="text-primary mt-1">-</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.technologies.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="border-border text-muted-foreground hover:border-primary hover:text-primary transition-colors font-mono text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
