import { createRouter, createWebHistory } from 'vue-router'
import StartPage from '../views/StartPage.vue'
import MainPage from '../views/MainPage.vue'



const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
  {
      path: '/',
      name: 'start',
      component: StartPage
    },
    {
      path: '/pakiety',
      name: 'pakiety',
      component: () => import('../views/PackagesView.vue')
    },
    {
       path: '/purchase-data',
      name: 'purchaseData',
      component: () => import('../views/PurchaseData.vue')
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: MainPage,
      meta: { requiresAuth: true }
    },
    {
      path: '/mojekonto',
      name: 'mojekonto',
      component: () => import('../views/MyAccount.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/stronaGłówna',
      name: 'mainPage',
      component: () => import('../views/MainPage.vue')
    },
    {
      path: '/grupy',
      name: 'groups',
      component: () => import('../views/GroupsPage.vue'),
       meta: { requiresAuth: true }
    },
    {
      path: '/statystyki',
      name: 'statistics',
      component: () => import('../views/StatisticsPage.vue'),
       meta: { requiresAuth: true }
    },
    {
      path: '/kalendarz',
      name: 'kalendarz',
      component: () => import('../views/CalendarPage.vue'),
       meta: { requiresAuth: true }
    },
    {
      path: '/przypisaneZadania',
      name: 'przypisaneZadania',
      component: () => import('../views/AssignedTasksPage.vue'),
       meta: { requiresAuth: true }
    },
    {
      path: '/uczen/:studentId/zadanie/:taskId',
      name: 'zadanieUcznia',
      component: () => import('../views/TaskView.vue'),
      props: true,
    }
  ],
})

export default router
