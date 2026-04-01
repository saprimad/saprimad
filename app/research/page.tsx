import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Research',
  description:
    'Research directions in cannabis policy, social acceptance, netnography, and mixed-methods studies.',
})

const themes = [
  {
    title: 'Cannabis Policy and Practice',
    description:
      'Examining how policy frameworks influence professional pharmacy practice, public understanding, and health communication.',
  },
  {
    title: 'Social Acceptance',
    description:
      'Studying how individuals and communities interpret, discuss, and accept policy and health interventions across varied contexts.',
  },
  {
    title: 'Netnography',
    description:
      'Using digital ethnographic approaches to understand health-related narratives and interactions in online communities.',
  },
  {
    title: 'Mixed Methods',
    description:
      'Integrating qualitative and quantitative evidence for richer insights and more robust translational recommendations.',
  },
]

export default function ResearchPage() {
  return (
    <div className="space-y-10 py-10 md:py-14">
      <header className="space-y-4">
        <h1 className="text-4xl font-semibold tracking-tight text-gray-900 dark:text-gray-100">
          Research
        </h1>
        <p className="max-w-3xl text-base leading-8 text-gray-600 dark:text-gray-400">
          The research agenda centers on policy-relevant pharmacy practice topics and socially
          grounded inquiry. The goal is to build reliable evidence that can support practice,
          collaboration, and informed public dialogue.
        </p>
      </header>

      <section className="grid gap-5 md:grid-cols-2">
        {themes.map((theme) => (
          <article
            key={theme.title}
            className="rounded-lg border border-gray-200 p-6 dark:border-gray-800"
          >
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
              {theme.title}
            </h2>
            <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-400">
              {theme.description}
            </p>
          </article>
        ))}
      </section>
    </div>
  )
}
