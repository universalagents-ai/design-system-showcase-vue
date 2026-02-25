<template>
  <section :id="sectionId" class="scroll-mt-6">
    <h2 class="text-xl font-semibold">{{ title }}</h2>
    <p class="mt-1 mb-4 text-sm text-muted-foreground">{{ description }}</p>
    <slot />
    <Separator class="mt-8" />
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Separator } from '@/components/ui/separator'

const props = defineProps<{
  title: string
  description: string
}>()

const sectionId = computed(() =>
  props.title.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')
)
</script>
