import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/pages/HomePage.vue'),
    meta: { layout: 'main', heading: 'Обзор' }
  },
  {
    path: '/journal',
    name: 'journal',
    component: () => import('@/modules/journal/views/JournalView.vue'),
    meta: { layout: 'main', heading: 'Дневник' }
  },
  {
    path: '/tasks',
    name: 'tasks',
    component: () => import('@/modules/tasks/views/TasksView.vue'),
    meta: { layout: 'main', heading: 'Планирование' }
  },
  {
    path: '/summaries',
    name: 'summaries',
    component: () => import('@/modules/summaries/views/SummariesView.vue'),
    meta: { layout: 'main', heading: 'Саммари' }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/pages/NotFoundPage.vue'),
    meta: { layout: 'main', heading: 'Страница не найдена' }
  }
]

export const router = createRouter({
  history: createWebHistory(),
  routes
})
