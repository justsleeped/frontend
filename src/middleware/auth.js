import { useUserStore } from '@/stores/userStore.js';

// 路由守卫：检查用户是否已登录
export const requireAuth = (to, from, next) => {
  const userStore = useUserStore();

  if (userStore.isLoggedIn) {
    next(); // 用户已登录，允许访问
  } else {
    // 用户未登录，重定向到登录页
    next({
      path: '/login',
      query: { redirect: to.fullPath } // 保存原始目标路径
    });
  }
};

// 路由守卫：如果已登录则重定向到主页
export const redirectToDashboard = (to, from, next) => {
  const userStore = useUserStore();

  if (userStore.isLoggedIn) {
    // 用户已登录，重定向到主页
    next('/main');
  } else {
    // 用户未登录，允许访问登录/注册页面
    next();
  }
};
