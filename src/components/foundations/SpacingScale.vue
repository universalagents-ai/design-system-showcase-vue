<template>
  <div class="space-y-8">
    <section>
      <h2 class="mb-4 text-xl font-semibold">Spacing Scale</h2>
      <p v-if="brandSpacing" class="mb-4 text-sm text-muted-foreground">
        Brand-specific spacing tokens from the active theme.
      </p>
      <div class="space-y-2">
        <div v-for="{ name, px, rem } in spacingValues" :key="name" class="flex items-center gap-4">
          <div class="w-16 shrink-0 text-right font-mono text-sm text-muted-foreground">
            {{ name }}
          </div>
          <div
            class="h-4 rounded-sm bg-primary"
            :style="{ width: px === '0px' ? '2px' : px }"
          />
          <div class="font-mono text-xs text-muted-foreground">
            {{ px }} / {{ rem }}
          </div>
        </div>
      </div>
    </section>

    <section>
      <h2 class="mb-4 text-xl font-semibold">Border Radius</h2>
      <p class="mb-4 text-sm text-muted-foreground">
        Based on the <code class="rounded bg-muted px-1 py-0.5 font-mono text-xs">--radius</code> CSS variable from the theme.
      </p>
      <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        <Card v-for="{ name, className } in radiusValues" :key="name">
          <CardContent class="flex flex-col items-center gap-3 p-4">
            <div :class="`size-16 border-2 border-primary bg-primary/10 ${className}`" />
            <div class="text-center">
              <p class="text-sm font-medium">rounded-{{ name }}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>

    <section>
      <h2 class="mb-4 text-xl font-semibold">Spacing in Context</h2>
      <Card>
        <CardContent class="p-6">
          <p class="mb-3 text-sm text-muted-foreground">
            Nested boxes showing spacing relationships:
          </p>
          <div class="space-y-4">
            <div v-for="{ key, label, style } in contextItems" :key="key" class="flex items-center gap-4">
              <div class="w-24 shrink-0 font-mono text-xs text-muted-foreground">
                {{ label }}
              </div>
              <div
                class="rounded-md border border-dashed border-primary/50 bg-primary/5"
                :style="style"
              >
                <div class="rounded bg-primary/20 px-3 py-1.5 text-xs">
                  Content
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed as vueComputed, watch, onMounted } from 'vue'
import { Card, CardContent } from '@/components/ui/card'
import { useThemeChangeSignal } from '@/composables/useThemeObserver'

const defaultSpacingValues = [
  { name: '0', px: '0px', rem: '0rem' },
  { name: '0.5', px: '2px', rem: '0.125rem' },
  { name: '1', px: '4px', rem: '0.25rem' },
  { name: '1.5', px: '6px', rem: '0.375rem' },
  { name: '2', px: '8px', rem: '0.5rem' },
  { name: '3', px: '12px', rem: '0.75rem' },
  { name: '4', px: '16px', rem: '1rem' },
  { name: '5', px: '20px', rem: '1.25rem' },
  { name: '6', px: '24px', rem: '1.5rem' },
  { name: '8', px: '32px', rem: '2rem' },
  { name: '10', px: '40px', rem: '2.5rem' },
  { name: '12', px: '48px', rem: '3rem' },
  { name: '16', px: '64px', rem: '4rem' },
  { name: '20', px: '80px', rem: '5rem' },
  { name: '24', px: '96px', rem: '6rem' },
]

const brandSpacingVars = [
  { varName: '--space-xs', label: 'xs' },
  { varName: '--space-sm', label: 'sm' },
  { varName: '--space-md', label: 'md' },
  { varName: '--space-lg', label: 'lg' },
  { varName: '--space-xl', label: 'xl' },
  { varName: '--space-2xl', label: '2xl' },
  { varName: '--space-3xl', label: '3xl' },
  { varName: '--space-4xl', label: '4xl' },
]

const radiusValues = [
  { name: 'sm', className: 'rounded-sm' },
  { name: 'md', className: 'rounded-md' },
  { name: 'lg', className: 'rounded-lg' },
  { name: 'xl', className: 'rounded-xl' },
  { name: '2xl', className: 'rounded-2xl' },
  { name: 'full', className: 'rounded-full' },
]

const brandSpacing = ref<{ name: string; px: string; rem: string }[] | null>(null)
const themeSignal = useThemeChangeSignal()

function readSpacing() {
  setTimeout(() => {
    const el = document.querySelector('.theme-container') || document.documentElement
    const style = getComputedStyle(el)
    const firstVar = style.getPropertyValue('--space-xs').trim()

    if (!firstVar) {
      brandSpacing.value = null
      return
    }

    brandSpacing.value = brandSpacingVars.map(({ varName, label }) => {
      const raw = style.getPropertyValue(varName).trim()
      const pxValue = raw.endsWith('px') ? raw : raw.endsWith('rem')
        ? `${parseFloat(raw) * 16}px`
        : raw
      return { name: label, px: pxValue, rem: raw.endsWith('rem') ? raw : `${parseFloat(raw) / 16}rem` }
    })
  }, 50)
}

onMounted(readSpacing)
watch(themeSignal, readSpacing)

const spacingValues = vueComputed(() => brandSpacing.value || defaultSpacingValues)

const contextItems = vueComputed(() => {
  if (brandSpacing.value) {
    return [
      { varName: '--space-xs', label: 'xs' },
      { varName: '--space-sm', label: 'sm' },
      { varName: '--space-md', label: 'md' },
      { varName: '--space-lg', label: 'lg' },
    ].map(({ label, varName }) => {
      const match = brandSpacing.value!.find(s => s.name === label)
      return {
        key: label,
        label: `${label} (${match?.px || '?'})`,
        style: { padding: `var(${varName})` },
      }
    })
  }
  return [
    { key: 'p-2', label: 'p-2 (8px)', style: { padding: '8px' } },
    { key: 'p-4', label: 'p-4 (16px)', style: { padding: '16px' } },
    { key: 'p-6', label: 'p-6 (24px)', style: { padding: '24px' } },
    { key: 'p-8', label: 'p-8 (32px)', style: { padding: '32px' } },
  ]
})
</script>
