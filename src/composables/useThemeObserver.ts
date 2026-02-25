import { ref, onMounted, onUnmounted } from 'vue'

/**
 * Returns a counter that increments whenever the brand theme or dark mode changes.
 * Used as a dependency to re-read computed CSS values after theme switches.
 */
export function useThemeChangeSignal() {
  const signal = ref(0)
  let observer: MutationObserver | null = null

  onMounted(() => {
    const bump = () => { signal.value++ }

    observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.attributeName === 'class') {
          bump()
          break
        }
      }
    })

    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] })
  })

  onUnmounted(() => {
    observer?.disconnect()
  })

  return signal
}
