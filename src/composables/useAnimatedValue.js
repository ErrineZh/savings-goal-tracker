import { ref, watch } from 'vue'

export function useAnimatedValue(source, formatter) {
  const displayed = ref(formatter(source.value))
  let prevValue = source.value
  let rafId = null

  watch(source, (newValue) => {
    const from = prevValue
    prevValue = newValue

    if (rafId !== null) {
      cancelAnimationFrame(rafId)
      rafId = null
    }

    if (from === newValue) {
      displayed.value = formatter(newValue)
      return
    }

    const duration = 350
    const start = performance.now()

    function step(now) {
      const progress = Math.min((now - start) / duration, 1)
      const ease = 1 - (1 - progress) ** 3
      displayed.value = formatter(from + (newValue - from) * ease)
      if (progress < 1) {
        rafId = requestAnimationFrame(step)
      } else {
        rafId = null
      }
    }

    rafId = requestAnimationFrame(step)
  })

  return displayed
}
