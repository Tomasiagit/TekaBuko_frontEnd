import { defineStore } from 'pinia'

export const useDashboardStore = defineStore('dashboard', {
  state: () => ({
    summaryStat: {
      registers: 100,
      products: 20,
      sells: 50,
      visits: 200
    },
    isLoadingStats: false
  }),
  actions: {
    getSummaryStat() {
      console.log('Fetching summary stats...')
    }
  }
})