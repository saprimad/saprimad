import Link from './Link'
import siteMetadata from '@/data/siteMetadata'
import SocialIcon from '@/components/social-icons'

export default function Footer() {
  return (
    <footer>
      <div className="mt-20 border-t border-gray-200 pt-8 pb-12 dark:border-gray-800">
        <div className="mb-4 flex items-center justify-center space-x-4">
          <SocialIcon kind="mail" href={`mailto:${siteMetadata.email}`} size={5} />
          <SocialIcon kind="linkedin" href={siteMetadata.linkedin} size={5} />
          <SocialIcon kind="github" href={siteMetadata.github} size={5} />
        </div>
        <div className="text-center text-sm text-gray-500 dark:text-gray-400">
          <p>{siteMetadata.author}</p>
          <p className="mt-1">© {new Date().getFullYear()} · Academic & Professional Website</p>
          <p className="mt-1">
            <Link href="/contact">Contact</Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
