import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Achievements',
  description: 'Selected academic, professional, and technical experience highlights.',
})

const highlights = [
  {
    title: 'PhD Candidacy in Pharmacy Practice',
    detail:
      'Advancing doctoral research focused on policy, social discourse, and applied methodology in pharmacy-related contexts.',
  },
  {
    title: 'Professional Pharmacy Practice Foundation',
    detail:
      'Grounded in pharmacist training and practice perspectives that prioritize public health relevance and practical application.',
  },
  {
    title: 'Research Software Development',
    detail:
      'Designed and developed tools including RedScrap and RedScribe to strengthen research productivity and workflow quality.',
  },
  {
    title: 'Interdisciplinary Collaboration Orientation',
    detail:
      'Engages across policy, practice, and social research communities to produce actionable and context-aware insights.',
  },
]

export default function AchievementsPage() {
  return (
    <div className="space-y-10 py-10 md:py-14">
      <header className="space-y-4">
        <h1 className="text-4xl font-semibold tracking-tight text-gray-900 dark:text-gray-100">
          Achievements & Selected Experience
        </h1>
        <p className="max-w-3xl text-base leading-8 text-gray-600 dark:text-gray-400">
          A concise overview of academic progression, professional grounding, and practical
          contributions across research and digital workflow development.
        </p>
      </header>

      <section className="space-y-4">
        {highlights.map((item) => (
          <article
            key={item.title}
            className="rounded-lg border border-gray-200 p-6 dark:border-gray-800"
          >
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{item.title}</h2>
            <p className="mt-2 text-sm leading-7 text-gray-600 dark:text-gray-400">{item.detail}</p>
          </article>
        ))}
      </section>
    </div>
  )
}
