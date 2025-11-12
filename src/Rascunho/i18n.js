import { createI18n } from 'vue-i18n'

// importa os ficheiros de tradução
import en from './locales/en.js'

import pt from './locales/pt.js'
// import fr from './locales/fr.yml'
// import tr from './locales/tr.yml'
// import fa from './locales/fa.yml'
// import ar from './locales/ar.yml'
// import cn from './locales/cn.yml'



const i18n = createI18n({
  legacy: false, 
  locale: 'en',  
  fallbackLocale: 'pt', 
  messages: {
    en,
    pt,
    // fr,
    // tr,
    // fa,
    // ar,
   // cn
  }
})

export default i18n
