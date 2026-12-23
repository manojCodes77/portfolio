import { useState } from 'react'
import { LuMenu, LuX } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import { profile } from '../data/profile'

const links = [
  { label: 'Projects', to: '/#projects' },
  { label: 'Experience', to: '/#experience' },
  { label: 'Skills', to: '/#skills' },
  { label: 'Achievements', to: '/#achievements' },
  { label: 'Education', to: '/#education' },
]

function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-40 bg-white">
      <div className="shell flex h-16 items-center justify-between">
        <Link to="/" onClick={close} className="flex items-center gap-3 font-semibold tracking-tight">
          <img src="/favicon.svg" alt="" width={32} height={32} />
          {profile.name}
        </Link>
        <button
          type="button"
          className="-mr-2 p-2 md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <LuX className="size-6" /> : <LuMenu className="size-6" />}
        </button>
        <nav
          id="site-nav"
          aria-label="Main"
          className={`${open ? 'block' : 'hidden'} absolute inset-x-0 top-full bg-black text-white md:static md:block md:bg-transparent md:text-black`}
        >
          <ul className="flex flex-col px-5 py-4 sm:px-8 md:flex-row md:gap-8 md:p-0">
            {links.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  onClick={close}
                  className="block py-3 text-xl font-medium decoration-orange decoration-3 underline-offset-8 hover:underline md:py-2 md:text-base md:font-normal"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
