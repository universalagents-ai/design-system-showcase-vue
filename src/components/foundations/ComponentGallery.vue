<template>
  <div class="space-y-8">
    <!-- Buttons -->
    <GallerySection title="Buttons" description="Button variants, sizes, and states.">
      <div class="space-y-4">
        <div class="flex flex-wrap items-center gap-2">
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <Button size="sm">Small</Button>
          <Button size="default">Default</Button>
          <Button size="lg">Large</Button>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <Button><Mail class="mr-2 size-4" />With Icon</Button>
          <Button disabled><Loader2 class="mr-2 size-4 animate-spin" />Loading</Button>
          <Button size="icon"><Plus class="size-4" /></Button>
        </div>
      </div>
    </GallerySection>

    <!-- Cards -->
    <GallerySection title="Cards" description="Card layouts with header, content, and footer.">
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Basic Card</CardTitle>
            <CardDescription>A simple card with content.</CardDescription>
          </CardHeader>
          <CardContent>
            <p class="text-sm">Cards are used to group related content and actions.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Interactive Card</CardTitle>
            <CardDescription>With footer actions.</CardDescription>
          </CardHeader>
          <CardContent>
            <p class="text-sm">This card demonstrates a typical action pattern.</p>
          </CardContent>
          <CardFooter class="flex justify-between">
            <Button variant="outline">Cancel</Button>
            <Button>Save</Button>
          </CardFooter>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Notification</CardTitle>
            <CardDescription>You have 3 unread messages.</CardDescription>
          </CardHeader>
          <CardContent class="space-y-2">
            <div v-for="msg in notifications" :key="msg" class="flex items-center gap-2">
              <div class="size-2 rounded-full bg-primary" />
              <span class="text-sm">{{ msg }}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </GallerySection>

    <!-- Inputs -->
    <GallerySection title="Inputs" description="Form controls including text, select, checkbox, radio, switch, and slider.">
      <div class="grid gap-6 sm:grid-cols-2">
        <div class="space-y-4">
          <div class="space-y-2">
            <Label for="text-input">Text Input</Label>
            <Input id="text-input" placeholder="Enter text..." />
          </div>
          <div class="space-y-2">
            <Label for="textarea">Textarea</Label>
            <Textarea id="textarea" placeholder="Write something..." />
          </div>
          <div class="space-y-2">
            <Label>Select</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Choose an option" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="option-1">Option 1</SelectItem>
                <SelectItem value="option-2">Option 2</SelectItem>
                <SelectItem value="option-3">Option 3</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div class="space-y-4">
          <div class="flex items-center gap-2">
            <Checkbox id="checkbox" />
            <Label for="checkbox">Accept terms and conditions</Label>
          </div>
          <RadioGroup default-value="option-1">
            <div class="flex items-center gap-2">
              <RadioGroupItem value="option-1" id="radio-1" />
              <Label for="radio-1">Option A</Label>
            </div>
            <div class="flex items-center gap-2">
              <RadioGroupItem value="option-2" id="radio-2" />
              <Label for="radio-2">Option B</Label>
            </div>
          </RadioGroup>
          <div class="flex items-center gap-2">
            <Switch id="switch" />
            <Label for="switch">Enable notifications</Label>
          </div>
          <div class="space-y-2">
            <Label>Slider ({{ sliderValue[0] }})</Label>
            <Slider v-model="sliderValue" :max="100" :step="1" />
          </div>
        </div>
      </div>
    </GallerySection>

    <!-- Badges -->
    <GallerySection title="Badges" description="Status indicators and labels.">
      <div class="flex flex-wrap gap-2">
        <Badge>Default</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="destructive">Destructive</Badge>
        <Badge variant="outline">Outline</Badge>
      </div>
    </GallerySection>

    <!-- Alerts -->
    <GallerySection title="Alerts" description="Informational and warning messages.">
      <div class="space-y-4">
        <Alert>
          <Terminal class="size-4" />
          <AlertTitle>Heads up!</AlertTitle>
          <AlertDescription>
            You can add components to your app using the CLI.
          </AlertDescription>
        </Alert>
        <Alert variant="destructive">
          <AlertCircle class="size-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>
            Your session has expired. Please log in again.
          </AlertDescription>
        </Alert>
      </div>
    </GallerySection>

    <!-- Dialog -->
    <GallerySection title="Dialog" description="Modal dialog for confirmations and forms.">
      <Dialog>
        <DialogTrigger as-child>
          <Button variant="outline">Open Dialog</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Action</DialogTitle>
            <DialogDescription>
              This action cannot be undone. Are you sure you want to continue?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline">Cancel</Button>
            <Button>Confirm</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </GallerySection>

    <!-- Tabs -->
    <GallerySection title="Tabs" description="Tabbed content sections.">
      <Tabs default-value="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" class="mt-4">
          <Card>
            <CardContent class="p-4">
              <p class="text-sm">Overview content goes here. This tab shows a summary of the main information.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="analytics" class="mt-4">
          <Card>
            <CardContent class="p-4">
              <p class="text-sm">Analytics data and charts would be displayed in this section.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="settings" class="mt-4">
          <Card>
            <CardContent class="p-4">
              <p class="text-sm">Configuration options and preferences live here.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </GallerySection>

    <!-- Accordion -->
    <GallerySection title="Accordion" description="Collapsible content sections.">
      <Accordion type="single" collapsible class="w-full">
        <AccordionItem value="item-1">
          <AccordionTrigger>What is a design system?</AccordionTrigger>
          <AccordionContent>
            A design system is a collection of reusable components, guided by clear standards,
            that can be assembled to build applications consistently and efficiently.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>How do themes work?</AccordionTrigger>
          <AccordionContent>
            Themes override CSS custom properties to change colours, typography, and spacing
            across all components simultaneously. Switch themes using the dropdown in the header.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3">
          <AccordionTrigger>Can I add custom components?</AccordionTrigger>
          <AccordionContent>
            Yes! The component-builder agent can add new pages under the Templates section
            with custom component compositions tailored to your design system.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </GallerySection>

    <!-- Toast -->
    <GallerySection title="Toast" description="Notification toasts triggered by actions.">
      <div class="flex flex-wrap gap-2">
        <Button variant="outline" @click="toast('Event created', { description: 'Your event has been scheduled.' })">
          Show Toast
        </Button>
        <Button variant="outline" @click="toast.success('Success', { description: 'Changes saved successfully.' })">
          Success Toast
        </Button>
        <Button variant="outline" @click="toast.error('Error', { description: 'Something went wrong.' })">
          Error Toast
        </Button>
      </div>
    </GallerySection>

    <!-- Table -->
    <GallerySection title="Table" description="Data tables for structured content.">
      <div class="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Role</TableHead>
              <TableHead class="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow v-for="row in tableData" :key="row.name">
              <TableCell class="font-medium">{{ row.name }}</TableCell>
              <TableCell>
                <Badge :variant="row.status === 'Active' ? 'default' : 'secondary'">
                  {{ row.status }}
                </Badge>
              </TableCell>
              <TableCell>{{ row.role }}</TableCell>
              <TableCell class="text-right">
                <Button variant="ghost" size="icon">
                  <Trash2 class="size-4" />
                </Button>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </GallerySection>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { toast } from 'vue-sonner'
import { Loader2, Mail, Plus, Trash2, AlertCircle, Terminal } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Switch } from '@/components/ui/switch'
import { Slider } from '@/components/ui/slider'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import GallerySection from './GallerySection.vue'

const sliderValue = ref([50])

const notifications = ['New deployment ready', 'Build succeeded', 'Review requested']

const tableData = [
  { name: 'Alice Johnson', status: 'Active', role: 'Admin' },
  { name: 'Bob Smith', status: 'Active', role: 'Editor' },
  { name: 'Carol White', status: 'Inactive', role: 'Viewer' },
]
</script>
