import { useTranslation } from 'react-i18next'
import { FileText, ArrowUpRight } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import Card from '../components/Card.jsx'

const certificates = [
  { title: 'Kavsar', file: '/kavsar.pdf' },
  { title: 'Alif', file: '/alif.pdf' },
  { title: 'Loyalty Program Certificate', file: '/loyaltyprogramcert.pdf' },
  { title: "HB Hack Day '26 — Certificate of Participation", file: '/hbhack.pdf' },
]

export default function Achievements() {
  const { t } = useTranslation()

  return (
    <div className="mx-auto max-w-6xl px-5 pb-8 pt-14 md:pt-20">
      <Reveal>
        <p className="eyebrow">{t('achievements.subtitle')}</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">{t('achievements.title')}</h1>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((item, i) => (
          <Reveal key={item.file} delay={(i % 3) * 90}>
            <Card
              as="a"
              href={item.file}
              target="_blank"
              rel="noreferrer"
              className="group flex h-full flex-col p-4"
            >
              <div className="relative flex aspect-[4/3] flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-line/10 bg-card/[0.03]">
                <div
                  className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 120%, rgb(var(--accent) / .28), transparent 65%)',
                  }}
                />
                <FileText
                  size={44}
                  strokeWidth={1.4}
                  className="relative text-muted transition-all duration-300 group-hover:scale-110 group-hover:text-accent"
                />
                <span className="relative rounded-full border border-line/10 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.2em] text-muted">
                  PDF
                </span>
              </div>

              <h3 className="mt-5 text-lg font-semibold leading-snug tracking-tight">{item.title}</h3>

              <span className="mt-5 inline-flex items-center justify-between rounded-xl border border-line/15 px-4 py-3 text-sm font-medium transition-colors group-hover:border-accent/60 group-hover:bg-accent group-hover:text-onaccent">
                Tap to open
                <ArrowUpRight size={16} />
              </span>
            </Card>
          </Reveal>
        ))}
      </div>
    </div>
  )
}
