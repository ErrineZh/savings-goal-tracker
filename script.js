const storageKey = "savings-goal-tracker-state";
const languageKey = "savings-goal-tracker-language";

const translations = {
  en: {
    toggle: "中文",
    heroTitle: "Savings Goal Tracker",
    heroText: "Track paychecks and spending, set a savings target, and see how much you can still spend before your deadline.",
    currentBalance: "Current Balance",
    spendableUntilGoal: "Spendable Until Goal",
    dailyLimit: "Daily Spending Limit",
    goalGapLabel: "Goal Gap",
    tabSetup: "Setup",
    tabTransaction: "Add",
    setupTitle: "Basic Setup",
    clearData: "Clear Data",
    startingBalance: "Current Money",
    startingPlaceholder: "e.g. 1200",
    recurringIncome: "Regular Income",
    incomePlaceholder: "e.g. 3200",
    incomeFrequency: "Income Frequency",
    monthlyOption: "Monthly",
    yearlyOption: "Yearly",
    biweeklyOption: "Biweekly",
    targetSavings: "Target Savings",
    targetPlaceholder: "e.g. 5000",
    targetDate: "Target Date",
    saveSetup: "Save Setup",
    transactionTitle: "Add a Transaction",
    incomeOption: "Paycheck / Income",
    expenseOption: "Spending / Deduction",
    amountLabel: "Amount",
    amountPlaceholder: "e.g. 85.50",
    noteLabel: "Note",
    notePlaceholder: "paycheck, coffee, rent...",
    addTransaction: "Add Transaction",
    adviceTitle: "How To Spend From Here",
    defaultAdvice: "Set a goal and I will tell you whether your budget is flexible, tight, or needs a pause.",
    projectionTitle: "Monthly Balance Projection",
    historyTitle: "Transaction History",
    openCalculator: "Open Calculator",
    calculatorTitle: "Quick Calculator",
    calculatorClear: "Clear calculator",
    closeCalculator: "Close calculator",
    calculatorKeyboardHint: "Keyboard: numbers, +, -, *, /, Enter, Backspace, Esc.",
    calculatedAfterGoal: "Calculated after you set a goal.",
    noGoal: "No goal yet.",
    daysLeft: (days) => `${days} days left`,
    items: (count) => `${count} items`,
    balanceHint: (amount, count) => `Current money ${amount} with ${count} transactions recorded.`,
    monthlyIncome: (amount) => `${amount} / month`,
    projectionEmpty: "Add your regular income to see future monthly balances.",
    projectedIncome: (amount) => `Projected income: ${amount}`,
    targetReached: "Target reached",
    targetNotReached: "Below target",
    spendableHintGood: "This is the most you can spend before the target date.",
    goalStatusGood: "Your current balance already covers the goal.",
    adviceGood: (spendable, daily) => `At your current balance, you can still spend ${spendable} before the deadline, about ${daily} per day.`,
    adviceGoalDay: "The target date is here, so use the remaining allowance carefully today.",
    spendableHintBad: "A negative number means spending is not flexible yet.",
    goalStatusBad: (gap) => `You still need ${gap} to reach the goal.`,
    adviceBad: (gap, daily) => `Pause extra spending for now. You are ${gap} short, which means saving about ${daily} more per day.`,
    adviceBadGoalDay: (gap) => `The target date has arrived, and you are still ${gap} short.`,
    progress: (percent) => `Goal progress ${percent}%`,
    empty: "No transactions yet. Add income when you get paid, and add spending when money goes out.",
    income: "Income",
    spending: "Spending",
    delete: "Delete",
    confirmClear: "Clear all setup and transaction data?",
  },
  zh: {
    toggle: "EN",
    heroTitle: "存钱目标计算器",
    heroText: "记录工资和消费，设定一段时间后的存款目标，实时知道这期间还可以花多少钱。",
    currentBalance: "当前累计余额",
    spendableUntilGoal: "目标日前还能花",
    dailyLimit: "平均每天可花",
    goalGapLabel: "距离目标差额",
    tabSetup: "设置",
    tabTransaction: "记账",
    setupTitle: "基础设置",
    clearData: "清空数据",
    startingBalance: "当前已有金额",
    startingPlaceholder: "例如 1200",
    recurringIncome: "固定收入",
    incomePlaceholder: "例如 3200",
    incomeFrequency: "收入频率",
    monthlyOption: "月收入",
    yearlyOption: "年收入",
    biweeklyOption: "双周收入",
    targetSavings: "目标存到多少钱",
    targetPlaceholder: "例如 5000",
    targetDate: "目标日期",
    saveSetup: "保存设置",
    transactionTitle: "新增一笔记录",
    incomeOption: "发工资 / 收入",
    expenseOption: "消费 / 扣除",
    amountLabel: "金额",
    amountPlaceholder: "例如 85.50",
    noteLabel: "备注",
    notePlaceholder: "工资、奶茶、房租...",
    addTransaction: "加入流水",
    adviceTitle: "这段时间怎么花",
    defaultAdvice: "设置目标后，我会告诉你现在是宽松、刚好，还是需要收紧。",
    projectionTitle: "每月累计预测",
    historyTitle: "流水记录",
    openCalculator: "打开计算器",
    calculatorTitle: "快速计算器",
    calculatorClear: "清空计算器",
    closeCalculator: "关闭计算器",
    calculatorKeyboardHint: "键盘：数字、+、-、*、/、Enter、Backspace、Esc。",
    calculatedAfterGoal: "目标设置后自动计算。",
    noGoal: "还没有目标。",
    daysLeft: (days) => `还剩 ${days} 天`,
    items: (count) => `${count} 笔`,
    balanceHint: (amount, count) => `当前已有金额 ${amount}，已记录 ${count} 笔流水。`,
    monthlyIncome: (amount) => `${amount} / 月`,
    projectionEmpty: "添加固定收入后，就能看到未来每个月的累计金额。",
    projectedIncome: (amount) => `预计收入：${amount}`,
    targetReached: "已达到目标",
    targetNotReached: "低于目标",
    spendableHintGood: "这就是到目标日前最多还能花的钱。",
    goalStatusGood: "当前余额已经覆盖目标。",
    adviceGood: (spendable, daily) => `按现在的余额，到目标日前你还能花 ${spendable}，平均每天约 ${daily}。`,
    adviceGoalDay: "已经到目标日了，今天就按剩余额度收尾。",
    spendableHintBad: "负数代表目前还不能自由花，需要先补上差额。",
    goalStatusBad: (gap) => `还差 ${gap} 才到目标。`,
    adviceBad: (gap, daily) => `先别放飞消费。距离目标还差 ${gap}，平均每天需要多存 ${daily}。`,
    adviceBadGoalDay: (gap) => `目标日已经到了，目前还差 ${gap}。`,
    progress: (percent) => `目标进度 ${percent}%`,
    empty: "还没有流水。发工资就加收入，花钱就加消费。",
    income: "收入",
    spending: "消费",
    delete: "删除",
    confirmClear: "确定要清空所有设置和流水吗？",
  },
};

