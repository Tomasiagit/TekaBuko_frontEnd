import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import vuetify from './plugins/vuetify'
import { loadFonts } from './plugins/webfontloader'
import i18n from './plugins/i18n' 

loadFonts()

router.afterEach((to) => {
  const defaultTitle = 'Teka Buko'
  document.title = to.meta.title || defaultTitle
})


createApp(App)
  .use(router)
  .use(vuetify)
  .use(i18n)
  .mount('#app')