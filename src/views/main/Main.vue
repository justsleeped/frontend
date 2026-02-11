<template>
  <el-container class="home-container">
    <el-aside
      :width="isCollapse ? '64px' : '180px'"
      class="sidebar"
      :style="{ minHeight: '100vh' }"
    >
      <div class="logo-container">
        <div v-if="!isCollapse" class="logo-text">
          <i class="fas fa-stamp text-blue-600 text-xl mr-2"></i>
          <span class="text-md font-bold text-gray-700">智能印章系统</span>
        </div>
        <div v-else class="logo-icon">
          <i class="fas fa-stamp text-blue-600 text-xl"></i>
        </div>
      </div>

      <el-menu
        :default-active="activeMenu"
        :default-openeds="defaultOpeneds"
        :collapse="isCollapse"
        :collapse-transition="false"
        :router="true"
        class="el-menu-vertical"
      >
        <el-menu-item index="/main/home">
          <el-icon><component :is="icons.HomeFilled" /></el-icon>
          <template #title>首页</template>
        </el-menu-item>

        <el-sub-menu index="/main/seal-center">
          <template #title>
            <el-icon><component :is="icons.Stamp" /></el-icon>
            <span>印章中心</span>
          </template>
          <el-menu-item index="/main/seal-center/archive">印章档案</el-menu-item>
          <el-menu-item index="/main/seal-center/application">用章申请</el-menu-item>
          <el-menu-item v-if="!isStudent" index="/main/seal-center/record">用章记录</el-menu-item>
        </el-sub-menu>

        <el-sub-menu v-if="!isStudent" index="/main/approval-process">
          <template #title>
            <el-icon><component :is="icons.Tickets" /></el-icon>
            <span>审批流程</span>
          </template>
          <el-menu-item index="/main/approval-process/todo">我的待办</el-menu-item>
          <el-menu-item index="/main/approval-process/done">我的已办</el-menu-item>
          <el-menu-item v-if="isAdmin" index="/main/approval-process/template">流程模板</el-menu-item>
          <el-menu-item index="/main/approval-process/monitor">流程监控</el-menu-item>
        </el-sub-menu>

        <el-sub-menu v-if="isAdmin" index="/main/user-permission">
          <template #title>
            <el-icon><component :is="icons.User" /></el-icon>
            <span>用户权限</span>
          </template>
          <el-menu-item index="/main/user-permission/role">角色管理</el-menu-item>
          <el-menu-item index="/main/user-permission/user">用户管理</el-menu-item>
          <el-menu-item index="/main/user-permission/permission">权限管理</el-menu-item>
        </el-sub-menu>
      </el-menu>
    </el-aside>

    <el-container>
      <el-header class="main-header">
        <div class="header-content">
          <div class="header-left">
            <el-icon @click="toggleCollapse" class="collapse-icon">
              <component :is="isCollapse ? icons.Expand : icons.Fold" />
            </el-icon>

            <el-breadcrumb separator="/" class="breadcrumb">
              <el-breadcrumb-item>{{ currentBreadcrumb[0] }}</el-breadcrumb-item>
              <el-breadcrumb-item v-if="currentBreadcrumb[1]">{{ currentBreadcrumb[1] }}</el-breadcrumb-item>
            </el-breadcrumb>
          </div>

          <div class="user-info">
            <span class="welcome-text">欢迎您，{{ userInfo?.realName || userInfo?.username || '用户' }}</span>
            <el-button type="danger" @click="handleLogout">退出登录</el-button>
          </div>
        </div>
      </el-header>

      <el-main class="main-content">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useUserStore } from '@/stores/userStore.js';
import { ElMessageBox } from 'element-plus';
import { HomeFilled, Stamp, Tickets, User as UserIcon, Fold, Expand } from '@element-plus/icons-vue';

const icons = {
  Fold,
  Expand,
  HomeFilled,
  Stamp,
  Tickets,
  User: UserIcon,
};

const router = useRouter();
const route = useRoute();
const userInfo = ref(null);
const isCollapse = ref(false);
const defaultOpeneds = ref(['/main/seal-center', '/main/approval-process', '/main/user-permission']);

const userStore = useUserStore();

const isStudent = computed(() => {
  const roles = userStore.getRole || [];
  try {
    const roleArray = typeof roles === 'string' ? JSON.parse(roles) : roles;
    return Array.isArray(roleArray) && roleArray.includes('STUDENT');
  } catch (e) {
    return false;
  }
});

const isAdmin = computed(() => {
  const roles = userStore.getRole || [];
  try {
    const roleArray = typeof roles === 'string' ? JSON.parse(roles) : roles;
    return Array.isArray(roleArray) && roleArray.includes('ADMIN');
  } catch (e) {
    return false;
  }
});

const breadcrumbMap = {
  '/main/home': ['首页'],
  '/main/seal-center/archive': ['印章中心', '印章档案'],
  '/main/seal-center/application': ['印章中心', '用章申请'],
  '/main/seal-center/record': ['印章中心', '用章记录'],
  '/main/approval-process/todo': ['审批流程', '我的待办'],
  '/main/approval-process/done': ['审批流程', '我的已办'],
  '/main/approval-process/template': ['审批流程', '流程模板'],
  '/main/approval-process/monitor': ['审批流程', '流程监控'],
  '/main/user-permission/role': ['用户权限', '角色管理'],
  '/main/user-permission/user': ['用户权限', '用户管理'],
  '/main/user-permission/permission': ['用户权限', '权限管理']
};

const activeMenu = computed(() => route.path);

const currentBreadcrumb = computed(() => {
  return breadcrumbMap[route.path] || ['首页'];
});

onMounted(async () => {
  if(userStore.isLoggedIn) {
    userInfo.value = {
      realName: userStore.getRealName,
      username: userStore.getRealName
    };
  } else {
    router.push('/login');
  }
});

const toggleCollapse = () => {
  isCollapse.value = !isCollapse.value;
};

const handleLogout = async () => {
  try {
    await ElMessageBox.confirm(
      '确定要退出登录吗？',
      '提示',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      }
    );
    
    const userStore = useUserStore();
    await userStore.logout();
    router.push('/login');
  } catch (error) {
    if (error !== 'cancel') {
      console.error('Logout error:', error);
    }
  }
};
</script>

<style scoped>
.home-container {
  height: 100vh;
}

.sidebar {
  background-color: #ffffff;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.1);
  z-index: 100;
}

.logo-container {
  display: flex;
  align-items: center;
  height: 60px;
  padding: 0 10px 0 20px;
  border-bottom: 1px solid #e6e6e6;
}

.logo-text {
  display: flex;
  align-items: center;
}

.logo-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
}

:deep(.el-menu) {
  border: none;
}

:deep(.el-menu-item.is-active) {
  background-color: #ecf5ff;
  color: #409eff;
}

.main-header {
  padding: 0;
  background-color: #ffffff;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);
  height: 60px;
  display: flex;
  align-items: center;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  width: 100%;
  height: 100%;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 15px;
}

.collapse-icon {
  cursor: pointer;
  font-size: 18px;
  color: #666;
}

.breadcrumb {
  margin-left: 10px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 16px;
}

.welcome-text {
  color: #606266;
}

.main-content {
  background-color: #f5f7fa;
  padding: 10px;
  height: calc(100vh - 60px);
  overflow-y: auto;
}
</style>
