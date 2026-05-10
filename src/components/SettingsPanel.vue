<script setup>
import { computed } from 'vue'
import { useI18n } from '../i18n/index.js'
import { useSavingsStore } from '../stores/savings.js'

const { t } = useI18n()
const store = useSavingsStore()

function field(key) {
  return computed({
    get: () => store[key],
    set: (v) => store.patchSettings({ [key]: v }),
  })
}

const startingAmount   = field('startingAmount')
const recurringIncome  = field('recurringIncome')
const incomeFrequency  = field('incomeFrequency')
const recurringExpense = field('recurringExpense')
const expenseFrequency = field('expenseFrequency')
const targetAmount     = field('targetAmount')
const targetDate       = field('targetDate')

function confirmReset() {
  if (window.confirm(t.value.confirmClear)) store.resetAll()
}

function exportData() {
  const json = JSON.stringify({
    startingAmount: store.startingAmount,
    recurringIncome: store.recurringIncome,
    incomeFrequency: store.incomeFrequency,
    recurringExpense: store.recurringExpense,
    expenseFrequency: store.expenseFrequency,
    targetAmount: store.targetAmount,
    targetDate: store.targetDate,
    transactions: store.transactions,
  }, null, 2)

  const blob = new Blob([json], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = `savings-backup-${new Date().toISOString().slice(0, 10)}.json`
  anchor.click()
  URL.revokeObjectURL(url)
}

function onImportFile(event) {
  const file = event.target.files[0]
  if (!file) return

  const reader = new FileReader()
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result)
      if (!Array.isArray(data.transactions)) throw new Error('invalid')

      const hasData = store.transactions.length > 0 || store.startingAmount > 0
      if (hasData && !window.confirm(t.value.confirmImport)) return

      store.loadImport(data)
    } catch {
      window.alert(t.value.importError)
    }
  }
  reader.readAsText(file)
  event.target.value = ''
}
</script>

<template>
  <article class="panel">
    <div class="panel-header">
      <div>
        <h2 class="panel-title">{{ t.setupTitle }}</h2>
      </div>
      <button class="btn-ghost" type="button" @click="confirmReset">
        {{ t.clearData }}
      </button>
    </div>

    <!-- Starting balance — full width -->
    <div style="margin-bottom: 14px;">
      <label>
        <span class="field-label">{{ t.startingBalance }}</span>
        <input
          v-model.number="startingAmount"
          type="number" min="0" step="0.01"
          :placeholder="t.startingPlaceholder"
        />
      </label>
    </div>

    <!-- Income row -->
    <div class="form-grid" style="margin-bottom: 14px;">
      <label>
        <span class="field-label">{{ t.recurringIncome }}</span>
        <input
          v-model.number="recurringIncome"
          type="number" min="0" step="0.01"
          :placeholder="t.incomePlaceholder"
        />
      </label>
      <label>
        <span class="field-label">{{ t.incomeFrequency }}</span>
        <select v-model="incomeFrequency">
          <option value="monthly">{{ t.monthlyOption }}</option>
          <option value="yearly">{{ t.yearlyOption }}</option>
          <option value="biweekly">{{ t.biweeklyOption }}</option>
        </select>
      </label>
    </div>

    <!-- Expense row -->
    <div class="form-grid" style="margin-bottom: 14px;">
      <label>
        <span class="field-label">{{ t.recurringExpense }}</span>
        <input
          v-model.number="recurringExpense"
          type="number" min="0" step="0.01"
          :placeholder="t.expensePlaceholder"
        />
      </label>
      <label>
        <span class="field-label">{{ t.expenseFrequency }}</span>
        <select v-model="expenseFrequency">
          <option value="monthly">{{ t.monthlyOption }}</option>
          <option value="yearly">{{ t.yearlyOption }}</option>
          <option value="biweekly">{{ t.biweeklyOption }}</option>
        </select>
      </label>
    </div>

    <!-- Goal row -->
    <div class="form-grid" style="margin-bottom: 0;">
      <label>
        <span class="field-label">{{ t.targetSavings }}</span>
        <input
          v-model.number="targetAmount"
          type="number" min="0" step="0.01"
          :placeholder="t.targetPlaceholder"
        />
      </label>
      <label>
        <span class="field-label">{{ t.targetDate }}</span>
        <input v-model="targetDate" type="date" />
      </label>
    </div>

    <div class="data-actions">
      <button class="btn-ghost" type="button" @click="exportData">
        {{ t.exportData }}
      </button>
      <label class="btn-ghost" style="cursor: pointer;">
        {{ t.importData }}
        <input type="file" accept=".json" style="display: none;" @change="onImportFile" />
      </label>
    </div>
  </article>
</template>
