import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Research',
  description:
    'Research themes in pharmacy practice, substance use, cannabis policy, and digital methods.',
})

const researchThemes = [
  {
    title: 'Pharmacy Practice & Substance Use',
    description:
      'Practice-grounded inquiry into responsible care pathways, community health implications, and policy implementation realities.',
  },
  {
    title: 'Cannabis Policy & Social Acceptance',
    description:
      'Exploring legal and social dynamics surrounding cannabis discourse, including acceptance, risk communication, and health framing.',
  },
  {
    title: 'Netnography & Digital Communities',
    description:
      'Applying netnographic methods to understand digital conversations, lived narratives, and behavioral patterns relevant to health topics.',
  },
  {
    title: 'Mixed Methods & Research Innovation',
    description:
      'Combining qualitative and quantitative approaches with reproducible digital workflows to improve research quality and practical relevance.',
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
          Research focuses on pharmacy practice and policy-sensitive issues that affect professional
          care, social perception, and informed public understanding.
        </p>
      </header>

      <section className="grid gap-5 md:grid-cols-2">
        {researchThemes.map((item) => (
          <article
            key={item.title}
            className="rounded-lg border border-gray-200 p-6 dark:border-gray-800"
          >
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">{item.title}</h2>
            <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-400">
              {item.description}
            </p>
          </article>
        ))}
      </section>
    </div>
  )
}
