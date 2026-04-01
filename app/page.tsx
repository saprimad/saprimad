import Image from '@/components/Image'
import Link from '@/components/Link'
import { genPageMetadata } from './seo'

export const metadata = genPageMetadata({
  title: 'Home',
  description:
    'Mad Sapri Tumiran is a pharmacist, counsellor, and PhD candidate at UiTM, serving under the Ministry of Health Malaysia and building research tools such as RedScrap and RedScribe.',
})

const identityHighlights = ['Pharmacist', 'Counsellor', 'Researcher', 'Tool Builder']

const expertiseAreas = [
  'Management of Drug-Related Therapy',
  'Legal Advice Related to Drug Abuse',
  'Motivational Interviewing',
  'Cognitive Behavioral Therapy',
  'Psychological First Aid',
  'Registered Pharmacist (Pharmacy Board of Malaysia)',
  'Registered Counsellor (Board of Counsellors Malaysia)',
]

const education = [
  'SPM, MRSM Kuala Kubu Bharu',
  'Bachelor of Pharmacy (Hons.), Universiti Teknologi MARA (UiTM)',
  'Master of Counselling Psychology (Substance Abuse), Universiti Malaysia Sabah (UMS)',
  'Postgraduate Diploma in Enforcement Law, ILKAP',
  'PhD in Pharmacy Practice, Universiti Teknologi MARA (UiTM)',
]