const elements = {
  currentBalance: document.querySelector("#currentBalance"),
  balanceHint: document.querySelector("#balanceHint"),
  spendableAmount: document.querySelector("#spendableAmount"),
  spendableHint: document.querySelector("#spendableHint"),
  dailyBudget: document.querySelector("#dailyBudget"),
  daysLeft: document.querySelector("#daysLeft"),
  goalGap: document.querySelector("#goalGap"),
  goalStatus: document.querySelector("#goalStatus"),
  startingAmount: document.querySelector("#startingAmount"),
  recurringIncome: document.querySelector("#recurringIncome"),
  incomeFrequency: document.querySelector("#incomeFrequency"),
  targetAmount: document.querySelector("#targetAmount"),
  targetDate: document.querySelector("#targetDate"),
  settingsForm: document.querySelector("#settingsForm"),
  transactionForm: document.querySelector("#transactionForm"),
  transactionAmount: document.querySelector("#transactionAmount"),
  transactionNote: document.querySelector("#transactionNote"),
  transactionList: document.querySelector("#transactionList"),
  transactionCount: document.querySelector("#transactionCount"),
  adviceText: document.querySelector("#adviceText"),
  progressBar: document.querySelector("#progressBar"),
  progressText: document.querySelector("#progressText"),
  resetButton: document.querySelector("#resetButton"),
  languageToggle: document.querySelector("#languageToggle"),
  monthlyIncomePill: document.querySelector("#monthlyIncomePill"),
  projectionList: document.querySelector("#projectionList"),
  calculatorDisplay: document.querySelector("#calculatorDisplay"),
  calculator: document.querySelector(".calculator"),
  calculatorOverlay: document.querySelector("#calculatorOverlay"),
  calculatorLaunch: document.querySelector("#calculatorLaunch"),
  calculatorClose: document.querySelector("#calculatorClose"),
  insightPanel: document.querySelector(".insight-panel"),
};

