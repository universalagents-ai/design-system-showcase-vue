<template>
  <div class="space-y-8">
    <section>
      <h2 class="mb-4 text-xl font-semibold">Font Families</h2>
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardContent class="p-4">
            <p class="text-sm font-medium text-muted-foreground">Sans-serif</p>
            <p class="mt-1 text-lg">{{ fonts.sans || 'System default' }}</p>
            <p class="mt-2 text-2xl">The quick brown fox jumps over the lazy dog</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent class="p-4">
            <p class="text-sm font-medium text-muted-foreground">Monospace</p>
            <p class="mt-1 font-mono text-lg">{{ fonts.mono || 'System default' }}</p>
            <p class="mt-2 font-mono text-2xl">The quick brown fox jumps</p>
          </CardContent>
        </Card>
        <Card v-if="fonts.display && fonts.display !== fonts.sans">
          <CardContent class="p-4">
            <p class="text-sm font-medium text-muted-foreground">Display</p>
            <p class="mt-1 text-lg" :style="{ fontFamily: fonts.display }">
              {{ fonts.display || 'Not set' }}
            </p>
            <p class="mt-2 text-2xl" :style="{ fontFamily: fonts.display }">
              The quick brown fox jumps over the lazy dog
            </p>
          </CardContent>
        </Card>
      </div>
    </section>

    <section>
      <h2 class="mb-4 text-xl font-semibold">Heading Scale</h2>
      <div class="space-y-4">
        <Card v-for="{ tag, className, label, tailwind } in headingLevels" :key="tag">
          <CardContent class="flex items-baseline justify-between gap-4 p-4">
            <div class="min-w-0 flex-1">
              <p :class="className">The quick brown fox jumps over the lazy dog</p>
            </div>
            <div class="shrink-0 text-right">
              <p class="text-sm font-medium">{{ label }}</p>
              <p class="font-mono text-xs text-muted-foreground">{{ tailwind }}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>

    <section>
      <h2 class="mb-4 text-xl font-semibold">Body Sizes</h2>
      <div class="space-y-4">
        <Card v-for="{ className, label, tailwind } in bodySizes" :key="tailwind">
          <CardContent class="flex items-baseline justify-between gap-4 p-4">
            <p :class="className">
              The quick brown fox jumps over the lazy dog. Pack my box with five dozen liquor jugs.
            </p>
            <div class="shrink-0 text-right">
              <p class="text-sm font-medium">{{ label }}</p>
              <p class="font-mono text-xs text-muted-foreground">{{ tailwind }}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>

    <section>
      <h2 class="mb-4 text-xl font-semibold">Font Weights</h2>
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card v-for="weight in fontWeights" :key="weight">
          <CardContent class="p-4">
            <p :class="`text-xl ${weight}`">Design System</p>
            <p class="mt-1 font-mono text-xs text-muted-foreground">{{ weight }}</p>
          </CardContent>
        </Card>
      </div>
    </section>

    <section>
      <h2 class="mb-4 text-xl font-semibold">Prose</h2>
      <Card>
        <CardContent class="max-w-prose space-y-4 p-6">
          <p class="text-base leading-7">
            A design system is a collection of reusable components, guided by clear standards,
            that can be assembled together to build any number of applications. It serves as
            the single source of truth for product teams, ensuring consistency and efficiency
            across all touchpoints.
          </p>
          <p class="text-base leading-7">
            By codifying design decisions into tokens — colours, typography, spacing, and
            more — teams can iterate faster while maintaining visual cohesion. This showcase
            demonstrates how those tokens come together to form a complete, themeable UI.
          </p>
        </CardContent>
      </Card>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { Card, CardContent } from '@/components/ui/card'
import { useThemeChangeSignal } from '@/composables/useThemeObserver'

const headingLevels = [
  { tag: 'h1', className: 'text-4xl font-bold tracking-tight', label: 'Heading 1', tailwind: 'text-4xl' },
  { tag: 'h2', className: 'text-3xl font-semibold tracking-tight', label: 'Heading 2', tailwind: 'text-3xl' },
  { tag: 'h3', className: 'text-2xl font-semibold tracking-tight', label: 'Heading 3', tailwind: 'text-2xl' },
  { tag: 'h4', className: 'text-xl font-semibold tracking-tight', label: 'Heading 4', tailwind: 'text-xl' },
  { tag: 'h5', className: 'text-lg font-semibold', label: 'Heading 5', tailwind: 'text-lg' },
  { tag: 'h6', className: 'text-base font-semibold', label: 'Heading 6', tailwind: 'text-base' },
]

const bodySizes = [
  { className: 'text-lg', label: 'Body Large', tailwind: 'text-lg' },
  { className: 'text-base', label: 'Body', tailwind: 'text-base' },
  { className: 'text-sm', label: 'Body Small', tailwind: 'text-sm' },
  { className: 'text-xs', label: 'Caption', tailwind: 'text-xs' },
]

const fontWeights = ['font-light', 'font-normal', 'font-medium', 'font-semibold', 'font-bold', 'font-extrabold']

const fonts = ref({ sans: '', mono: '', display: '' })
const themeSignal = useThemeChangeSignal()

function readFonts() {
  setTimeout(() => {
    const el = document.querySelector('.theme-container') || document.documentElement
    const style = getComputedStyle(el)
    fonts.value = {
      sans: style.getPropertyValue('--font-sans').trim() || style.fontFamily,
      mono: style.getPropertyValue('--font-mono').trim() || 'monospace',
      display: style.getPropertyValue('--font-display').trim() || '',
    }
  }, 50)
}

onMounted(readFonts)
watch(themeSignal, readFonts)
</script>
