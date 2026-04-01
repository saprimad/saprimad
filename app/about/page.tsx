import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'About',
  description: 'About Mad Sapri Tumiran: pharmacist, counsellor, and PhD candidate at UiTM.',
})

export default function AboutPage() {
  return (
    <div className="space-y-10 py-10 md:py-14">
      <header className="space-y-4">
        <h1 className="text-4xl font-semibold tracking-tight text-gray-900 dark:text-gray-100">
          About
        </h1>
        <p className="max-w-3xl text-base leading-8 text-gray-600 dark:text-gray-400">
          Mad Sapri Tumiran is a pharmacist serving under the Ministry of Health Malaysia, a
          registered counsellor, and a PhD candidate in Pharmacy Practice at Universiti Teknologi
          MARA (UiTM).
        </p>
      </header>

      <section className="grid gap-6 md:grid-cols-2">
        <article className="rounded-lg border border-gray-200 p-6 dark:border-gray-800">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Practice & Service
          </h2>
          <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-400">
            His work reflects integrated practice across pharmacy, substance use counselling, and
            public health-oriented community engagement.
          </p>
        </article>

        <article className="rounded-lg border border-gray-200 p-6 dark:border-gray-800">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Research Direction
          </h2>
          <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-400">
            Current research explores pharmacy practice, cannabis policy, social acceptance,
            netnography, and mixed-methods design, supported by practical digital research tools.
          </p>
        </article>
      </section>
    </div>
  )
}
