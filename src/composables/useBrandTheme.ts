import { ref, onMounted, watch } from 'vue'

const STORAGE_KEY = 'showcase-brand-theme'

function getAvailableThemes(): string[] {
  const themes = ['Default']
  try {
    for (const sheet of document.styleSheets) {
      try {
        for (const rule of sheet.cssRules) {
          const text = rule instanceof CSSStyleRule ? rule.selectorText : ''
          const match = text.match(/\.theme-([\w-]+)/)
          if (match && !themes.includes(match[1])) {
            themes.push(match[1])
          }
        }
      } catch (error) {
        if (!(error instanceof DOMException && error.name === 'SecurityError')) {
          console.warn('[useBrandTheme] Unexpected error scanning stylesheet rules:', error)
        }
      }
    }
  } catch (error) {
    console.warn('[useBrandTheme] Failed to scan stylesheets for themes:', error)
  }
  return themes
}

function getStoredTheme(): string {
  if (typeof window === 'undefined') return 'Default'
  try {
    return localStorage.getItem(STORAGE_KEY) || 'Default'
  } catch {
    return 'Default'
  }
}

export function useBrandTheme() {
  const theme = ref(getStoredTheme())
  const availableThemes = ref<string[]>(['Default'])

  onMounted(() => {
    setTimeout(() => {
      availableThemes.value = getAvailableThemes()
    }, 100)
  })

  watch(theme, (newTheme) => {
    const body = document.body
    body.classList.forEach((cls) => {
      if (cls.startsWith('theme-')) body.classList.remove(cls)
    })
    if (newTheme !== 'Default') {
      body.classList.add(`theme-${newTheme}`)
    }
    try {
      localStorage.setItem(STORAGE_KEY, newTheme)
    } catch {
      // localStorage unavailable
    }
  }, { immediate: true })

  return { theme, availableThemes }
}
