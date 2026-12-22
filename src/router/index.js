import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import ReservationView from '../views/ReservationView.vue'
import TableAvailabilityView from '../views/TableAvailabilityView.vue'
import ManageReservationsView from '../views/ManageReservationsView.vue'
import DashboardView from '../views/DashboardView.vue'
import ContactView from '../views/ContactView.vue'
import FeedbackView from '../views/FeedbackView.vue'
import LoginView from '../views/LoginView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { title: 'Home' },
  },
  {
    path: '/reserve',
    name: 'reserve',
    component: ReservationView,
    meta: { title: 'Book a Table' },
  },
  {
    path: '/tables',
    name: 'tables',
    component: TableAvailabilityView,
    meta: { title: 'Table Availability' },
  },
  {
    path: '/manage',
    name: 'manage',
    component: ManageReservationsView,
    meta: { title: 'Manage Reservations' },
  },
  {
    path: '/dashboard',
    name: 'dashboard',
    component: DashboardView,
    meta: { title: 'Staff Dashboard' },
  },
  {
    path: '/contact',
    name: 'contact',
    component: ContactView,
    meta: { title: 'Contact Us' },
  },
  {
    path: '/feedback',
    name: 'feedback',
    component: FeedbackView,
    meta: { title: 'Guest Feedback' },
  },
  {
    path: '/login',
    name: 'login',
    component: LoginView,
    meta: { title: 'Staff Login' },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

router.afterEach((to) => {
  const pageTitle = to.meta?.title ? `${to.meta.title} | Olive & Ember` : 'Olive & Ember'
  document.title = pageTitle
})

export default router
