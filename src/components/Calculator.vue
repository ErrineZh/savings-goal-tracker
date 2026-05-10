<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useI18n } from '../i18n/index.js'
import { formatCalculatorValue } from '../utils/money.js'

const emit = defineEmits(['close'])
const { t } = useI18n()

const display         = ref('0')
const firstOperand    = ref(null)
const operator        = ref(null)
const waitingForNext  = ref(false)

function inputDigit(digit) {
  if (display.value === 'Error') clear()
  if (waitingForNext.value) {
    display.value = digit
    waitingForNext.value = false
  } else {
    display.value = display.value === '0' ? digit : display.value + digit
  }
}

function inputDecimal() {
  if (display.value === 'Error') clear()
  if (waitingForNext.value) { display.value = '0.'; waitingForNext.value = false; return }
  if (!display.value.includes('.')) display.value += '.'
}

function applyOperator(op) {
  const value = Number(display.value)
  if (operator.value && waitingForNext.value) { operator.value = op; return }
  if (firstOperand.value === null) {
    firstOperand.value = value
  } else if (operator.value) {
    const result = compute(firstOperand.value, value, operator.value)
    display.value = formatCalculatorValue(result)
    firstOperand.value = Number.isFinite(result) ? result : null
  }
  operator.value = op
  waitingForNext.value = true
}

function compute(a, b, op) {
  if (op === 'add')      return a + b
  if (op === 'subtract') return a - b
  if (op === 'multiply') return a * b
  if (op === 'divide')   return b === 0 ? NaN : a / b
  return b
}

function equals() {
  if (!operator.value || firstOperand.value === null) return
  const b = Number(display.value)
  const result = compute(firstOperand.value, b, operator.value)
  display.value = formatCalculatorValue(result)
  firstOperand.value = null
  operator.value = null
  waitingForNext.value = false
}

function clear() {
  display.value = '0'
  firstOperand.value = null
  operator.value = null
  waitingForNext.value = false
}

function backspace() {
  if (waitingForNext.value || display.value === 'Error') { display.value = '0'; return }
  display.value = display.value.length > 1 ? display.value.slice(0, -1) : '0'
}

function toggleSign() {
  if (display.value === '0' || display.value === 'Error') return
  display.value = display.value.startsWith('-') ? display.value.slice(1) : `-${display.value}`
}

const OPERATOR_KEYS = { '+': 'add', '-': 'subtract', '*': 'multiply', x: 'multiply', X: 'multiply', '/': 'divide' }

function onKeydown(e) {
  if (/^[0-9]$/.test(e.key))    { e.preventDefault(); inputDigit(e.key); return }
  if (e.key === '.')             { e.preventDefault(); inputDecimal(); return }
  if (OPERATOR_KEYS[e.key])     { e.preventDefault(); applyOperator(OPERATOR_KEYS[e.key]); return }
  if (e.key === 'Enter' || e.key === '=') { e.preventDefault(); equals(); return }
  if (e.key === 'Backspace')    { e.preventDefault(); backspace(); return }
  if (e.key === 'Escape')       { e.preventDefault(); emit('close'); return }
  if (e.key.toLowerCase() === 'c') { e.preventDefault(); clear() }
}

onMounted(() => document.addEventListener('keydown', onKeydown))
onUnmounted(() => document.removeEventListener('keydown', onKeydown))
</script>

<template>
  <Teleport to="body">
    <div
      class="calculator-overlay"
      role="dialog"
      aria-modal="true"
      :aria-label="t.calculatorTitle"
      @click.self="emit('close')"
    >
      <div class="calculator" tabindex="-1">
        <div class="calculator-heading">
          <div>
            <p class="calc-label">{{ t.calculatorTitle }}</p>
          </div>
          <button class="calculator-close" type="button" :aria-label="t.closeCalculator" @click="emit('close')">
            &#x2715;
          </button>
        </div>

        <output class="calculator-display" aria-live="polite">{{ display }}</output>

        <div class="calculator-grid">
          <button class="calculator-key utility" type="button" @click="clear">C</button>
          <button class="calculator-key utility" type="button" @click="backspace">&#9003;</button>
          <button class="calculator-key utility" type="button" @click="toggleSign">+/-</button>
          <button class="calculator-key operator" type="button" @click="applyOperator('divide')">&divide;</button>

          <button class="calculator-key" type="button" @click="inputDigit('7')">7</button>
          <button class="calculator-key" type="button" @click="inputDigit('8')">8</button>
          <button class="calculator-key" type="button" @click="inputDigit('9')">9</button>
          <button class="calculator-key operator" type="button" @click="applyOperator('multiply')">&times;</button>

          <button class="calculator-key" type="button" @click="inputDigit('4')">4</button>
          <button class="calculator-key" type="button" @click="inputDigit('5')">5</button>
          <button class="calculator-key" type="button" @click="inputDigit('6')">6</button>
          <button class="calculator-key operator" type="button" @click="applyOperator('subtract')">&minus;</button>

          <button class="calculator-key" type="button" @click="inputDigit('1')">1</button>
          <button class="calculator-key" type="button" @click="inputDigit('2')">2</button>
          <button class="calculator-key" type="button" @click="inputDigit('3')">3</button>
          <button class="calculator-key operator" type="button" @click="applyOperator('add')">+</button>

          <button class="calculator-key zero" type="button" @click="inputDigit('0')">0</button>
          <button class="calculator-key" type="button" @click="inputDecimal">.</button>
          <button class="calculator-key equals" type="button" @click="equals">=</button>
        </div>

        <p class="calculator-help">{{ t.calculatorKeyboardHint }}</p>
      </div>
    </div>
  </Teleport>
</template>
