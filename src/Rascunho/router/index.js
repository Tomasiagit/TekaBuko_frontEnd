import { createRouter, createWebHistory } from 'vue-router'

// rotas
const routes = [
  {
    path: '/',
    name: 'Dashboard',
    component: () => import('../pages/Dashboard/Analytics.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router

