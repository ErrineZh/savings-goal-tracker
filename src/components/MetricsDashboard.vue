<script setup>
import { computed } from 'vue'
import { useI18n } from '../i18n/index.js'
import { useSavingsStore } from '../stores/savings.js'
import { useAnimatedValue } from '../composables/useAnimatedValue.js'
import { formatMoney } from '../utils/money.js'

const { t } = useI18n()
const store = useSavingsStore()

const displayedSpendable = useAnimatedValue(computed(() => store.spendable), formatMoney)
const displayedDaily     = useAnimatedValue(computed(() => store.dailyBudget), formatMoney)
const displayedGap       = useAnimatedValue(computed(() => Math.abs(store.goalGap)), formatMoney)

const spendableClass = computed(() => store.spendable >= 0 ? 'is-good' : 'is-danger')
const dailyClass = computed(() => {
  if (!store.hasGoal) return ''
  if (store.dailyBudget < 0) return 'is-danger'
  return store.dailyBudget < 20 ? 'is-warning' : 'is-good'
})
const gapClass = computed(() => store.goalGap <= 0 ? 'is-good' : 'is-danger')

const spendableHint = computed(() => {
  if (!store.hasGoal) return t.value.calculatedAfterGoal
  return store.spendable >= 0 ? t.value.spendableHintGood : t.value.spendableHintBad
})

const goalStatusText = computed(() => {
  if (!store.hasGoal) return t.value.noGoal
  return store.spendable >= 0
    ? t.value.goalStatusGood
    : t.value.goalStatusBad(formatMoney(Math.abs(store.goalGap)))
})
</script>

<template>
  <section class="metrics-strip" aria-label="Savings goal overview">
    <div class="metric-cell">
      <p class="metric-cell__label">{{ t.spendableUntilGoal }}</p>
      <strong class="metric-cell__value" :class="spendableClass">{{ displayedSpendable }}</strong>
      <p class="metric-cell__hint">{{ spendableHint }}</p>
    </div>

    <div class="metric-cell">
      <p class="metric-cell__label">{{ t.dailyLimit }}</p>
      <strong class="metric-cell__value" :class="dailyClass">{{ displayedDaily }}</strong>
      <p class="metric-cell__hint">{{ t.daysLeft(store.hasGoal ? store.daysLeft : 0) }}</p>
    </div>

    <div class="metric-cell">
      <p class="metric-cell__label">{{ t.goalGapLabel }}</p>
      <strong class="metric-cell__value" :class="gapClass">{{ displayedGap }}</strong>
      <p class="metric-cell__hint">{{ goalStatusText }}</p>
    </div>
  </section>
</template>
