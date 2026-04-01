import siteMetadata from '@/data/siteMetadata'
import Link from './Link'

export default function Footer() {
  return (
    <footer>
      <div className="mt-20 border-t border-gray-200 pt-8 pb-12 dark:border-gray-800">
        <div className="space-y-1 text-center text-sm text-gray-600 dark:text-gray-400">
          <p className="font-medium text-gray-800 dark:text-gray-200">Mad Sapri Tumiran</p>
          <p>Pharmacist · Counsellor · PhD Candidate (UiTM)</p>
          <p>Ministry of Health Malaysia</p>
          <p>
            <Link href="mailto:saprimad@moh.gov.my">saprimad@moh.gov.my</Link>
          </p>
          <p>
            <Link href="mailto:2024254984@student.uitm.edu.my">2024254984@student.uitm.edu.my</Link>
          </p>
          <p>019-6134573</p>
          <p className="pt-2">© {new Date().getFullYear()} Mad Sapri Tumiran</p>
        </div>
        <div className="mt-4 text-center text-sm text-gray-500 dark:text-gray-400">
          <Link href={siteMetadata.github || 'https://github.com'}>GitHub</Link>
          <span className="px-2">·</span>
          <Link href={siteMetadata.linkedin || 'https://www.linkedin.com'}>LinkedIn</Link>
        </div>
      </div>
    </footer>
  )
}
