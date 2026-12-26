import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight, Camera, LayoutTemplate, Package, Rocket } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import Card from '../components/Card.jsx'
import Marquee from '../components/Marquee.jsx'

const technologies = [
  'React',
  'JavaScript',
  'TypeScript',
  'HTML',
  'CSS',
  'Tailwind CSS',
  'React Router',
  'Zustand',
  'React i18next',
  'MUI',
  'Lucide React',
  'Vite',
  'Git',
  'GitHub',
  'VS Code',
  'WebStorm',
  'C++',
  'Python',
]

const half = Math.ceil(technologies.length / 2)
const rowOne = technologies.slice(0, half)
const rowTwo = technologies.slice(half)

export default function Home() {
  const { t } = useTranslation()
  const [photoError, setPhotoError] = useState(false)

  const info = [
    { label: t('about.roleLabel'), value: t('about.roleValue') },
    { label: t('about.focusLabel'), value: t('about.focusValue') },
    { label: t('about.locationLabel'), value: t('about.locationValue') },
    { label: t('about.educationLabel'), value: t('about.educationValue') },
  ]

  const build = [
    { icon: LayoutTemplate, title: t('whatIBuild.interfaceTitle'), text: t('whatIBuild.interfaceText') },
    { icon: Package, title: t('whatIBuild.productsTitle'), text: t('whatIBuild.productsText') },
    { icon: Rocket, title: t('whatIBuild.startupsTitle'), text: t('whatIBuild.startupsText') },
  ]

  return (
    <div>
      {/* ==================== HERO / ABOUT ==================== */}
      <section className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-14 md:pt-20 lg:grid-cols-[1fr_340px]">
        <div>
          <Reveal>
            <span className="glass inline-flex items-center gap-2.5 !rounded-full px-4 py-2 font-mono text-xs">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent2 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent2" />
              </span>
              {t('hero.tagline')}
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 text-5xl font-semibold leading-[1.02] tracking-tight sm:text-7xl">
              <span className="gradient-text animate-shine">{t('about.name')}</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-7 max-w-2xl whitespace-pre-line text-base leading-relaxed text-fg/75 sm:text-lg">
              {t('about.bio')}
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {info.map((item) => (
                <Card key={item.label} className="p-4">
                  <p className="eyebrow">{item.label}</p>
                  <p className="mt-1.5 text-[15px] font-medium">{item.value}</p>
                </Card>
              ))}
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link to="/contact" className="btn-primary">
                {t('hero.cta')}
                <ArrowUpRight size={18} />
              </Link>
              <Link to="/projects" className="btn-ghost">
                {t('nav.projects')}
              </Link>
            </div>
          </Reveal>
        </div>

        {/* PHOTO */}
        <Reveal delay={200} className="mx-auto w-full max-w-[340px] lg:mx-0">
          <div className="relative">
            <div
              className="absolute -inset-4 rounded-[2rem] opacity-60 blur-2xl"
              style={{ background: 'linear-gradient(135deg, rgb(var(--accent) / .55), rgb(var(--accent-2) / .35))' }}
              aria-hidden="true"
            />
            <div className="glass group relative aspect-[3/4] overflow-hidden !rounded-[1.75rem] p-2">
              <div className="relative h-full w-full overflow-hidden rounded-[1.3rem]">
                {!photoError ? (
                  <img
                    src="/IMG_3256.png"
                    alt={t('about.photoAlt')}
                    onError={() => setPhotoError(true)}
                    className="h-full w-full object-cover object-top grayscale transition-all duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-card/[0.04] text-muted">
                    <Camera size={28} />
                    <span className="px-6 text-center font-mono text-xs">{t('about.photoAlt')}</span>
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-5 pb-5 pt-14">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/90">
                    {t('about.photoCaption')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ==================== WHAT I BUILD ==================== */}
      <section className="mx-auto max-w-6xl border-t border-line/10 px-5 py-20">
        <Reveal>
          <p className="eyebrow">01 / {t('about.title')}</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">{t('whatIBuild.title')}</h2>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-fg/70 sm:text-lg">
            {t('whatIBuild.description')}
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {build.map((b, i) => {
            const Icon = b.icon
            return (
              <Reveal key={b.title} delay={i * 100}>
                <Card className="h-full p-6">
                  <div className="flex items-center justify-between">
                    <span
                      className="grid h-11 w-11 place-items-center rounded-xl text-onaccent"
                      style={{ background: 'linear-gradient(135deg, rgb(var(--accent)), rgb(var(--accent-2)))' }}
                    >
                      <Icon size={20} />
                    </span>
                    <span className="font-mono text-xs text-muted">0{i + 1}</span>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold tracking-tight">{b.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg/70">{b.text}</p>
                </Card>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* ==================== STACK ==================== */}
      <section className="border-t border-line/10 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <p className="eyebrow">02 / {t('skills.title')}</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">{t('skills.title')}</h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-fg/70">{t('skills.description')}</p>
          </Reveal>
        </div>

        <Reveal className="mt-10 space-y-3">
          <Marquee items={rowOne} />
          <Marquee items={rowTwo} reverse />
        </Reveal>
      </section>
    </div>
  )
}
