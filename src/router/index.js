import { createRouter, createWebHistory } from 'vue-router'
import { useAuth } from '../stores/auth.js'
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
  { path: '/admin-settings', component: () => import('../views/AdminSettings.vue') },
  { path: '/submitreport', component: SubmitReport },
  { path: '/about', component: () => import('../views/About.vue') },
  { path: '/login-success', component: LoginSuccess },
  { path: '/logout', component: Logout },
  { path: '/report', component: () => import('../components/reportForm.vue') },
  ],
})

export default router

router.beforeEach((to, from, next) => {
  try {
    const { user } = useAuth()
    if ((to.path === '/infographics' || to.path === '/admin-settings') && !user.value?.isAdmin) {
      return next({ path: '/' })
    }
  } catch (e) {
  }
  return next()
})
