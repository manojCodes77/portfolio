import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { LuMail } from 'react-icons/lu'
import { profile } from '../data/profile'

const links = [
  { label: 'Email', href: `mailto:${profile.email}`, icon: LuMail },
  { label: 'LinkedIn', href: profile.linkedin, icon: FaLinkedin },
  { label: 'GitHub', href: profile.github, icon: FaGithub },
]

function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="shell flex items-center justify-between gap-6 py-10">
        <p className="text-lg font-semibold">{profile.name}</p>
        <ul className="flex gap-3">
          {links.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                title={label}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noreferrer"
                className="flex size-12 items-center justify-center bg-white text-black hover:bg-orange"
              >
                <Icon className="size-5" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}

export default Footer
