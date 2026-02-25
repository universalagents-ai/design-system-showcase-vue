<template>
  <div>
    <h1 class="text-3xl font-bold">Color Palette</h1>
    <p class="mt-2 text-muted-foreground">
      Semantic color tokens used throughout the design system. Each token maps
      to a CSS custom property that adapts to light and dark modes.
    </p>
    <div class="mt-6">
      <ColorPalette />
    </div>
  </div>
</template>

<script setup lang="ts">
import ColorPalette from '@/components/foundations/ColorPalette.vue'
</script>
