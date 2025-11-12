<!-- <!-- <script setup lang="ts">

import type { SummaryStatDto } from '~/models/SummaryStat'

interface Props {
  title: string
  icon: any
  data: SummaryStatDto
  loading: boolean
  color?: string
}

const props = withDefaults(defineProps<Props>(), {
  color: 'var(--primary-color)',
  loading: true,
})
const element = ref()
</script> -->

<!-- <template>
  <div class="p-2 dashboard-card" v-bind="props">
    <Card no-shadow>
      <div class="inner flex flex-col">
        <div class="head flex justify-between items-center">
          <NIcon class="icon opacity-80" :color="color" :component="icon" />
          <span v-if="!loading && data && data.progress">
            <n-badge :value="`${data.progress}%`" :type="data.progress && data.progress > 0 ? 'success' : 'warning'" />
          </span>
        </div>
        <section>
          <div class="flex flex-column items-center justify-between">
            <div class="w-25 overflow-hidden">

              <h3 ref="element" class="text-gray-700 dark:text-gray-200 value">
                <n-number-animation v-if="data" ref="numberAnimationInstRef" :from="0" :to="data.count" />
              </h3>
              <h4 class="title text-gray-600 dark:text-gray-200">
                {{ title }}
              </h4>
            </div>
            <Sparkline v-if="!loading && data && data.progressFlow" :data="data.progressFlow" :color="color" />
          </div>
        </section>
      </div>
    </Card>
  </div>
</template>

<style lang="scss">
.dashboard-card {
  .inner {
    .icon {
      font-size: 1.7rem;
      font-weight: bold;
    }

    .value {
      font-size: 1.7rem;
      font-weight: 500;
      margin-top: 7px;
    }

    .title {
      font-size: 0.9rem;
      margin-top: -5px;
    }
  }
}
</style> -->

<template>
  <div class="summary-card">
    <div class="header">
      <div class="icon" :style="{ backgroundColor: color }"></div>
    </div>

    <div class="content">
      <h3 class="value">{{ data }}</h3>
      <p class="title">{{ title }}</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  data: [String, Number],
  color: {
    type: String,
    default: '#00a096'
  },
  loading: {
    type: Boolean,
    default: false
  }
})
</script>

<style scoped>
.summary-card {
  background: #fff;
  border-radius: 10px;
  padding: 1rem;
  box-shadow: 0 2px 6px rgba(0,0,0,0.1);
  text-align: center;
  flex: 1;
  margin: 0.5rem;
  min-width: 200px;
}

.header {
  display: flex;
  justify-content: center;
  margin-bottom: 0.5rem;
}

.icon {
  width: 35px;
  height: 35px;
  border-radius: 50%;
}

.value {
  font-size: 1.5rem;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.title {
  color: #666;
  font-size: 0.9rem;
  margin: 0.25rem 0 0;
}
</style>

