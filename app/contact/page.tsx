import Link from '@/components/Link'
import siteMetadata from '@/data/siteMetadata'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Contact',
  description:
    'Contact details for collaboration, research partnerships, and speaking opportunities.',
})

export default function ContactPage() {
  const linkedinUrl = siteMetadata.linkedin || 'https://www.linkedin.com'

  return (
    <div className="space-y-10 py-10 md:py-14">
      <header className="space-y-4">
        <h1 className="text-4xl font-semibold tracking-tight text-gray-900 dark:text-gray-100">
          Contact
        </h1>
        <p className="max-w-3xl text-base leading-8 text-gray-600 dark:text-gray-400">
          Open to research collaboration, professional networking, invited talks, and
          community-facing work related to pharmacy practice and health policy research.
        </p>
      </header>

      <section className="grid gap-5 md:grid-cols-2">
        <article className="rounded-lg border border-gray-200 p-6 dark:border-gray-800">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Email</h2>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            <Link
              href={`mailto:${siteMetadata.email}`}
              className="text-primary-600 dark:text-primary-400"
            >
              {siteMetadata.email}
            </Link>
          </p>
        </article>

        <article className="rounded-lg border border-gray-200 p-6 dark:border-gray-800">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">LinkedIn</h2>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            <Link href={linkedinUrl} className="text-primary-600 dark:text-primary-400">
              Professional profile
            </Link>
          </p>
        </article>
      </section>
    </div>
  )
}
