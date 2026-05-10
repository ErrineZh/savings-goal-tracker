<script setup>
import { computed } from 'vue'
import { useI18n } from '../i18n/index.js'
import { useSavingsStore } from '../stores/savings.js'
import { formatMoney } from '../utils/money.js'

const { t } = useI18n()
const store = useSavingsStore()

const status = computed(() => {
  if (!store.hasGoal) return 'neutral'
  if (store.spendable < 0) return 'danger'
  return store.dailyBudget < 20 ? 'warning' : 'good'
})

const cardClass = computed(() => `is-${status.value}`)

const badgeLabel = computed(() => {
  if (status.value === 'good')    return 'On track'
  if (status.value === 'warning') return 'Tight'
  if (status.value === 'danger')  return 'Attention needed'
  return 'No goal set'
})

const adviceText = computed(() => {
  if (!store.hasGoal) return t.value.defaultAdvice
  if (store.spendable >= 0) {
    return store.dailyBudget > 0
      ? t.value.adviceGood(formatMoney(store.spendable), formatMoney(store.dailyBudget))
      : t.value.adviceGoalDay
  }
  return store.daysLeft > 0
    ? t.value.adviceBad(formatMoney(Math.abs(store.goalGap)), formatMoney(Math.abs(store.dailyBudget)))
    : t.value.adviceBadGoalDay(formatMoney(Math.abs(store.goalGap)))
})
</script>

<template>
  <aside class="insight-panel" aria-label="Savings advice">
    <div class="insight-card" :class="cardClass">
      <div class="insight-badge" :class="cardClass">{{ badgeLabel }}</div>

      <h2 class="insight-heading">{{ t.adviceTitle }}</h2>
      <p class="insight-text">{{ adviceText }}</p>

      <div
        class="progress-track"
        role="progressbar"
        :aria-valuenow="Math.round(store.progress)"
        aria-valuemin="0"
        aria-valuemax="100"
        :aria-label="t.progress(Math.round(store.progress))"
      >
        <div class="progress-fill" :style="{ width: `${store.progress}%` }" />
      </div>
      <div class="progress-meta">
        <span>{{ t.progress(Math.round(store.progress)) }}</span>
        <strong>{{ Math.round(store.progress) }}%</strong>
      </div>
    </div>
  </aside>
</template>
