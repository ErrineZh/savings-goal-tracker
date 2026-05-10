<script setup>
import { ref, computed } from 'vue'
import { useI18n } from '../i18n/index.js'
import { useSavingsStore } from '../stores/savings.js'
import { CATEGORIES, getCategoryLabel } from '../utils/categories.js'

const { t } = useI18n()
const store = useSavingsStore()

const type     = ref('income')
const amount   = ref('')
const category = ref('')
const note     = ref('')

const categoryOptions = computed(() =>
  CATEGORIES.map((key) => ({ key, label: getCategoryLabel(key, t.value) })),
)

function submit() {
  const amt = Number(amount.value)
  if (!amt || amt <= 0) return

  store.addTransaction({
    id: crypto.randomUUID(),
    type: type.value,
    amount: amt,
    category: category.value || null,
    note: note.value.trim(),
    createdAt: new Date().toISOString(),
  })

  amount.value   = ''
  category.value = ''
  note.value     = ''
}
</script>

<template>
  <article class="panel">
    <div class="panel-header">
      <div>
        <h2 class="panel-title">{{ t.transactionTitle }}</h2>
      </div>
    </div>

    <form @submit.prevent="submit">
      <div class="type-toggle" style="margin-bottom: 14px;" :aria-label="'Transaction type'">
        <label>
          <input v-model="type" type="radio" value="income" />
          <span class="type-toggle__btn">{{ t.incomeOption }}</span>
        </label>
        <label>
          <input v-model="type" type="radio" value="expense" />
          <span class="type-toggle__btn">{{ t.expenseOption }}</span>
        </label>
      </div>

      <div class="form-grid" style="margin-bottom: 14px;">
        <label>
          <span class="field-label">{{ t.amountLabel }}</span>
          <input
            v-model="amount"
            type="number" min="0.01" step="0.01" required
            :placeholder="t.amountPlaceholder"
          />
        </label>

        <label>
          <span class="field-label">{{ t.categoryLabel }}</span>
          <select v-model="category">
            <option value="">{{ t.categoryOptional }}</option>
            <option v-for="opt in categoryOptions" :key="opt.key" :value="opt.key">
              {{ opt.label }}
            </option>
          </select>
        </label>
      </div>

      <label style="margin-bottom: 16px; display: grid; gap: 6px;">
        <span class="field-label">{{ t.noteLabel }}</span>
        <input
          v-model="note"
          type="text" maxlength="40"
          :placeholder="t.notePlaceholder"
        />
      </label>

      <button class="btn-primary" type="submit" style="width: 100%;">
        {{ t.addTransaction }}
      </button>
    </form>
  </article>
</template>
