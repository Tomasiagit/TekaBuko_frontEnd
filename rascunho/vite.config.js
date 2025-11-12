// import { fileURLToPath, URL } from 'node:url'

// import { defineConfig } from 'vite'
// import vue from '@vitejs/plugin-vue'
// import vueDevTools from 'vite-plugin-vue-devtools'

// // https://vite.dev/config/
// // export default defineConfig({
// //   plugins: [
// //     vue(),
// //     vueDevTools(),
// //   ],
// //   resolve: {
// //     alias: {
// //       '@': fileURLToPath(new URL('./src', import.meta.url))
// //     },
// //   },
// // })

// export default defineConfig({
//   plugins: [
//     vue(),
//     vueDevTools(),
//     Pages({
//       // your pages are probably inside ./src/pages
//       dirs: 'src/pages',
//     }),
//   ],
// })

import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})

