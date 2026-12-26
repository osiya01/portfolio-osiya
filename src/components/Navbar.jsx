import { NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { UserRound, Award, Code2, Mail, Moon, Sun } from 'lucide-react'
import { useTheme } from '../context/ThemeContext.jsx'

function LangSwitch() {
  const { i18n } = useTranslation()

  const changeLang = (lng) => {
    i18n.changeLanguage(lng)
    localStorage.setItem('osiya-lang', lng)
  }

  const btn = (lng, label, aria) => (
    <button
      onClick={() => changeLang(lng)}
      aria-label={aria}
      className={`rounded-full px-2.5 py-1.5 font-mono text-xs transition-colors ${
        i18n.language === lng ? 'bg-accent text-onaccent' : 'text-muted hover:text-fg'
      }`}
    >
      {label}
    </button>
  )

  return (
    <div className="flex items-center gap-0.5 rounded-full border border-line/10 bg-card/[0.04] p-0.5">
      {btn('ru', 'Ru', 'Русский')}
      {btn('en', 'En', 'English')}
    </div>
  )
}

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  return (
    <button
      onClick={toggleTheme}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-line/10 bg-card/[0.04] text-muted transition-colors hover:border-accent/60 hover:text-fg"
      aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
    >
      {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  )
}

export default function Navbar() {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)

  const links = [
    { to: '/', label: t('nav.home'), icon: UserRound },
    { to: '/projects', label: t('nav.projects'), icon: Code2 },
    { to: '/achievements', label: t('nav.achievements'), icon: Award },
    { to: '/contact', label: t('nav.contact'), icon: Mail },
  ]

  const desktopLink = ({ isActive }) =>
    `flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
      isActive
        ? 'bg-accent text-onaccent shadow-[0_8px_24px_-8px_rgb(var(--accent)/0.7)]'
        : 'text-muted hover:bg-fg/[0.06] hover:text-fg'
    }`

  return (
    <header className="sticky top-3 z-50 mx-auto w-full max-w-6xl px-3">
      <div className="rounded-2xl border border-line/10 bg-bg/70 shadow-[0_10px_40px_-20px_rgb(0_0_0/0.5)] backdrop-blur-xl">
        <div className="flex items-center justify-between gap-4 px-4 py-3">
          <NavLink
            to="/"
            onClick={() => setOpen(false)}
            className="flex shrink-0 items-center gap-2.5 font-semibold tracking-tight"
          >
            <span
              className="grid h-8 w-8 place-items-center rounded-lg text-sm font-bold text-onaccent"
              style={{ background: 'linear-gradient(135deg, rgb(var(--accent)), rgb(var(--accent-2)))' }}
            >
              O
            </span>
            <span className="text-[15px]">
              osiya<span className="text-muted">.dev</span>
            </span>
          </NavLink>

          <nav className="hidden items-center gap-1 md:flex">
            {links.map((l) => {
              const Icon = l.icon
              return (
                <NavLink key={l.to} to={l.to} end={l.to === '/'} className={desktopLink}>
                  <Icon size={15} />
                  {l.label}
                </NavLink>
              )
            })}
          </nav>

          <div className="hidden shrink-0 items-center gap-2 md:flex">
            <ThemeToggle />
            <LangSwitch />
          </div>

          <button
            className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line/10 bg-card/[0.04] md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            aria-expanded={open}
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 top-0 h-[2px] w-4 origin-center rounded bg-current transition-all duration-300 ${
                  open ? 'translate-y-[5px] rotate-45' : ''
                }`}
              />
              <span
                className={`absolute left-0 top-[5px] h-[2px] w-4 rounded bg-current transition-all duration-200 ${
                  open ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`absolute left-0 top-[10px] h-[2px] w-4 origin-center rounded bg-current transition-all duration-300 ${
                  open ? '-translate-y-[5px] -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        </div>

        {open && (
          <nav className="flex flex-col gap-1 border-t border-line/10 p-2 md:hidden">
            {links.map((l) => {
              const Icon = l.icon
              return (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-4 py-3 text-[15px] font-medium transition-colors ${
                      isActive ? 'bg-accent text-onaccent' : 'text-muted hover:bg-fg/[0.06] hover:text-fg'
                    }`
                  }
                >
                  <Icon size={17} />
                  {l.label}
                </NavLink>
              )
            })}
            <div className="mt-1 flex items-center justify-between border-t border-line/10 px-2 pt-3 pb-1">
              <ThemeToggle />
              <LangSwitch />
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
