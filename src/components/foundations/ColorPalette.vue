<template>
  <div class="space-y-8">
    <section v-for="group in colorGroups" :key="group.title">
      <h2 class="mb-4 text-xl font-semibold">{{ group.title }}</h2>
      <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        <Card v-for="color in group.colors" :key="color.variable" class="overflow-hidden">
          <div
            class="h-20"
            :style="{ backgroundColor: `var(${color.variable})` }"
          >
            <div
              v-if="color.foregroundVariable"
              class="flex h-full items-center justify-center text-sm font-medium"
              :style="{ color: `var(${color.foregroundVariable})` }"
            >
              Aa
            </div>
          </div>
          <CardContent class="p-3">
            <p class="text-sm font-medium">{{ color.name }}</p>
            <p class="font-mono text-xs text-muted-foreground">
              {{ color.variable }}
            </p>
            <p class="mt-1 font-mono text-xs text-muted-foreground">
              {{ computed === null ? '...' : (computed[color.variable] || '(undefined)') }}
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { Card, CardContent } from '@/components/ui/card'
import { useThemeChangeSignal } from '@/composables/useThemeObserver'

type ColorSwatch = {
  name: string
  variable: string
  foregroundVariable?: string
}

const colorGroups: { title: string; colors: ColorSwatch[] }[] = [
  {
    title: 'Core',
    colors: [
      { name: 'Background', variable: '--background', foregroundVariable: '--foreground' },
      { name: 'Foreground', variable: '--foreground' },
      { name: 'Card', variable: '--card', foregroundVariable: '--card-foreground' },
      { name: 'Card Foreground', variable: '--card-foreground' },
      { name: 'Popover', variable: '--popover', foregroundVariable: '--popover-foreground' },
      { name: 'Popover Foreground', variable: '--popover-foreground' },
    ],
  },
  {
    title: 'Semantic',
    colors: [
      { name: 'Primary', variable: '--primary', foregroundVariable: '--primary-foreground' },
      { name: 'Primary Foreground', variable: '--primary-foreground' },
      { name: 'Secondary', variable: '--secondary', foregroundVariable: '--secondary-foreground' },
      { name: 'Secondary Foreground', variable: '--secondary-foreground' },
      { name: 'Muted', variable: '--muted', foregroundVariable: '--muted-foreground' },
      { name: 'Muted Foreground', variable: '--muted-foreground' },
      { name: 'Accent', variable: '--accent', foregroundVariable: '--accent-foreground' },
      { name: 'Accent Foreground', variable: '--accent-foreground' },
      { name: 'Destructive', variable: '--destructive' },
    ],
  },
  {
    title: 'Border & Input',
    colors: [
      { name: 'Border', variable: '--border' },
      { name: 'Input', variable: '--input' },
      { name: 'Ring', variable: '--ring' },
    ],
  },
  {
    title: 'Chart',
    colors: [
      { name: 'Chart 1', variable: '--chart-1' },
      { name: 'Chart 2', variable: '--chart-2' },
      { name: 'Chart 3', variable: '--chart-3' },
      { name: 'Chart 4', variable: '--chart-4' },
      { name: 'Chart 5', variable: '--chart-5' },
    ],
  },
]

const computed = ref<Record<string, string> | null>(null)
const themeSignal = useThemeChangeSignal()

function readColors() {
  setTimeout(() => {
    const el = document.querySelector('.theme-container') || document.documentElement
    const style = getComputedStyle(el)
    const result: Record<string, string> = {}
    for (const group of colorGroups) {
      for (const color of group.colors) {
        result[color.variable] = style.getPropertyValue(color.variable).trim()
        if (color.foregroundVariable) {
          result[color.foregroundVariable] = style.getPropertyValue(color.foregroundVariable).trim()
        }
      }
    }
    computed.value = result
  }, 50)
}

onMounted(readColors)
watch(themeSignal, readColors)
</script>
