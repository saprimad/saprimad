import Link from '@/components/Link'
import siteMetadata from '@/data/siteMetadata'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Contact',
  description:
    'Contact Mad Sapri Tumiran for academic collaboration, professional engagement, or speaking invitations.',
})

export default function ContactPage() {
  const linkedinUrl = siteMetadata.linkedin || 'https://www.linkedin.com'
  const githubUrl = siteMetadata.github || 'https://github.com'

  return (
    <div className="space-y-10 py-10 md:py-14">
      <header className="space-y-4">
        <h1 className="text-4xl font-semibold tracking-tight text-gray-900 dark:text-gray-100">
          Contact
        </h1>
        <p className="max-w-3xl text-base leading-8 text-gray-600 dark:text-gray-400">
          Open to research collaboration, professional networking, conference-related invitations,
          and community-facing engagement.
        </p>
      </header>

      <section className="grid gap-5 md:grid-cols-2">
        <article className="rounded-lg border border-gray-200 p-6 dark:border-gray-800">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Email</h2>
          <div className="mt-3 space-y-1 text-sm text-gray-600 dark:text-gray-400">
            <p>
              <Link
                href="mailto:saprimad@moh.gov.my"
                className="text-primary-600 dark:text-primary-400"
              >
                saprimad@moh.gov.my
              </Link>
            </p>
            <p>
              <Link
                href="mailto:2024254984@student.uitm.edu.my"
                className="text-primary-600 dark:text-primary-400"
              >
                2024254984@student.uitm.edu.my
              </Link>
            </p>
          </div>
        </article>

        <article className="rounded-lg border border-gray-200 p-6 dark:border-gray-800">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Phone</h2>
          <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">019-6134573</p>
        </article>
      </section>

      <section className="rounded-lg border border-gray-200 p-6 dark:border-gray-800">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Profiles</h2>
        <div className="mt-3 flex flex-wrap gap-4 text-sm">
          <Link href={githubUrl} className="text-primary-600 dark:text-primary-400">
            GitHub
          </Link>
          <Link href={linkedinUrl} className="text-primary-600 dark:text-primary-400">
            LinkedIn
          </Link>
        </div>
      </section>
    </div>
  )
}
