<template>
  <header class="flex h-14 shrink-0 items-center justify-between border-b bg-background px-4">
    <div class="flex items-center gap-2">
      <Sheet>
        <SheetTrigger as-child>
          <Button variant="ghost" size="icon" class="md:hidden">
            <Menu class="size-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" class="w-64 p-0">
          <SheetTitle class="sr-only">Navigation</SheetTitle>
          <Sidebar class="pt-8" />
        </SheetContent>
      </Sheet>
      <span class="text-lg font-semibold">Design System Showcase</span>
    </div>

    <div class="flex items-center gap-2">
      <!-- Brand theme switcher -->
      <DropdownMenu>
        <DropdownMenuTrigger as-child>
          <Button variant="ghost" size="sm" class="gap-2">
            <Paintbrush class="size-4" />
            <span class="hidden sm:inline">{{ theme }}</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem
            v-for="t in availableThemes"
            :key="t"
            :class="theme === t ? 'bg-accent' : ''"
            @click="theme = t"
          >
            {{ t }}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <!-- Dark mode toggle -->
      <DropdownMenu>
        <DropdownMenuTrigger as-child>
          <Button variant="ghost" size="icon">
            <Sun class="size-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon class="absolute size-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span class="sr-only">Toggle color mode</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem @click="mode = 'light'">
            <Sun class="mr-2 size-4" />
            Light
          </DropdownMenuItem>
          <DropdownMenuItem @click="mode = 'dark'">
            <Moon class="mr-2 size-4" />
            Dark
          </DropdownMenuItem>
          <DropdownMenuItem @click="mode = 'system'">
            <Monitor class="mr-2 size-4" />
            System
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  </header>
</template>

<script setup lang="ts">
import { Sun, Moon, Monitor, Menu, Paintbrush } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet'
import Sidebar from './Sidebar.vue'
import { useBrandTheme } from '@/composables/useBrandTheme'
import { useColorMode } from '@/composables/useColorMode'

const { theme, availableThemes } = useBrandTheme()
const { mode } = useColorMode()
</script>
