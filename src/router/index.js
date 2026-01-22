import { createRouter, createWebHistory } from 'vue-router'
import Land from '../views/Land.vue'
import Main from '../views/main/Main.vue'
import Login from '../views/auth/Login.vue'
import Register from '../views/auth/Register.vue'
import ForgotPassword from '../views/auth/ForgotPassword.vue'
import { requireAuth, redirectToDashboard } from '../middleware/auth.js'

const routes = [
  {
    path: '/',
    name: 'Land',
    component: Land,
  },
  {
    path: '/main',
    name: 'Main',
    component: Main,
    beforeEnter: requireAuth // 需要登录才能访问
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    beforeEnter: redirectToDashboard // 如果已登录则重定向到主页
  },
  {
    path: '/register',
    name: 'Register',
    component: Register,
    beforeEnter: redirectToDashboard // 如果已登录则重定向到主页
  },
  {
    path: '/forgot-password',
    name: 'ForgotPassword',
    component: ForgotPassword
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router