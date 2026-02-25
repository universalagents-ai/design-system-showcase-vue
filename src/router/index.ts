import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: () => import('@/pages/Home.vue'),
    },
    {
      path: '/foundations/colors',
      component: () => import('@/pages/Colors.vue'),
    },
    {
      path: '/foundations/typography',
      component: () => import('@/pages/Typography.vue'),
    },
    {
      path: '/foundations/spacing',
      component: () => import('@/pages/Spacing.vue'),
    },
    {
      path: '/foundations/components',
      component: () => import('@/pages/Components.vue'),
    },
  ],
})

export default router
