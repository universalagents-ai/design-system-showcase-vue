<template>
  <div class="space-y-12">
    <!-- Hero -->
    <section class="space-y-4">
      <Badge variant="secondary">Design System Showcase</Badge>
      <h1 class="text-4xl font-bold tracking-tight sm:text-5xl">
        See your design system
        <br />
        <span class="text-primary">come to life</span>
      </h1>
      <p class="max-w-2xl text-lg text-muted-foreground">
        A visual showcase of your design tokens, typography, spacing, and components.
        Apply your brand guidelines and watch every element transform in real-time.
      </p>
      <div class="flex gap-3">
        <Button as-child>
          <RouterLink to="/foundations/colors">
            Explore Foundations
            <ArrowRight class="ml-2 size-4" />
          </RouterLink>
        </Button>
        <Button variant="outline" as-child>
          <RouterLink to="/foundations/components">View Components</RouterLink>
        </Button>
      </div>
    </section>

    <!-- Live preview -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold">Live Preview</h2>
      <p class="text-sm text-muted-foreground">
        This form uses themed components. When a brand theme is applied, every element updates automatically.
      </p>
      <Card class="max-w-lg">
        <CardHeader>
          <CardTitle>Create Account</CardTitle>
          <CardDescription>Fill in the details below to get started.</CardDescription>
        </CardHeader>
        <CardContent class="space-y-4">
          <div class="space-y-2">
            <Label for="preview-name">Name</Label>
            <Input id="preview-name" placeholder="Jane Smith" />
          </div>
          <div class="space-y-2">
            <Label for="preview-email">Email</Label>
            <Input id="preview-email" type="email" placeholder="jane@example.com" />
          </div>
          <div class="space-y-2">
            <Label>Role</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select a role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="designer">Designer</SelectItem>
                <SelectItem value="developer">Developer</SelectItem>
                <SelectItem value="manager">Manager</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button class="w-full">Create Account</Button>
        </CardContent>
      </Card>
    </section>

    <!-- Quick links -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold">Foundations</h2>
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card v-for="{ to, label, description, icon } in quickLinks" :key="to" class="transition-colors hover:bg-accent/50">
          <RouterLink :to="to" class="block">
            <CardHeader class="pb-2">
              <component :is="icon" class="size-8 text-primary" />
              <CardTitle class="text-lg">{{ label }}</CardTitle>
            </CardHeader>
            <CardContent>
              <p class="text-sm text-muted-foreground">{{ description }}</p>
            </CardContent>
          </RouterLink>
        </Card>
      </div>
    </section>

    <!-- How it works -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold">How It Works</h2>
      <div class="grid gap-4 sm:grid-cols-3">
        <Card v-for="{ number, title, description } in steps" :key="number">
          <CardContent class="p-6">
            <div class="mb-3 flex size-10 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
              {{ number }}
            </div>
            <h3 class="font-semibold">{{ title }}</h3>
            <p class="mt-1 text-sm text-muted-foreground">{{ description }}</p>
          </CardContent>
        </Card>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { Palette, Type, Ruler, Component, ArrowRight } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'

const quickLinks = [
  { to: '/foundations/colors', label: 'Colors', description: 'Semantic colour tokens and palette', icon: Palette },
  { to: '/foundations/typography', label: 'Typography', description: 'Type scale, fonts, and weights', icon: Type },
  { to: '/foundations/spacing', label: 'Spacing', description: 'Spacing tokens and border radius', icon: Ruler },
  { to: '/foundations/components', label: 'Components', description: 'Interactive shadcn/ui gallery', icon: Component },
]

const steps = [
  { number: '1', title: 'Create guidelines', description: 'Extract design tokens with /design-system:create-guidelines' },
  { number: '2', title: 'Build pages', description: 'Generate themed components with /design-system:build' },
  { number: '3', title: 'See it live', description: 'Watch your design system come to life in this showcase' },
]
</script>
