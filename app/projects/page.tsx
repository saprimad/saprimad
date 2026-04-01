import projectsData from '@/data/projectsData'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Projects',
  description: 'Selected research software and digital workflow tools by Mad Sapri Tumiran.',
})

export default function Projects() {
  return (
    <div className="space-y-10 py-10 md:py-14">
      <header className="space-y-4">
        <h1 className="text-4xl font-semibold tracking-tight text-gray-900 dark:text-gray-100">
          Projects
        </h1>
        <p className="max-w-3xl text-base leading-8 text-gray-600 dark:text-gray-400">
          Focused tools and workflows built to support rigorous, efficient, and reproducible
          academic research processes.
        </p>
      </header>

      <section className="grid gap-5 md:grid-cols-2">
        {projectsData.map((project) => (
          <article
            key={project.title}
            className="rounded-lg border border-gray-200 p-6 dark:border-gray-800"
          >
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
              {project.title}
            </h2>
            <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-400">
              {project.description}
            </p>
          </article>
        ))}
      </section>
    </div>
  )
}