export default function HomePage() {
  return (
    <div className="space-y-20 py-10 md:space-y-24 md:py-14">
      <section className="grid gap-10 border-b border-gray-200 pb-14 md:grid-cols-5 dark:border-gray-800">
        <div className="md:col-span-2">
          <div className="relative mx-auto aspect-square w-56 overflow-hidden rounded-2xl border border-gray-200 bg-gray-100 md:mx-0 md:w-64 dark:border-gray-700 dark:bg-gray-900">
            <Image
              src="/static/images/avatar.png"
              alt="Mad Sapri Tumiran"
              fill
              className="object-cover"
            />
          </div>
        </div>

        <div className="space-y-6 md:col-span-3">
          <p className="text-primary-700 dark:text-primary-400 text-sm font-semibold tracking-[0.18em] uppercase">
            Academic · Professional · Public Health
          </p>
          <h1 className="text-4xl leading-tight font-semibold tracking-tight text-gray-900 md:text-5xl dark:text-gray-100">
            Mad Sapri Tumiran
          </h1>
          <p className="text-xl leading-relaxed text-gray-700 dark:text-gray-300">
            Pharmacist, Counsellor & PhD Candidate, UiTM
          </p>
          <p className="max-w-3xl text-base leading-8 text-gray-600 dark:text-gray-400">
            I serve under the Ministry of Health Malaysia and work across pharmacy practice,
            counselling, policy, and public health research. My focus includes substance use,
            cannabis policy, social acceptance, netnography, and practical digital research methods.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/research"
              className="bg-primary-600 hover:bg-primary-700 rounded-md px-4 py-2.5 text-sm font-medium text-white transition"
            >
              View Research
            </Link>
            <Link
              href="/projects"
              className="rounded-md border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:border-gray-400 dark:border-gray-700 dark:text-gray-200"
            >
              View Projects
            </Link>
            <Link
              href="/contact"
              className="rounded-md border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:border-gray-400 dark:border-gray-700 dark:text-gray-200"
            >
              Contact
            </Link>
            <Link
              href="mailto:saprimad@moh.gov.my?subject=Curriculum Vitae Request"
              className="border-primary-300 bg-primary-50 text-primary-700 hover:bg-primary-100 dark:border-primary-700 dark:bg-primary-900/30 dark:text-primary-300 rounded-md border px-4 py-2.5 text-sm font-medium transition"
            >
              Download CV
            </Link>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {identityHighlights.map((item) => (
              <span
                key={item}
                className="rounded-full border border-gray-300 px-3 py-1 text-xs font-medium tracking-wide text-gray-700 dark:border-gray-700 dark:text-gray-300"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-5">
        <h2 className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-gray-100">
          About Summary
        </h2>
        <p className="max-w-4xl text-base leading-8 text-gray-600 dark:text-gray-400">
          Mad Sapri Tumiran is a pharmacist with the Ministry of Health Malaysia, a registered
          counsellor, and a PhD candidate in Pharmacy Practice at Universiti Teknologi MARA (UiTM).
          His work sits at the intersection of pharmacy practice, counselling, substance use, public
          health, policy analysis, and research innovation through digital methods and tools.
        </p>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-gray-100">
          Professional Experience
        </h2>
        <article className="rounded-xl border border-gray-200 p-6 md:p-8 dark:border-gray-800">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            Ministry of Health, Malaysia
          </h3>
          <p className="mt-1 text-sm font-medium text-gray-500 dark:text-gray-400">
            2011 – Present
          </p>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-gray-600 dark:text-gray-400">
            <li>Started as Pre-Registered Pharmacist at Hospital Tawau (2011–2012).</li>
            <li>
              Joined the Pharmacy Enforcement Branch, handling inspection, investigation, and
              prosecution of drug-related offences under national drug laws.
            </li>
            <li>
              Progressed through leadership roles including Head of Legal and Prosecution Department
              and Head of Operations and Intelligence Department.
            </li>
            <li>
              Currently on study leave while serving as a volunteer counsellor at Pusat Islam UMS.
            </li>
          </ul>
        </article>
      </section>

      <section className="grid gap-8 md:grid-cols-2">
        <div className="space-y-5">
          <h2 className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-gray-100">
            Education
          </h2>
          <div className="rounded-xl border border-gray-200 p-6 dark:border-gray-800">
            <ul className="space-y-3 text-sm leading-7 text-gray-600 dark:text-gray-400">
              {education.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
            <p className="mt-5 border-t border-gray-200 pt-4 text-sm font-medium text-gray-700 dark:border-gray-700 dark:text-gray-300">
              Hadiah Latihan Persekutuan (HLP) scholarship recipient.
            </p>
          </div>
        </div>

        <div className="space-y-5">
          <h2 className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-gray-100">
            Areas of Expertise
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {expertiseAreas.map((skill) => (
              <div
                key={skill}
                className="rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm leading-6 text-gray-700 dark:border-gray-800 dark:bg-gray-900/40 dark:text-gray-300"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-gray-100">
            Featured Research & Projects
          </h2>
          <Link
            href="/projects"
            className="text-primary-600 dark:text-primary-400 text-sm font-medium"
          >
            Explore all projects →
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <article className="rounded-xl border border-gray-200 p-6 dark:border-gray-800">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">RedScrap</h3>
            <p className="mt-2 text-sm leading-7 text-gray-600 dark:text-gray-400">
              Data extraction and collection workflows for structured digital and policy-related
              research contexts.
            </p>
          </article>
          <article className="rounded-xl border border-gray-200 p-6 dark:border-gray-800">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">RedScribe</h3>
            <p className="mt-2 text-sm leading-7 text-gray-600 dark:text-gray-400">
              Research writing support workflow for synthesis, coding notes, and draft development.
            </p>
          </article>
          <article className="rounded-xl border border-gray-200 p-6 dark:border-gray-800">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Ongoing Research Themes
            </h3>
            <p className="mt-2 text-sm leading-7 text-gray-600 dark:text-gray-400">
              Cannabis policy, social acceptance, netnography, mixed methods research, and digital
              tools for transparent academic workflows.
            </p>
          </article>
        </div>
      </section>

      <section className="rounded-xl border border-gray-200 bg-gray-50 p-8 dark:border-gray-800 dark:bg-gray-900/40">
        <h2 className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-gray-100">
          Contact
        </h2>
        <div className="mt-4 grid gap-3 text-sm text-gray-700 dark:text-gray-300">
          <p>Email: saprimad@moh.gov.my</p>
          <p>Academic Email: 2024254984@student.uitm.edu.my</p>
          <p>Phone: 019-6134573</p>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="bg-primary-600 hover:bg-primary-700 rounded-md px-4 py-2.5 text-sm font-medium text-white"
          >
            Go to Contact Page
          </Link>
          <Link
            href="https://github.com"
            className="rounded-md border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 dark:border-gray-700 dark:text-gray-200"
          >
            GitHub Profile
          </Link>
        </div>
      </section>
    </div>
  )
}
