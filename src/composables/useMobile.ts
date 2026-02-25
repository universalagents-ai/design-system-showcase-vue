import { ref, onMounted, onUnmounted } from 'vue'

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  const isMobile = ref(false)
  let mql: MediaQueryList | null = null
  let handler: (() => void) | null = null

  onMounted(() => {
    mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    handler = () => { isMobile.value = window.innerWidth < MOBILE_BREAKPOINT }
    mql.addEventListener('change', handler)
    isMobile.value = window.innerWidth < MOBILE_BREAKPOINT
  })

  onUnmounted(() => {
    if (mql && handler) mql.removeEventListener('change', handler)
  })

  return isMobile
}
