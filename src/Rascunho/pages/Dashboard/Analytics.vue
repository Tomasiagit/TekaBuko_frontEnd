<!-- <route lang="yaml">
meta:
  name: analytics-dashboard
  title: analytics
  breadcrumb:
    - dashboard
</route>

<template>
  <AnalyticsDashboard />
</template>



<style scoped></style> -->


<!-- <script setup>
import {
  Cart16Regular as BasketIcon,
  Box16Regular as BoxIcon,
  DataTrending16Regular as StatIcon,
  People16Regular as UserIcon,
} from '@vicons/fluent'
// import { storeToRefs } from 'pinia'
import { onMounted } from 'vue'
 import { useDashboardStore } from '@/stores/dashboard' 
import SummaryStatCard from '@/components/shared/SummaryStatCard.vue'
import Card from '@/components/shared/Card.vue'
import RecentOrders from '@/components/Dashboard/Ecommerce/RecentOrders.vue' 
import TrendingProducts from '@/components/Dashboard/Ecommerce/TrendingProducts.vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
// const store = useDashboardStore()
 const { summaryStat, isLoadingStats } = storeToRefs(store)

// onMounted(() => {
//   store.getSummaryStat()
// })
</script> -->

<!-- <template>
  <div>
    <div class="margin-outside flex flex-wrap pb-3">
      <SummaryStatCard
        class="w-full sm:w-1/2 md:w-1/4"
        :loading="isLoadingStats"
        :data="summaryStat.registers"
        :title="t('dashboard.registers')"
        color="#00a096"
        :icon="UserIcon"
      />
      <SummaryStatCard
        class="w-full sm:w-1/2 md:w-1/4"
        :loading="isLoadingStats"
        :data="summaryStat.products"
        :title="t('dashboard.products')"
        color="#DB0B51"
        :icon="BoxIcon"
      />
      <SummaryStatCard
        class="w-full sm:w-1/2 md:w-1/4"
        :loading="isLoadingStats"
        :data="summaryStat.sells"
        :title="t('dashboard.sells')"
        :icon="BasketIcon"
        color="#9575cd"
      />
      <SummaryStatCard
        class="w-full sm:w-1/2 md:w-1/4"
        :loading="isLoadingStats"
        :data="summaryStat.visits"
        :title="t('dashboard.visits')"
        :icon="StatIcon"
        color="#FF8000"
      />
    </div>

    <div class="flex flex-wrap margin-outside">
      <div class="w-full lg:w-1/2 px-2">
        <Card :title="t('dashboard.recentOrders')">
          <RecentOrders />
        </Card>
      </div>
      <div class="w-full lg:w-1/2 px-2">
        <Card :title="t('dashboard.trendingProducts')">
          <TrendingProducts />
        </Card>
      </div>
    </div>
  </div>
</template> -->



<template>
  <div>
    <!-- Estatísticas principais -->
    <div class="margin-outside flex flex-wrap pb-3">
      <SummaryStatCard
        class="w-full sm:w-1/2 md:w-1/4"
        :loading="false"
        :data="1250"
        title="Utilizadores"
        color="#00a096"
      />
      <SummaryStatCard
        class="w-full sm:w-1/2 md:w-1/4"
        :loading="false"
        :data="320"
        title="Produtos"
        color="#DB0B51"
      />
      <SummaryStatCard
        class="w-full sm:w-1/2 md:w-1/4"
        :loading="false"
        :data="980"
        title="Vendas"
        color="#9575cd"
      />
      <SummaryStatCard
        class="w-full sm:w-1/2 md:w-1/4"
        :loading="false"
        :data="15600"
        title="Visitas"
        color="#FF8000"
      />
    </div>

    <!-- Tabelas e listas -->
    <div class="flex flex-wrap margin-outside">
      <div class="w-full lg:w-1/2 px-2">
        <Card title="Pedidos Recentes">
          <ul>
            <li>📘 Livro A - João Silva</li>
            <li>📗 Livro B - Maria José</li>
            <li>📕 Livro C - Carlos Mendes</li>
          </ul>
        </Card>
      </div>

      <div class="w-full lg:w-1/2 px-2">
        <Card title="Produtos em Tendência">
          <ul>
            <li>⭐ Curso de Python</li>
            <li>⭐ Introdução ao Laravel</li>
            <li>⭐ Vue.js para Iniciantes</li>
          </ul>
        </Card>
      </div>
    </div>
  </div>
</template>

<script setup>
// Estes imports devem existir no teu projeto
import SummaryStatCard from '@/components/shared/SummaryStatCard.vue'
import Card from '@/components/shared/Card.vue'
</script>

<style scoped>
.margin-outside {
  margin: 1rem;
}
</style>

