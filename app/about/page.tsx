import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'About',
  description:
    'Professional profile of Mad Sapri Tumiran, pharmacist and PhD candidate in Pharmacy Practice.',
})

export default function AboutPage() {
  return (
    <div className="space-y-10 py-10 md:py-14">
      <header className="space-y-4">
        <h1 className="text-4xl font-semibold tracking-tight text-gray-900 dark:text-gray-100">
          About
        </h1>
        <p className="max-w-3xl text-base leading-8 text-gray-600 dark:text-gray-400">
          Mad Sapri Tumiran is a pharmacist and PhD candidate in Pharmacy Practice. His work bridges
          professional pharmacy insight with social and policy research to generate practical,
          evidence-informed contributions for health systems and communities.
        </p>
      </header>

      <section className="grid gap-6 md:grid-cols-2">
        <article className="rounded-lg border border-gray-200 p-6 dark:border-gray-800">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Academic Focus</h2>
          <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-400">
            His doctoral work in Pharmacy Practice emphasizes policy-relevant questions, including
            cannabis regulation, social acceptance, and how emerging discourse influences healthcare
            understanding and practice.
          </p>
        </article>

        <article className="rounded-lg border border-gray-200 p-6 dark:border-gray-800">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Methodological Focus
          </h2>
          <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-400">
            He applies netnography and mixed-methods strategies to investigate digital communities
            and societal viewpoints while maintaining methodological rigor and clarity in
            interpretation.
          </p>
        </article>
      </section>
    </div>
  )
}
