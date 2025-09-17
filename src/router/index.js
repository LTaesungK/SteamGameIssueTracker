import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import SubmitReport from '../views/SubmitReport.vue'
import Infographics from '../views/Infographics.vue'
const LoginSuccess = () => import('../views/LoginSuccess.vue')
const Logout = () => import('../views/Logout.vue')

const router = createRouter({
  history: createWebHistory(),
  routes: [
  { path: '/', component: Home },
  { path: '/infographics', component: Infographics},
  { path: '/submitreport', component: SubmitReport },
  { path: '/about', component: () => import('../views/About.vue') },
  { path: '/login-success', component: LoginSuccess },
  { path: '/logout', component: Logout },
  { path: '/report', component: () => import('../components/reportForm.vue') },
  ],
})

export default router
