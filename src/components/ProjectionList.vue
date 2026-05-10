<script setup>
import { computed } from 'vue'
import { useI18n } from '../i18n/index.js'

defineProps({ embedded: Boolean })
import { useSavingsStore } from '../stores/savings.js'
import { formatMoney } from '../utils/money.js'

const { t, currentLanguage } = useI18n()
const store = useSavingsStore()

const pillText = computed(() => {
  const net = store.monthlyNet
  return store.monthlyExpense > 0
    ? t.value.monthlyNet(formatMoney(net))
    : t.value.monthlyIncome(formatMoney(net))
})

function monthLabel(date) {
  return date.toLocaleDateString(currentLanguage.value === 'zh' ? 'zh-CN' : 'en-US', {
    month: 'short',
    year: 'numeric',
  })
}
</script>

<template>
  <section :class="embedded ? 'projection-section' : 'panel projection-section'" aria-labelledby="projection-title">
    <div class="section-header">
      <h2 id="projection-title" class="section-title">{{ t.projectionTitle }}</h2>
      <span class="count-badge">{{ pillText }}</span>
    </div>

    <div v-if="store.monthlyNet <= 0" class="projection-timeline">
      <div class="empty-state">{{ t.projectionEmpty }}</div>
    </div>

    <div v-else class="projection-timeline">
      <div
        v-for="(row, i) in store.projectionRows"
        :key="i"
        class="timeline-item"
        :class="{ reached: row.reachedTarget }"
        :style="{ '--fill': `${row.fillPercent}%` }"
      >
        <div>
          <p class="timeline-month">{{ monthLabel(row.month) }}</p>
          <p class="timeline-sub">
            {{ t.projectedNet(formatMoney(row.net)) }} ·
            <span :class="row.reachedTarget ? 'is-good' : 'is-warning'">
              {{ row.reachedTarget ? t.targetReached : t.targetNotReached }}
            </span>
          </p>
        </div>
        <span class="timeline-balance">{{ formatMoney(row.balance) }}</span>
      </div>
    </div>
  </section>
</template>
