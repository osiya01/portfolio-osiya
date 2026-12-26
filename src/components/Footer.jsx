import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t } = useTranslation()
  return (
    <footer className="relative z-10 mt-24 border-t border-line/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 font-mono text-xs text-muted md:flex-row">
        <span>© {new Date().getFullYear()} Osiya Sharipova</span>
        <span>{t('footer.made')}</span>
      </div>
    </footer>
  )
}
