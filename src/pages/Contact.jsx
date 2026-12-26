import { useTranslation } from 'react-i18next'
import { Mail, Github, Send, Instagram, Phone, ArrowUpRight } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import Card from '../components/Card.jsx'

function IconBox({ children }) {
  return (
    <span
      className="grid h-12 w-12 place-items-center rounded-2xl text-onaccent"
      style={{ background: 'linear-gradient(135deg, rgb(var(--accent)), rgb(var(--accent-2)))' }}
    >
      {children}
    </span>
  )
}

export default function Contact() {
  const { t } = useTranslation()

  const links = [
    {
      key: 'email',
      icon: Mail,
      label: t('contact.email'),
      value: '01sharipova.osiya@gmail.com',
      href: 'mailto:01sharipova.osiya@gmail.com',
      wide: true,
    },
    {
      key: 'github',
      icon: Github,
      label: t('contact.github'),
      value: 'github.com/osiya01',
      href: 'https://github.com/osiya01',
      external: true,
    },
    {
      key: 'telegram',
      icon: Send,
      label: t('contact.telegram'),
      value: '@sharipovaosiya',
      href: 'https://t.me/sharipovaosiya',
      external: true,
    },
    {
      key: 'phone',
      icon: Phone,
      label: t('contact.phone'),
      value: '+992 98 988 1112',
      href: 'tel:+992989881112',
    },
  ]

  return (
    <div className="mx-auto max-w-6xl px-5 pb-8 pt-14 md:pt-20">
      <Reveal>
        <p className="eyebrow">{t('contact.subtitle')}</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">{t('contact.title')}</h1>
      </Reveal>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((l, i) => {
          const Icon = l.icon
          return (
            <Reveal key={l.key} delay={i * 80} className={l.wide ? 'lg:col-span-2' : ''}>
              <Card
                as="a"
                href={l.href}
                {...(l.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                className="group flex h-full flex-col justify-between gap-10 p-6"
              >
                <div className="flex items-start justify-between">
                  <IconBox>
                    <Icon size={22} />
                  </IconBox>
                  <ArrowUpRight
                    size={20}
                    className="text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                  />
                </div>
                <div>
                  <p className="eyebrow">{l.label}</p>
                  <p className="mt-2 break-all text-lg font-semibold tracking-tight sm:text-xl">{l.value}</p>
                </div>
              </Card>
            </Reveal>
          )
        })}

        <Reveal delay={links.length * 80}>
          <Card className="flex h-full cursor-default flex-col justify-between gap-10 border-dashed p-6 opacity-70">
            <IconBox>
              <Instagram size={22} />
            </IconBox>
            <div>
              <p className="eyebrow">{t('contact.instagram')}</p>
              <p className="mt-2 text-lg font-semibold italic tracking-tight sm:text-xl">
                {t('contact.instagramText')}
              </p>
            </div>
          </Card>
        </Reveal>
      </div>
    </div>
  )
}
