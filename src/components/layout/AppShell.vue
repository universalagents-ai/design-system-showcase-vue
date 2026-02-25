<template>
  <TooltipProvider>
    <div class="flex h-screen flex-col overflow-hidden">
      <Header />
      <div class="flex flex-1 overflow-hidden">
        <Sidebar class="hidden w-56 shrink-0 overflow-y-auto border-r md:flex" />
        <main class="theme-container flex-1 overflow-y-auto p-6">
          <RouterView v-slot="{ Component }">
            <PageTransition>
              <component :is="Component" />
            </PageTransition>
          </RouterView>
        </main>
      </div>
    </div>
  </TooltipProvider>
</template>

<script setup lang="ts">
import { TooltipProvider } from '@/components/ui/tooltip'
import Header from './Header.vue'
import Sidebar from './Sidebar.vue'
import PageTransition from './PageTransition.vue'
</script>