const state = loadState();
let currentLanguage = localStorage.getItem(languageKey) || "en";
const calculatorState = {
  displayValue: "0",
  firstOperand: null,
  operator: null,
  waitingForSecondOperand: false,
};
const prevValues = {};

function t() {
  return translations[currentLanguage];
}

// --- Utilities ---

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

function animateTo(element, endValue, formatter, key) {
  const from = prevValues[key] ?? endValue;
  prevValues[key] = endValue;

  if (from === endValue) {
    element.textContent = formatter(endValue);
    return;
  }

  const duration = 350;
  const start = performance.now();

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const ease = 1 - (1 - progress) ** 3;
    element.textContent = formatter(from + (endValue - from) * ease);
    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

// --- State ---

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");

    return {
      startingAmount: Number(saved.startingAmount || 0),
      recurringIncome: Number(saved.recurringIncome || 0),
      incomeFrequency: saved.incomeFrequency || "monthly",
      targetAmount: Number(saved.targetAmount || 0),
      targetDate: saved.targetDate || "",
      transactions: Array.isArray(saved.transactions) ? saved.transactions : [],
    };
  } catch {
    return {
      startingAmount: 0,
      recurringIncome: 0,
      incomeFrequency: "monthly",
      targetAmount: 0,
      targetDate: "",
      transactions: [],
    };
  }
}

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

// --- Formatting ---

