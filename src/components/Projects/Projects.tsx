import { useLanguage } from '../../i18n/LanguageContext'
import type { Project } from '../../types'
import { PageHeader } from '../PageHeader/PageHeader'

interface ProjectRowProps {
  project: Project
  labels: { github: string; demo: string; details: string }
}

function ProjectRow({ project, labels }: ProjectRowProps) {
  // Solo i link che esistono davvero
  const links = [
    { label: labels.github, url: project.github },
    { label: labels.demo, url: project.demo },
  ].filter(link => link.url)

  return (
    <li className="grid gap-x-12 gap-y-5 border-t-[3px] border-current py-10 lg:grid-cols-[1fr_1.35fr] lg:py-12">
      <h2 className="title text-[clamp(2.1rem,3.8vw,3.5rem)] leading-none">{project.title}</h2>

      <div className="max-w-[42rem] space-y-5">
        {project.image && <img src={project.image} alt={project.title} className="w-full" />}
        <p className="text-lg leading-relaxed">{project.description}</p>
        <p className="font-semibold">{project.stack.join(', ')}</p>

        {links.length > 0 && (
          <p className="flex flex-wrap gap-x-6 gap-y-2">
            {links.map(link => (
              <a key={link.label} href={link.url!} target="_blank" rel="noopener noreferrer" className="link">
                {link.label}
              </a>
            ))}
          </p>
        )}

        {project.features.length > 0 && (
          <details>
            <summary className="link w-fit cursor-pointer">{labels.details}</summary>
            <ul className="mt-4 space-y-3">
              {project.features.map(feature => <li key={feature}>{feature}</li>)}
            </ul>
          </details>
        )}
      </div>
    </li>
  )
}

export function Projects() {
  const { t } = useLanguage()
  const { projects } = t
  const labels = { github: projects.githubLabel, demo: projects.demoLabel, details: projects.detailsLabel }

  return (
    <section className="page">
      <PageHeader title={projects.title} />
      <p className="max-w-[42rem] py-8 text-xl leading-snug lg:py-10">{projects.subtitle}</p>
      <ul>
        {projects.items.map(project => (
          <ProjectRow key={project.title} project={project} labels={labels} />
        ))}
      </ul>
    </section>
  )
}
