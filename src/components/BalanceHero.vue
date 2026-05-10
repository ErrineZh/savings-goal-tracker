<script setup>
import { computed } from 'vue'
import { useI18n } from '../i18n/index.js'
import { useSavingsStore } from '../stores/savings.js'
import { useAnimatedValue } from '../composables/useAnimatedValue.js'
import { formatMoney } from '../utils/money.js'

const emit = defineEmits(['openCalculator'])
const { t, toggleLanguage } = useI18n()
const store = useSavingsStore()

const displayedBalance   = useAnimatedValue(computed(() => store.currentBalance), formatMoney)
const displayedSpendable = useAnimatedValue(computed(() => store.spendable), formatMoney)
const displayedDaily     = useAnimatedValue(computed(() => store.dailyBudget), formatMoney)
const displayedGap       = useAnimatedValue(computed(() => Math.abs(store.goalGap)), formatMoney)

const spendableClass = computed(() => store.spendable >= 0 ? 'hero-metric--good' : 'hero-metric--danger')
const dailyClass = computed(() => {
  if (!store.hasGoal) return ''
  if (store.dailyBudget < 0) return 'hero-metric--danger'
  return store.dailyBudget < 20 ? 'hero-metric--warning' : 'hero-metric--good'
})
const gapClass = computed(() => store.goalGap <= 0 ? 'hero-metric--good' : 'hero-metric--danger')

const spendableHint = computed(() => {
  if (!store.hasGoal) return t.value.calculatedAfterGoal
  return store.spendable >= 0 ? t.value.spendableHintGood : t.value.spendableHintBad
})
</script>

<template>
  <section class="hero-card" aria-labelledby="page-title">
    <div class="hero-actions">
      <button class="hero-icon-btn" type="button" :aria-label="t.openCalculator" @click="emit('openCalculator')">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="4" y="2" width="16" height="20" rx="2"/>
          <rect x="7" y="5" width="10" height="4" rx="1" fill="currentColor" stroke="none"/>
          <circle cx="8"  cy="13" r="1.2" fill="currentColor" stroke="none"/>
          <circle cx="12" cy="13" r="1.2" fill="currentColor" stroke="none"/>
          <circle cx="16" cy="13" r="1.2" fill="currentColor" stroke="none"/>
          <circle cx="8"  cy="18" r="1.2" fill="currentColor" stroke="none"/>
          <circle cx="12" cy="18" r="1.2" fill="currentColor" stroke="none"/>
          <circle cx="16" cy="18" r="1.2" fill="currentColor" stroke="none"/>
        </svg>
      </button>
      <button class="hero-lang-btn" type="button" @click="toggleLanguage">{{ t.toggle }}</button>
    </div>

    <p class="hero-eyebrow">Savings Goal Tracker</p>

    <p class="hero-balance-label">{{ t.currentBalance }}</p>
    <div
      id="page-title"
      class="hero-balance"
      aria-live="polite"
      aria-atomic="true"
    >
      {{ displayedBalance }}
    </div>

    <p class="hero-meta">
      {{ t.balanceHint(formatMoney(store.startingAmount), store.transactions.length) }}
    </p>

    <!-- 三个核心指标，内嵌在 hero 里 -->
    <div class="hero-metrics" aria-label="Key metrics">
      <div class="hero-metric" :class="spendableClass">
        <p class="hero-metric__label">{{ t.spendableUntilGoal }}</p>
        <div class="hero-metric__value">{{ displayedSpendable }}</div>
        <p class="hero-metric__hint">{{ spendableHint }}</p>
      </div>

      <div class="hero-metric" :class="dailyClass">
        <p class="hero-metric__label">{{ t.dailyLimit }}</p>
        <div class="hero-metric__value">{{ displayedDaily }}</div>
        <p class="hero-metric__hint">{{ t.daysLeft(store.hasGoal ? store.daysLeft : 0) }}</p>
      </div>

      <div class="hero-metric" :class="gapClass">
        <p class="hero-metric__label">{{ t.goalGapLabel }}</p>
        <div class="hero-metric__value">{{ displayedGap }}</div>
        <p class="hero-metric__hint">
          {{ store.hasGoal
            ? (store.goalGap <= 0 ? t.goalStatusGood : t.goalStatusBad(formatMoney(Math.abs(store.goalGap))))
            : t.noGoal }}
        </p>
      </div>
    </div>

    <!-- 目标进度（有目标时才显示） -->
    <template v-if="store.hasGoal">
      <div class="hero-progress">
        <div class="hero-progress-track">
          <div
            class="hero-progress-fill"
            :style="{ width: `${store.progress}%` }"
            role="progressbar"
            :aria-valuenow="Math.round(store.progress)"
            aria-valuemin="0"
            aria-valuemax="100"
          />
        </div>
        <div class="hero-progress-meta">
          <span>{{ t.progress(Math.round(store.progress)) }}</span>
          <span class="hero-progress-pct">{{ Math.round(store.progress) }}%</span>
        </div>
      </div>

      <div class="hero-goal">
        <div class="hero-goal-info">
          <span class="hero-goal-label">Target</span>
          <span class="hero-goal-value">{{ formatMoney(store.targetAmount) }}</span>
        </div>
        <div class="hero-days-badge">{{ t.daysLeft(store.daysLeft) }}</div>
      </div>
    </template>
  </section>
</template>
