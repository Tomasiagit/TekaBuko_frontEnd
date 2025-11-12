import { createI18n } from 'vue-i18n'
import en from '../locates/en.json'
import pt from '../locates/pt.json'

const i18n = createI18n({
  locale: 'en', 
  fallbackLocale: 'en',
  messages: {
    en,
    pt
  }
})

export default i18n