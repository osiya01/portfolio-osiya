import { useTranslation } from 'react-i18next'
import { Github, ArrowUpRight } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import Card from '../components/Card.jsx'
import ProjectPreview from '../components/ProjectPreview.jsx'

export default function Projects() {
  const { t } = useTranslation()
  const items = t('projects.items', { returnObjects: true })

  return (
    <div className="mx-auto max-w-6xl px-5 pb-8 pt-14 md:pt-20">
      <Reveal>
        <p className="eyebrow">{t('projects.subtitle')}</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">{t('projects.title')}</h1>
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {items.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 100}>
            <Card as="article" className="flex h-full flex-col p-4 sm:p-5">
              <a href={p.demo} target="_blank" rel="noreferrer" aria-label={`${t('projects.viewDemo')}: ${p.title}`}>
                <ProjectPreview url={p.demo} title={p.title} />
              </a>

              <div className="flex flex-1 flex-col px-1 pb-1 pt-5">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{p.title}</h3>
                  <span className="pt-1.5 font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
                </div>

                <p className="mt-2 text-sm leading-relaxed text-fg/70">{p.desc}</p>

                {p.tags && p.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-line/10 bg-card/[0.04] px-3 py-1 font-mono text-[11px] text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-auto flex flex-wrap gap-3 pt-6">
                  <a href={p.demo} target="_blank" rel="noreferrer" className="btn-primary !px-4 !py-2.5 !text-sm">
                    {t('projects.viewDemo')}
                    <ArrowUpRight size={16} />
                  </a>
                  <a href={p.url} target="_blank" rel="noreferrer" className="btn-ghost !px-4 !py-2.5 !text-sm">
                    <Github size={16} />
                    {t('projects.viewCode')}
                  </a>
                </div>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-8">
        <Card className="flex flex-col items-start justify-between gap-5 p-7 sm:flex-row sm:items-center">
          <p className="max-w-xl text-sm text-fg/75 sm:text-base">{t('projects.moreText')}</p>
          <a
            href="https://github.com/osiya01"
            target="_blank"
            rel="noreferrer"
            className="btn-primary shrink-0"
          >
            <Github size={18} />
            {t('projects.moreOnGithub')}
          </a>
        </Card>
      </Reveal>
    </div>
  )
}
