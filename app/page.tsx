import Link from '@/components/Link'
import { genPageMetadata } from './seo'

export const metadata = genPageMetadata({
  title: 'Home',
  description:
    'Mad Sapri Tumiran is a pharmacist, PhD candidate in Pharmacy Practice, and researcher building practical research software tools.',
})

const researchInterests = [
  'Cannabis policy and regulatory practice',
  'Social acceptance and health-related public discourse',
  'Netnography for digital health communities',
  'Mixed-methods research design and integration',
]

const featuredProjects = [
  {
    title: 'RedScrap',
    summary:
      'Structured data collection workflows for digital and community-facing research contexts.',
    href: '/projects',
  },
  {
    title: 'RedScribe',
    summary:
      'A synthesis and drafting companion for translating coded findings into clear scholarly writing.',
    href: '/projects',
  },
]

const selectedAchievements = [
  'PhD Candidate in Pharmacy Practice, advancing evidence-informed approaches to contemporary policy questions.',
  'Licensed pharmacist with practical grounding in patient-centered and community-responsive practice.',
  'Research software builder focused on pragmatic tools that improve rigor, speed, and reproducibility.',
]

export default function HomePage() {
  return (
    <div className="space-y-20 py-10 md:py-16">
      <section className="space-y-6 border-b border-gray-200 pb-12 dark:border-gray-800">
        <p className="text-primary-600 dark:text-primary-400 text-sm font-medium tracking-[0.12em] uppercase">
          Academic & Professional Profile
        </p>
        <h1 className="text-4xl leading-tight font-semibold tracking-tight text-gray-900 md:text-5xl dark:text-gray-100">
          Mad Sapri Tumiran
        </h1>
        <p className="max-w-3xl text-xl leading-relaxed text-gray-600 dark:text-gray-300">
          Pharmacist · PhD Candidate in Pharmacy Practice · Researcher in cannabis policy, social
          acceptance, netnography, and mixed-methods inquiry.
        </p>
        <p className="max-w-3xl text-base leading-8 text-gray-600 dark:text-gray-400">
          I work at the intersection of pharmacy practice, policy research, and digital methodology.
          My focus is to produce credible evidence and practical tools that support better health
          conversations, better decision-making, and better research workflows.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/research"
            className="bg-primary-600 hover:bg-primary-700 rounded-md px-5 py-2.5 text-sm font-medium text-white transition"
          >
            View Research
          </Link>
          <Link
            href="/projects"
            className="rounded-md border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-800 transition hover:border-gray-400 dark:border-gray-700 dark:text-gray-100 dark:hover:border-gray-500"
          >
            View Projects
          </Link>
          <Link
            href="/contact"
            className="rounded-md border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-800 transition hover:border-gray-400 dark:border-gray-700 dark:text-gray-100 dark:hover:border-gray-500"
          >
            Contact
          </Link>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-gray-100">
          Research Interests
        </h2>
        <ul className="grid gap-4 md:grid-cols-2">
          {researchInterests.map((item) => (
            <li
              key={item}
              className="rounded-lg border border-gray-200 p-5 text-gray-700 dark:border-gray-800 dark:text-gray-300"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-gray-100">
            Featured Projects
          </h2>
          <Link
            href="/projects"
            className="text-primary-600 dark:text-primary-400 text-sm font-medium"
          >
            Explore all projects →
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <article
              key={project.title}
              className="rounded-lg border border-gray-200 p-6 dark:border-gray-800"
            >
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                {project.title}
              </h3>
              <p className="mt-2 text-sm leading-7 text-gray-600 dark:text-gray-400">
                {project.summary}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-gray-100">
          Selected Achievements
        </h2>
        <ul className="space-y-3">
          {selectedAchievements.map((achievement) => (
            <li
              key={achievement}
              className="border-primary-500 rounded-lg border-l-4 bg-gray-50 p-5 text-sm leading-7 text-gray-700 dark:bg-gray-900/30 dark:text-gray-300"
            >
              {achievement}
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-4 rounded-xl border border-gray-200 bg-gray-50 p-8 dark:border-gray-800 dark:bg-gray-900/30">
        <h2 className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-gray-100">
          Contact
        </h2>
        <p className="max-w-2xl text-sm leading-7 text-gray-600 dark:text-gray-400">
          For collaboration, speaking invitations, research partnerships, or community engagement,
          please get in touch.
        </p>
        <Link
          href="/contact"
          className="bg-primary-600 hover:bg-primary-700 inline-flex rounded-md px-5 py-2.5 text-sm font-medium text-white transition"
        >
          Go to Contact Page
        </Link>
      </section>
    </div>
  )
}
