import { ref, computed, watch } from 'vue'
import en from './en.js'
import zh from './zh.js'

const LANG_KEY = 'savings-goal-tracker-language'

const currentLanguage = ref(localStorage.getItem(LANG_KEY) || 'en')

watch(currentLanguage, (lang) => {
  localStorage.setItem(LANG_KEY, lang)
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
}, { immediate: true })

export function useI18n() {
  const t = computed(() => (currentLanguage.value === 'zh' ? zh : en))

  function toggleLanguage() {
    currentLanguage.value = currentLanguage.value === 'en' ? 'zh' : 'en'
  }

  return { t, currentLanguage, toggleLanguage }
}
