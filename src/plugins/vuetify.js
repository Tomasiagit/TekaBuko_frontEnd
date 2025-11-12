// src/plugins/vuetify.js
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import { md3 } from 'vuetify/blueprints'

// ✅ Import e uso correto dos ícones
import { aliases, mdi } from 'vuetify/iconsets/mdi'

const myCustomTheme = {
  dark: false,
  colors: {
    primary: '#ffffffff',
    secondary: '#FB8C00',
    accent: '#e6dacafa',
    error: '#FF5252',
    info: '#2196F3',
    success: '#4CAF50',
    warning: '#b76d12ff',
    footer: '#fffae6ff',
    appbar: '#ffffffff',
    drawer: '#fbfafaff',  
    black: '#000000ff',
    cobaia: '#fdfdfdff',
  },
}

export default createVuetify({
  blueprint: md3,
  theme: {
    defaultTheme: 'myCustomTheme',
    themes: {
      myCustomTheme,
    },
  },
  // 👇 Aqui é onde você realmente usa os ícones
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: { mdi },
  },
})
