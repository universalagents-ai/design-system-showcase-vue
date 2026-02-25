<template>
  <aside :class="cn('flex flex-col gap-1 p-4', $attrs.class as string)">
    <RouterLink
      to="/"
      :class="cn(navLinkClass, route.path === '/' && 'bg-accent text-accent-foreground')"
    >
      <Home class="size-4" />
      Home
    </RouterLink>

    <div class="mt-4 mb-1 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
      Foundations
    </div>

    <template v-for="{ to, label, icon } in foundations" :key="to">
      <RouterLink
        :to="to"
        :class="cn(navLinkClass, route.path === to && 'bg-accent text-accent-foreground')"
      >
        <component :is="icon" class="size-4" />
        {{ label }}
      </RouterLink>
      <div
        v-if="label === 'Components' && route.path === '/foundations/components'"
        class="ml-6 mt-1 flex flex-col gap-0.5 border-l pl-2"
      >
        <a
          v-for="section in componentSections"
          :key="section"
          :href="`#${section.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`"
          class="rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          {{ section }}
        </a>
      </div>
    </template>

    <div class="mt-4 mb-1 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
      Templates
    </div>
    <p class="px-3 py-2 text-xs text-muted-foreground italic">No templates yet</p>
  </aside>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { Home, Palette, Type, Ruler, Component } from 'lucide-vue-next'
import { cn } from '@/lib/utils'

defineOptions({ inheritAttrs: false })

const route = useRoute()

const navLinkClass = 'flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground'

const foundations = [
  { to: '/foundations/colors', label: 'Colors', icon: Palette },
  { to: '/foundations/typography', label: 'Typography', icon: Type },
  { to: '/foundations/spacing', label: 'Spacing', icon: Ruler },
  { to: '/foundations/components', label: 'Components', icon: Component },
]

const componentSections = [
  'Buttons', 'Cards', 'Inputs', 'Badges', 'Alerts',
  'Dialog', 'Tabs', 'Accordion', 'Toast', 'Table',
]
</script>
