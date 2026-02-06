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
    beforeEnter: requireAuth,
    redirect: '/main/home',
    children: [
      {
        path: 'home',
        name: 'Home',
        component: () => import('../views/main/HomeView.vue')
      },
      {
        path: 'seal-center/archive',
        name: 'SealArchive',
        component: () => import('../views/main/seal-center/SealArchive.vue')
      },
      {
        path: 'seal-center/application',
        name: 'Application',
        component: () => import('../views/main/seal-center/Application.vue')
      },
      {
        path: 'seal-center/record',
        name: 'Record',
        component: () => import('../views/main/seal-center/Record.vue')
      },
      {
        path: 'approval-process/todo',
        name: 'Todo',
        component: () => import('../views/main/approval-process/Todo.vue')
      },
      {
        path: 'approval-process/done',
        name: 'Done',
        component: () => import('../views/main/approval-process/Done.vue')
      },
      {
        path: 'approval-process/template',
        name: 'Template',
        component: () => import('../views/main/approval-process/Template.vue')
      },
      {
        path: 'approval-process/monitor',
        name: 'Monitor',
        component: () => import('../views/main/approval-process/Monitor.vue')
      },
      {
        path: 'user-permission/role',
        name: 'Role',
        component: () => import('../views/main/user-permission/Role.vue')
      },
      {
        path: 'user-permission/user',
        name: 'User',
        component: () => import('../views/main/user-permission/User.vue')
      },
      {
        path: 'user-permission/permission',
        name: 'Permission',
        component: () => import('../views/main/user-permission/Permission.vue')
      }
    ]
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    beforeEnter: redirectToDashboard
  },
  {
    path: '/register',
    name: 'Register',
    component: Register,
    beforeEnter: redirectToDashboard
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
