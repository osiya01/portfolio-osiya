import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import ru from './locales/ru.json'
import en from './locales/en.json'

const savedLang = localStorage.getItem('osiya-lang') || 'ru'

i18n.use(initReactI18next).init({
  resources: {
    ru: { translation: ru },
    en: { translation: en },
  },
  lng: savedLang,
  fallbackLng: 'ru',
  interpolation: { escapeValue: false },
})

document.documentElement.lang = savedLang

i18n.on('languageChanged', (lng) => {
  document.documentElement.lang = lng
})

export default i18n
