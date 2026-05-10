import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'

function debounce(fn, ms) {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), ms)
  }
}

const STORAGE_KEY = 'savings-goal-tracker-state'

function loadSaved() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
    return {
      startingAmount: Number(saved.startingAmount || 0),
      recurringIncome: Number(saved.recurringIncome || 0),
      incomeFrequency: saved.incomeFrequency || 'monthly',
      recurringExpense: Number(saved.recurringExpense || 0),
      expenseFrequency: saved.expenseFrequency || 'monthly',
      targetAmount: Number(saved.targetAmount || 0),
      targetDate: saved.targetDate || '',
      transactions: Array.isArray(saved.transactions) ? saved.transactions : [],
    }
  } catch {
    return {
      startingAmount: 0, recurringIncome: 0, incomeFrequency: 'monthly',
      recurringExpense: 0, expenseFrequency: 'monthly',
      targetAmount: 0, targetDate: '', transactions: [],
    }
  }
}

export const useSavingsStore = defineStore('savings', () => {
  const saved = loadSaved()

  const startingAmount  = ref(saved.startingAmount)
  const recurringIncome = ref(saved.recurringIncome)
  const incomeFrequency = ref(saved.incomeFrequency)
  const recurringExpense = ref(saved.recurringExpense)
  const expenseFrequency = ref(saved.expenseFrequency)
  const targetAmount    = ref(saved.targetAmount)
  const targetDate      = ref(saved.targetDate)
  const transactions    = ref(saved.transactions)

  const persist = debounce(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      startingAmount: startingAmount.value,
      recurringIncome: recurringIncome.value,
      incomeFrequency: incomeFrequency.value,
      recurringExpense: recurringExpense.value,
      expenseFrequency: expenseFrequency.value,
      targetAmount: targetAmount.value,
      targetDate: targetDate.value,
      transactions: transactions.value,
    }))
  }, 300)

  watch(
    [startingAmount, recurringIncome, incomeFrequency, recurringExpense, expenseFrequency, targetAmount, targetDate, transactions],
    persist,
    { deep: true },
  )

  // --- Computed: income / expense / net ---

  const monthlyIncome = computed(() => {
    if (incomeFrequency.value === 'yearly') return recurringIncome.value / 12
    if (incomeFrequency.value === 'biweekly') return (recurringIncome.value * 26) / 12
    return recurringIncome.value
  })

  const monthlyExpense = computed(() => {
    if (expenseFrequency.value === 'yearly') return recurringExpense.value / 12
    if (expenseFrequency.value === 'biweekly') return (recurringExpense.value * 26) / 12
    return recurringExpense.value
  })

  const monthlyNet = computed(() => monthlyIncome.value - monthlyExpense.value)

  // --- Computed: balance + goal ---

  const currentBalance = computed(() =>
    transactions.value.reduce(
      (bal, tx) => (tx.type === 'income' ? bal + tx.amount : bal - tx.amount),
      startingAmount.value,
    ),
  )

  const daysLeft = computed(() => {
    if (!targetDate.value) return 0
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const target = new Date(`${targetDate.value}T00:00:00`)
    return Math.max(0, Math.ceil((target - today) / 86400000))
  })

  const projectionLength = computed(() => {
    if (!targetDate.value) return 12
    const today = new Date()
    const target = new Date(`${targetDate.value}T00:00:00`)
    const months =
      (target.getFullYear() - today.getFullYear()) * 12 +
      target.getMonth() - today.getMonth() + 1
    return Math.min(36, Math.max(1, months))
  })

  const hasGoal = computed(() => targetAmount.value > 0 && Boolean(targetDate.value))

  const projectedGoalBalance = computed(() =>
    hasGoal.value
      ? currentBalance.value + monthlyNet.value * projectionLength.value
      : currentBalance.value,
  )

  const spendable = computed(() =>
    hasGoal.value ? projectedGoalBalance.value - targetAmount.value : 0,
  )

  const dailyBudget = computed(() =>
    hasGoal.value && daysLeft.value > 0
      ? spendable.value / daysLeft.value
      : spendable.value,
  )

  const goalGap = computed(() =>
    hasGoal.value ? targetAmount.value - projectedGoalBalance.value : 0,
  )

  const progress = computed(() =>
    targetAmount.value > 0
      ? Math.min(100, Math.max(0, (projectedGoalBalance.value / targetAmount.value) * 100))
      : 0,
  )

  // --- Computed: projection rows ---

  const projectionRows = computed(() => {
    const rows = []
    const cursor = new Date()
    cursor.setDate(1)
    let bal = currentBalance.value

    for (let i = 0; i < projectionLength.value; i++) {
      bal += monthlyNet.value
      rows.push({
        month: new Date(cursor),
        net: monthlyNet.value,
        balance: bal,
        reachedTarget: targetAmount.value > 0 && bal >= targetAmount.value,
        fillPercent: targetAmount.value > 0
          ? Math.min(100, Math.round((bal / targetAmount.value) * 100))
          : 0,
      })
      cursor.setMonth(cursor.getMonth() + 1)
    }

    return rows
  })

  // --- Actions ---

  function addTransaction(tx) {
    transactions.value.unshift(tx)
  }

  function removeTransaction(id) {
    transactions.value = transactions.value.filter((tx) => tx.id !== id)
  }

  function resetAll() {
    startingAmount.value = 0
    recurringIncome.value = 0
    incomeFrequency.value = 'monthly'
    recurringExpense.value = 0
    expenseFrequency.value = 'monthly'
    targetAmount.value = 0
    targetDate.value = ''
    transactions.value = []
  }

  function patchSettings(patch) {
    if ('startingAmount'  in patch) startingAmount.value  = Number(patch.startingAmount  || 0)
    if ('recurringIncome' in patch) recurringIncome.value = Number(patch.recurringIncome || 0)
    if ('incomeFrequency' in patch) incomeFrequency.value = patch.incomeFrequency
    if ('recurringExpense' in patch) recurringExpense.value = Number(patch.recurringExpense || 0)
    if ('expenseFrequency' in patch) expenseFrequency.value = patch.expenseFrequency
    if ('targetAmount' in patch) targetAmount.value = Number(patch.targetAmount || 0)
    if ('targetDate'   in patch) targetDate.value   = patch.targetDate
  }

  function loadImport(data) {
    startingAmount.value  = Number(data.startingAmount || 0)
    recurringIncome.value = Number(data.recurringIncome || 0)
    incomeFrequency.value = data.incomeFrequency || 'monthly'
    recurringExpense.value = Number(data.recurringExpense || 0)
    expenseFrequency.value = data.expenseFrequency || 'monthly'
    targetAmount.value    = Number(data.targetAmount || 0)
    targetDate.value      = data.targetDate || ''
    transactions.value    = Array.isArray(data.transactions) ? data.transactions : []
  }

  return {
    // State
    startingAmount, recurringIncome, incomeFrequency,
    recurringExpense, expenseFrequency,
    targetAmount, targetDate, transactions,
    // Computed
    monthlyIncome, monthlyExpense, monthlyNet,
    currentBalance, daysLeft, projectionLength,
    hasGoal, projectedGoalBalance,
    spendable, dailyBudget, goalGap, progress,
    projectionRows,
    // Actions
    addTransaction, removeTransaction, resetAll, loadImport, patchSettings,
  }
})