function formatMoney(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

function formatCalculatorValue(value) {
  if (!Number.isFinite(value)) return "Error";

  const rounded = Number(value.toPrecision(12));
  return String(rounded).length > 14 ? rounded.toExponential(6) : String(rounded);
}

// --- Calculator ---

function updateCalculatorDisplay() {
  elements.calculatorDisplay.textContent = calculatorState.displayValue;
}

function resetCalculator() {
  calculatorState.displayValue = "0";
  calculatorState.firstOperand = null;
  calculatorState.operator = null;
  calculatorState.waitingForSecondOperand = false;
  updateCalculatorDisplay();
}

function inputCalculatorDigit(digit) {
  if (calculatorState.displayValue === "Error") resetCalculator();

  if (calculatorState.waitingForSecondOperand) {
    calculatorState.displayValue = digit;
    calculatorState.waitingForSecondOperand = false;
  } else {
    calculatorState.displayValue = calculatorState.displayValue === "0"
      ? digit
      : `${calculatorState.displayValue}${digit}`;
  }

  updateCalculatorDisplay();
}

function inputCalculatorDecimal() {
  if (calculatorState.displayValue === "Error") resetCalculator();

  if (calculatorState.waitingForSecondOperand) {
    calculatorState.displayValue = "0.";
    calculatorState.waitingForSecondOperand = false;
  } else if (!calculatorState.displayValue.includes(".")) {
    calculatorState.displayValue = `${calculatorState.displayValue}.`;
  }

  updateCalculatorDisplay();
}

function calculate(firstValue, secondValue, operator) {
  if (operator === "add") return firstValue + secondValue;
  if (operator === "subtract") return firstValue - secondValue;
  if (operator === "multiply") return firstValue * secondValue;
  if (operator === "divide") return secondValue === 0 ? NaN : firstValue / secondValue;
  return secondValue;
}

function chooseCalculatorOperator(nextOperator) {
  const inputValue = Number(calculatorState.displayValue);

  if (calculatorState.operator && calculatorState.waitingForSecondOperand) {
    calculatorState.operator = nextOperator;
    return;
  }

  if (calculatorState.firstOperand === null) {
    calculatorState.firstOperand = inputValue;
  } else if (calculatorState.operator) {
    const result = calculate(calculatorState.firstOperand, inputValue, calculatorState.operator);
    calculatorState.displayValue = formatCalculatorValue(result);
    calculatorState.firstOperand = Number.isFinite(result) ? result : null;
  }

  calculatorState.operator = nextOperator;
  calculatorState.waitingForSecondOperand = true;
  updateCalculatorDisplay();
}

function finishCalculatorCalculation() {
  if (!calculatorState.operator || calculatorState.firstOperand === null) return;

  const secondOperand = Number(calculatorState.displayValue);
  const result = calculate(calculatorState.firstOperand, secondOperand, calculatorState.operator);

  calculatorState.displayValue = formatCalculatorValue(result);
  calculatorState.firstOperand = null;
  calculatorState.operator = null;
  calculatorState.waitingForSecondOperand = false;
  updateCalculatorDisplay();
}

function backspaceCalculator() {
  if (calculatorState.waitingForSecondOperand || calculatorState.displayValue === "Error") {
    calculatorState.displayValue = "0";
  } else {
    calculatorState.displayValue = calculatorState.displayValue.length > 1
      ? calculatorState.displayValue.slice(0, -1)
      : "0";
  }

  updateCalculatorDisplay();
}

function toggleCalculatorSign() {
  if (calculatorState.displayValue === "0" || calculatorState.displayValue === "Error") return;

  calculatorState.displayValue = calculatorState.displayValue.startsWith("-")
    ? calculatorState.displayValue.slice(1)
    : `-${calculatorState.displayValue}`;
  updateCalculatorDisplay();
}

function openCalculator() {
  elements.calculatorOverlay.hidden = false;
  elements.calculatorLaunch.setAttribute("aria-expanded", "true");
  elements.calculator.focus();
}

function closeCalculator() {
  elements.calculatorOverlay.hidden = true;
  elements.calculatorLaunch.setAttribute("aria-expanded", "false");
  elements.calculatorLaunch.focus();
}

function handleCalculatorKeydown(event) {
  if (elements.calculatorOverlay.hidden) return;

  const key = event.key;

  if (/^[0-9]$/.test(key)) {
    event.preventDefault();
    inputCalculatorDigit(key);
    return;
  }

  if (key === ".") {
    event.preventDefault();
    inputCalculatorDecimal();
    return;
  }

  const operatorKeys = {
    "+": "add",
    "-": "subtract",
    "*": "multiply",
    x: "multiply",
    X: "multiply",
    "/": "divide",
  };

  if (operatorKeys[key]) {
    event.preventDefault();
    chooseCalculatorOperator(operatorKeys[key]);
    return;
  }

  if (key === "Enter" || key === "=") {
    event.preventDefault();
    finishCalculatorCalculation();
    return;
  }

  if (key === "Backspace") {
    event.preventDefault();
    backspaceCalculator();
    return;
  }

  if (key === "Escape") {
    event.preventDefault();
    closeCalculator();
    return;
  }

  if (key.toLowerCase() === "c") {
    event.preventDefault();
    resetCalculator();
  }
}

// --- Calculations ---

function getMonthlyIncome() {
  if (state.incomeFrequency === "yearly") return state.recurringIncome / 12;
  if (state.incomeFrequency === "biweekly") return (state.recurringIncome * 26) / 12;
  return state.recurringIncome;
}

function getCurrentBalance() {
  return state.transactions.reduce((balance, transaction) => {
    return transaction.type === "income"
      ? balance + transaction.amount
      : balance - transaction.amount;
  }, state.startingAmount);
}

function getDaysLeft() {
  if (!state.targetDate) return 0;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const target = new Date(`${state.targetDate}T00:00:00`);
  const diff = target.getTime() - today.getTime();

  return Math.max(0, Math.ceil(diff / 86400000));
}

function getProjectionLength() {
  if (!state.targetDate) return 12;

  const today = new Date();
  const target = new Date(`${state.targetDate}T00:00:00`);
  const months = (target.getFullYear() - today.getFullYear()) * 12
    + target.getMonth()
    - today.getMonth()
    + 1;

  return Math.min(36, Math.max(1, months));
}

function getGoalNumbers() {
  const balance = getCurrentBalance();
  const target = state.targetAmount;
  const hasGoal = target > 0 && Boolean(state.targetDate);
  const daysLeft = getDaysLeft();
  const projectedGoalBalance = hasGoal ? balance + getMonthlyIncome() * getProjectionLength() : balance;
  const spendable = hasGoal ? projectedGoalBalance - target : 0;
  const dailyBudget = hasGoal && daysLeft > 0 ? spendable / daysLeft : spendable;
  const gap = hasGoal ? target - projectedGoalBalance : 0;
  const progress = target > 0 ? Math.min(100, Math.max(0, (projectedGoalBalance / target) * 100)) : 0;

  return { balance, target, hasGoal, daysLeft, spendable, dailyBudget, gap, progress };
}

function getProjectionRows() {
  const monthlyIncome = getMonthlyIncome();
  const rows = [];
  const cursor = new Date();
  let projectedBalance = getCurrentBalance();

  cursor.setDate(1);

  for (let index = 0; index < getProjectionLength(); index += 1) {
    projectedBalance += monthlyIncome;
    rows.push({
      month: new Date(cursor),
      income: monthlyIncome,
      balance: projectedBalance,
      reachedTarget: state.targetAmount > 0 && projectedBalance >= state.targetAmount,
    });
    cursor.setMonth(cursor.getMonth() + 1);
  }

  return rows;
}

// --- Render ---

function render() {
  const numbers = getGoalNumbers();

  animateTo(elements.currentBalance, numbers.balance, formatMoney, "balance");
  animateTo(elements.spendableAmount, numbers.spendable, formatMoney, "spendable");
  animateTo(elements.dailyBudget, numbers.dailyBudget, formatMoney, "dailyBudget");
  animateTo(elements.goalGap, Math.abs(numbers.gap), formatMoney, "goalGap");

  elements.balanceHint.textContent = t().balanceHint(formatMoney(state.startingAmount), state.transactions.length);

  elements.startingAmount.value = state.startingAmount || "";
  elements.recurringIncome.value = state.recurringIncome || "";
  elements.incomeFrequency.value = state.incomeFrequency;
  elements.targetAmount.value = state.targetAmount || "";
  elements.targetDate.value = state.targetDate;

  renderGoal(numbers);
  renderProjection();
  renderTransactions();
  saveState();
}

function renderGoal(numbers) {
  elements.daysLeft.textContent = t().daysLeft(numbers.hasGoal ? numbers.daysLeft : 0);
  elements.progressBar.style.width = `${numbers.progress}%`;
  elements.progressText.textContent = t().progress(Math.round(numbers.progress));

  elements.spendableAmount.className = "";
  elements.dailyBudget.className = "";
  elements.goalGap.className = "";
  elements.insightPanel.classList.remove("is-good", "is-warning", "is-danger");

  if (!numbers.hasGoal) {
    elements.spendableHint.textContent = t().calculatedAfterGoal;
    elements.goalStatus.textContent = t().noGoal;
    elements.adviceText.textContent = t().defaultAdvice;
    return;
  }

  if (numbers.spendable >= 0) {
    const isComfortable = numbers.dailyBudget >= 20;
    elements.spendableAmount.classList.add("is-good");
    elements.dailyBudget.classList.add(isComfortable ? "is-good" : "is-warning");
    elements.goalGap.classList.add("is-good");
    elements.insightPanel.classList.add(isComfortable ? "is-good" : "is-warning");
    elements.spendableHint.textContent = t().spendableHintGood;
    elements.goalStatus.textContent = t().goalStatusGood;
    elements.adviceText.textContent = numbers.dailyBudget > 0
      ? t().adviceGood(formatMoney(numbers.spendable), formatMoney(numbers.dailyBudget))
      : t().adviceGoalDay;
  } else {
    elements.spendableAmount.classList.add("is-danger");
    elements.dailyBudget.classList.add("is-danger");
    elements.goalGap.classList.add("is-danger");
    elements.insightPanel.classList.add("is-danger");
    elements.spendableHint.textContent = t().spendableHintBad;
    elements.goalStatus.textContent = t().goalStatusBad(formatMoney(Math.abs(numbers.gap)));
    elements.adviceText.textContent = numbers.daysLeft > 0
      ? t().adviceBad(formatMoney(Math.abs(numbers.gap)), formatMoney(Math.abs(numbers.dailyBudget)))
      : t().adviceBadGoalDay(formatMoney(Math.abs(numbers.gap)));
  }
}

function renderProjection() {
  const monthlyIncome = getMonthlyIncome();
  elements.monthlyIncomePill.textContent = t().monthlyIncome(formatMoney(monthlyIncome));

  if (monthlyIncome <= 0) {
    elements.projectionList.innerHTML = `<div class="empty-state">${t().projectionEmpty}</div>`;
    return;
  }

  const target = state.targetAmount;
  elements.projectionList.innerHTML = getProjectionRows().map((row) => {
    const monthLabel = row.month.toLocaleDateString(currentLanguage === "zh" ? "zh-CN" : "en-US", {
      month: "long",
      year: "numeric",
    });
    const status = row.reachedTarget ? t().targetReached : t().targetNotReached;
    const fillPercent = target > 0 ? Math.min(100, Math.round((row.balance / target) * 100)) : 0;
    const statusClass = row.reachedTarget ? "is-good" : "is-warning";

    return `
      <div class="projection-item${row.reachedTarget ? " target-reached" : ""}" style="--fill: ${fillPercent}%">
        <div>
          <p>${escapeHtml(monthLabel)}</p>
          <small>${escapeHtml(t().projectedIncome(formatMoney(row.income)))} · <span class="${statusClass}">${escapeHtml(status)}</span></small>
        </div>
        <strong>${formatMoney(row.balance)}</strong>
      </div>
    `;
  }).join("");
}

function renderTransactions() {
  elements.transactionCount.textContent = t().items(state.transactions.length);

  if (state.transactions.length === 0) {
    elements.transactionList.innerHTML = `<div class="empty-state">${t().empty}</div>`;
    return;
  }

  elements.transactionList.innerHTML = state.transactions.map((transaction) => {
    const sign = transaction.type === "income" ? "+" : "-";
    const typeLabel = transaction.type === "income" ? t().income : t().spending;
    const note = escapeHtml(transaction.note || typeLabel);

    return `
      <div class="transaction-item">
        <div>
          <p class="transaction-note">${note}</p>
          <p class="transaction-date">${new Date(transaction.createdAt).toLocaleString()}</p>
        </div>
        <span class="transaction-amount ${transaction.type}">
          ${sign}${formatMoney(transaction.amount)}
        </span>
        <button class="delete-button" type="button" data-id="${escapeHtml(transaction.id)}">${t().delete}</button>
      </div>
    `;
  }).join("");
}

// --- Event Listeners ---

elements.settingsForm.addEventListener("submit", (event) => {
  event.preventDefault();

  state.startingAmount = Number(elements.startingAmount.value || 0);
  state.recurringIncome = Number(elements.recurringIncome.value || 0);
  state.incomeFrequency = elements.incomeFrequency.value;
  state.targetAmount = Number(elements.targetAmount.value || 0);
  state.targetDate = elements.targetDate.value;

  render();
});

elements.transactionForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(elements.transactionForm);
  const amount = Number(elements.transactionAmount.value);

  if (!amount || amount <= 0) return;

  state.transactions.unshift({
    id: crypto.randomUUID(),
    type: formData.get("type"),
    amount,
    note: elements.transactionNote.value.trim(),
    createdAt: new Date().toISOString(),
  });

  elements.transactionAmount.value = "";
  elements.transactionNote.value = "";
  render();
});

