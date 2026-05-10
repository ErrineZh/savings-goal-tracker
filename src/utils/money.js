const moneyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

export function formatMoney(value) {
  return moneyFormatter.format(value)
}

export function formatCalculatorValue(value) {
  if (!Number.isFinite(value)) return 'Error'
  const rounded = Number(value.toPrecision(12))
  return String(rounded).length > 14 ? rounded.toExponential(6) : String(rounded)
}
