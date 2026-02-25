import { ref, watch, onMounted } from 'vue'

type ColorMode = 'light' | 'dark' | 'system'

const STORAGE_KEY = 'showcase-color-mode'

function getSystemPreference(): 'light' | 'dark' {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function getStoredMode(): ColorMode {
  try {
    return (localStorage.getItem(STORAGE_KEY) as ColorMode) || 'system'
  } catch {
    return 'system'
  }
}

function applyMode(mode: ColorMode) {
  const resolved = mode === 'system' ? getSystemPreference() : mode
  document.documentElement.classList.toggle('dark', resolved === 'dark')
}

export function useColorMode() {
  const mode = ref<ColorMode>(getStoredMode())

  watch(mode, (newMode) => {
    applyMode(newMode)
    try {
      localStorage.setItem(STORAGE_KEY, newMode)
    } catch {
      // localStorage unavailable
    }
  })

  onMounted(() => {
    applyMode(mode.value)

    const mql = window.matchMedia('(prefers-color-scheme: dark)')
    const onSystemChange = () => {
      if (mode.value === 'system') applyMode('system')
    }
    mql.addEventListener('change', onSystemChange)
  })

  return { mode }
}