elements.transactionList.addEventListener("click", (event) => {
  const button = event.target.closest(".delete-button");
  if (!button) return;

  state.transactions = state.transactions.filter((transaction) => transaction.id !== button.dataset.id);
  render();
});

elements.calculator.addEventListener("click", (event) => {
  const button = event.target.closest(".calculator-key");
  if (!button) return;

  if (button.dataset.calcDigit) {
    inputCalculatorDigit(button.dataset.calcDigit);
    return;
  }

  if (button.dataset.calcDecimal) {
    inputCalculatorDecimal();
    return;
  }

  if (button.dataset.calcOperator) {
    chooseCalculatorOperator(button.dataset.calcOperator);
    return;
  }

  if (button.dataset.calcAction === "clear") resetCalculator();
  if (button.dataset.calcAction === "backspace") backspaceCalculator();
  if (button.dataset.calcAction === "toggle-sign") toggleCalculatorSign();
  if (button.dataset.calcAction === "equals") finishCalculatorCalculation();
});

elements.calculatorLaunch.setAttribute("aria-expanded", "false");
elements.calculatorLaunch.setAttribute("aria-controls", "calculatorOverlay");

elements.calculatorLaunch.addEventListener("click", openCalculator);
elements.calculatorClose.addEventListener("click", closeCalculator);
document.addEventListener("keydown", handleCalculatorKeydown);

