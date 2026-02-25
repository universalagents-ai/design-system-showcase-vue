<template>
  <div>
    <h1 class="text-3xl font-bold">Component Gallery</h1>
    <p class="mt-2 text-muted-foreground">
      Interactive showcase of shadcn/ui components with all variants. Toggle dark mode
      to see how components adapt to theme changes.
    </p>
    <div class="mt-6">
      <ComponentGallery />
    </div>
    <Toaster />
  </div>
</template>

<script setup lang="ts">
import { Toaster } from 'vue-sonner'
import ComponentGallery from '@/components/foundations/ComponentGallery.vue'
</script>
