import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Experience',
  description:
    'Professional experience in pharmacy enforcement, legal prosecution, and counselling service.',
})

const milestones = [
  {
    period: '2011–2012',
    title: 'Pre-Registered Pharmacist, Hospital Tawau',
    detail:
      'Started career in clinical and professional pharmacy service before transitioning into broader enforcement and legal responsibilities.',
  },
  {
    period: 'Subsequent Years',
    title: 'Pharmacy Enforcement Branch, Ministry of Health Malaysia',
    detail:
      'Handled inspection, investigation, and prosecution work related to drug offences under national legislation.',
  },
  {
    period: 'Leadership Roles',
    title: 'Head of Legal & Prosecution / Head of Operations & Intelligence',
    detail:
      'Led teams, guided legal case strategy, and represented institutional positions in high-responsibility enforcement contexts.',
  },
  {
    period: 'Current',
    title: 'Study Leave & Volunteer Counsellor, Pusat Islam UMS',
    detail:
      'Pursuing doctoral training while contributing counselling support and community-oriented service.',
  },
]

export default function ExperiencePage() {
  return (
    <div className="space-y-10 py-10 md:py-14">
      <header className="space-y-4">
        <h1 className="text-4xl font-semibold tracking-tight text-gray-900 dark:text-gray-100">
          Professional Experience
        </h1>
        <p className="max-w-3xl text-base leading-8 text-gray-600 dark:text-gray-400">
          Ministry of Health Malaysia (2011–Present): progression from pharmacist foundation to
          enforcement leadership, with current emphasis on doctoral study and counselling service.
        </p>
      </header>

      <section className="space-y-4">
        {milestones.map((item) => (
          <article
            key={item.title}
            className="rounded-lg border border-gray-200 p-6 dark:border-gray-800"
          >
            <p className="text-primary-700 dark:text-primary-400 text-sm font-medium">
              {item.period}
            </p>
            <h2 className="mt-1 text-lg font-semibold text-gray-900 dark:text-gray-100">
              {item.title}
            </h2>
            <p className="mt-2 text-sm leading-7 text-gray-600 dark:text-gray-400">{item.detail}</p>
          </article>
        ))}
      </section>
    </div>
  )
}
