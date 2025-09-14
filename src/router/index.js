import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Current from '../views/Current.vue'
import Infographics from '../views/Infographics.vue'
const LoginSuccess = () => import('../views/LoginSuccess.vue')
const Logout = () => import('../views/Logout.vue')   // 👈 make sure this path is right

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/infographics', component: Infographics},
    { path: '/current', component: Current },
    { path: '/about', component: () => import('../views/About.vue') },
    { path: '/login-success', component: LoginSuccess },
    { path: '/logout', component: Logout },          // 👈 this is the new route
  ],
})

export default router
