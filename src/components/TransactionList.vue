<script setup>
import { useI18n } from '../i18n/index.js'

defineProps({ embedded: Boolean })
import { useSavingsStore } from '../stores/savings.js'
import { formatMoney } from '../utils/money.js'
import { getCategoryLabel } from '../utils/categories.js'

const { t } = useI18n()
const store = useSavingsStore()

function sign(tx)     { return tx.type === 'income' ? '+' : '−' }
function label(tx)    { return tx.type === 'income' ? t.value.income : t.value.spending }
function catLabel(tx) { return getCategoryLabel(tx.category, t.value) }
</script>

<template>
  <section :class="embedded ? 'history-section' : 'panel history-section'" aria-labelledby="history-title">
    <div class="section-header">
      <h2 id="history-title" class="section-title">{{ t.historyTitle }}</h2>
      <span class="count-badge">{{ t.items(store.transactions.length) }}</span>
    </div>

    <div v-if="store.transactions.length === 0" class="empty-state">
      {{ t.empty }}
    </div>

    <div v-else class="tx-list">
      <div
        v-for="tx in store.transactions"
        :key="tx.id"
        :class="['tx-item', tx.type]"
      >
        <div class="tx-lead">
          <span class="tx-dot" aria-hidden="true" />
          <div class="tx-text">
            <p class="tx-note">
              {{ tx.note || label(tx) }}
              <span v-if="tx.category" :class="['cat-pill', `cat-${tx.category}`]">
                {{ catLabel(tx) }}
              </span>
            </p>
            <p class="tx-date">{{ new Date(tx.createdAt).toLocaleString() }}</p>
          </div>
        </div>

        <span :class="['tx-amount', tx.type]">
          {{ sign(tx) }}{{ formatMoney(tx.amount) }}
        </span>

        <button class="tx-delete" type="button" @click="store.removeTransaction(tx.id)">
          {{ t.delete }}
        </button>
      </div>
    </div>
  </section>
</template>
