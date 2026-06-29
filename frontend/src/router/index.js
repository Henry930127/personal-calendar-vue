import { createRouter, createWebHistory } from 'vue-router'

import TodoList from '../views/TodoList.vue'
import Stats from '../views/Stats.vue'
import Logs from '../views/Logs.vue'
import About from '../views/About.vue'

const routes = [
  {
    path: '/',
    redirect: '/todos'
  },
  {
    path: '/todos',
    name: 'TodoList',
    component: TodoList
  },
  {
    path: '/stats',
    name: 'Stats',
    component: Stats
  },
  {
    path: '/logs',
    name: 'Logs',
    component: Logs
  },
  {
    path: '/about',
    name: 'About',
    component: About
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router