elements.calculatorOverlay.addEventListener("click", (event) => {
  if (event.target === elements.calculatorOverlay) closeCalculator();
});

elements.resetButton.addEventListener("click", () => {
  const confirmed = window.confirm(t().confirmClear);
  if (!confirmed) return;

  state.startingAmount = 0;
  state.recurringIncome = 0;
  state.incomeFrequency = "monthly";
  state.targetAmount = 0;
  state.targetDate = "";
  state.transactions = [];
  render();
});

// Auto-save settings on input change (debounced 600ms)
const debouncedSettingsSave = debounce(() => {
  state.startingAmount = Number(elements.startingAmount.value || 0);
  state.recurringIncome = Number(elements.recurringIncome.value || 0);
  state.incomeFrequency = elements.incomeFrequency.value;
  state.targetAmount = Number(elements.targetAmount.value || 0);
  state.targetDate = elements.targetDate.value;
  render();
}, 600);

["startingAmount", "recurringIncome", "targetAmount"].forEach((id) => {
  elements[id].addEventListener("input", debouncedSettingsSave);
});
elements.incomeFrequency.addEventListener("change", debouncedSettingsSave);
elements.targetDate.addEventListener("change", debouncedSettingsSave);

// --- Mobile Tabs ---

function initTabs() {
  const tabBtns = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".stack [data-tab-panel]");

  panels[0]?.classList.add("is-active");

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabBtns.forEach((b) => b.classList.remove("is-active"));
      panels.forEach((p) => p.classList.remove("is-active"));
      btn.classList.add("is-active");
      document.querySelector(`.stack [data-tab-panel="${btn.dataset.tab}"]`)?.classList.add("is-active");
    });
  });
}

// --- i18n ---

function applyLanguage() {
  document.documentElement.lang = currentLanguage === "zh" ? "zh-CN" : "en";
  elements.languageToggle.textContent = t().toggle;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t()[node.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.placeholder = t()[node.dataset.i18nPlaceholder];
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((node) => {
    node.setAttribute("aria-label", t()[node.dataset.i18nAriaLabel]);
  });
  render();
}

elements.languageToggle.addEventListener("click", () => {
  currentLanguage = currentLanguage === "en" ? "zh" : "en";
  localStorage.setItem(languageKey, currentLanguage);
  applyLanguage();
});

initTabs();
applyLanguage();
