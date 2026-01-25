<template>
  <el-container class="home-container">
    <!-- 侧边栏 -->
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
        :router="false"
        @select="handleMenuSelect"
        class="el-menu-vertical"
      >
        <el-menu-item index="home">
          <el-icon><component :is="icons.HomeFilled" /></el-icon>
          <template #title>首页</template>
        </el-menu-item>

        <el-sub-menu index="seal-center">
          <template #title>
            <el-icon><component :is="icons.Stamp" /></el-icon>
            <span>印章中心</span>
          </template>
          <el-menu-item index="seal-center.archive">印章档案</el-menu-item>
          <el-menu-item index="seal-center.application">用章申请</el-menu-item>
          <el-menu-item index="seal-center.record">用章记录</el-menu-item>
        </el-sub-menu>

        <el-sub-menu index="approval-process">
          <template #title>
            <el-icon><component :is="icons.Tickets" /></el-icon>
            <span>审批流程</span>
          </template>
          <el-menu-item index="approval-process.todo">我的待办</el-menu-item>
          <el-menu-item index="approval-process.done">我的已办</el-menu-item>
          <el-menu-item index="approval-process.template">流程模板</el-menu-item>
          <el-menu-item index="approval-process.monitor">流程监控</el-menu-item>
        </el-sub-menu>

        <el-sub-menu index="user-permission">
          <template #title>
            <el-icon><component :is="icons.User" /></el-icon>
            <span>用户权限</span>
          </template>
          <el-menu-item index="user-permission.role">角色管理</el-menu-item>
          <el-menu-item index="user-permission.user">用户管理</el-menu-item>
          <el-menu-item index="user-permission.permission">权限管理</el-menu-item>
        </el-sub-menu>
      </el-menu>
    </el-aside>

    <!-- 主内容区 -->
    <el-container>
      <!-- 头部 -->
      <el-header class="main-header">
        <div class="header-content">
          <div class="header-left">
            <el-icon @click="toggleCollapse" class="collapse-icon">
              <component :is="isCollapse ? icons.Expand : icons.Fold" />
            </el-icon>

            <!-- 面包屑导航 -->
            <el-breadcrumb separator="/" class="breadcrumb">
              <el-breadcrumb-item>{{ getMenuBreadcrumb()[0] }}</el-breadcrumb-item>
              <el-breadcrumb-item v-if="getMenuBreadcrumb()[1]">{{ getMenuBreadcrumb()[1] }}</el-breadcrumb-item>
            </el-breadcrumb>
          </div>

          <div class="user-info">
            <span class="welcome-text">欢迎您，{{ userInfo?.realName || userInfo?.username || '用户' }}</span>
            <el-button type="danger" @click="handleLogout">退出登录</el-button>
          </div>
        </div>
      </el-header>

      <!-- 标签页 -->
      <el-tabs
        v-model="activeTab"
        type="card"
        closable
        @tab-remove="removeTab"
        class="tabs-container"
      >
        <el-tab-pane
          v-for="item in tabs"
          :key="item.name"
          :label="item.title"
          :name="item.name"
        >
        </el-tab-pane>
      </el-tabs>

      <!-- 内容区域 -->
      <el-main class="main-content">
        <div class="content-wrapper">
          <component :is="currentViewComponent" />
        </div>
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage, ElContainer, ElAside, ElHeader, ElMain, ElMenu, ElMenuItem, ElSubMenu, ElButton, ElIcon } from 'element-plus';
import { useUserStore } from '@/stores/userStore.js';
import { HomeFilled, Stamp, Tickets, User as UserIcon, Fold, Expand } from '@element-plus/icons-vue';

// 注册图标组件
const icons = {
  Fold,
  Expand,
  HomeFilled,
  Stamp,
  Tickets,
  User: UserIcon,
};

// 导入各视图组件
import HomeView from './HomeView.vue';
import SealArchive from '@/views/main/seal-center/SealArchive.vue';
import Application from '@/views/main/seal-center/Application.vue';
import Record from '@/views/main/seal-center/Record.vue';
import Todo from '@/views/main/approval-process/Todo.vue';
import Done from '@/views/main/approval-process/Done.vue';
import Template from '@/views/main/approval-process/Template.vue';
import Monitor from '@/views/main/approval-process/Monitor.vue';
import Role from '@/views/main/user-permission/Role.vue';
import UserComponent from '@/views/main/user-permission/User.vue';
import Permission from '@/views/main/user-permission/Permission.vue';

const router = useRouter();
const userInfo = ref(null);
const isCollapse = ref(false);
const activeMenu = ref('home');
const activeTab = ref('home');
const defaultOpeneds = ref(['seal-center', 'approval-process', 'user-permission']);
const tabs = ref([
  {
    title: '首页',
    name: 'home',
    component: 'HomeView'
  }
]);

// 根据当前菜单获取标题
const getMenuTitle = (menuKey) => {
  const titles = {
    'home': '首页',
    'seal-center.archive': '印章档案',
    'seal-center.application': '用章申请',
    'seal-center.record': '用章记录',
    'approval-process.todo': '我的待办',
    'approval-process.done': '我的已办',
    'approval-process.template': '流程模板',
    'approval-process.monitor': '流程监控',
    'user-permission.role': '角色管理',
    'user-permission.user': '用户管理',
    'user-permission.permission': '权限管理'
  };
  return titles[menuKey] || '首页';
};

// 根据当前菜单获取面包屑
const getMenuBreadcrumb = () => {
  const breadcrumbs = {
    'home': ['首页'],
    'seal-center': ['印章中心'],
    'seal-center.archive': ['印章中心', '印章档案'],
    'seal-center.application': ['印章中心', '用章申请'],
    'seal-center.record': ['印章中心', '用章记录'],
    'approval-process': ['审批流程'],
    'approval-process.todo': ['审批流程', '我的待办'],
    'approval-process.done': ['审批流程', '我的已办'],
    'approval-process.template': ['审批流程', '流程模板'],
    'approval-process.monitor': ['审批流程', '流程监控'],
    'user-permission': ['用户权限'],
    'user-permission.role': ['用户权限', '角色管理'],
    'user-permission.user': ['用户权限', '用户管理'],
    'user-permission.permission': ['用户权限', '权限管理']
  };
  return breadcrumbs[activeMenu.value] || ['首页'];
};

// 添加标签页
const addTab = (menuKey, title) => {
  const existingTab = tabs.value.find(tab => tab.name === menuKey);
  if (!existingTab) {
    let component;
    switch(menuKey) {
      case 'home':
        component = 'HomeView';
        break;
      case 'seal-center.archive':
        component = 'SealArchive';
        break;
      case 'seal-center.application':
        component = 'Application';
        break;
      case 'seal-center.record':
        component = 'Record';
        break;
      case 'approval-process.todo':
        component = 'Todo';
        break;
      case 'approval-process.done':
        component = 'Done';
        break;
      case 'approval-process.template':
        component = 'Template';
        break;
      case 'approval-process.monitor':
        component = 'Monitor';
        break;
      case 'user-permission.role':
        component = 'Role';
        break;
      case 'user-permission.user':
        component = 'UserComponent';
        break;
      case 'user-permission.permission':
        component = 'Permission';
        break;
      default:
        component = 'HomeView';
    }

    tabs.value.push({
      title: title,
      name: menuKey,
      component: component
    });
  }
  activeTab.value = menuKey;
};

// 移除标签页
const removeTab = (targetName) => {
  const tabIndex = tabs.value.findIndex(tab => tab.name === targetName);
  if (tabs.value.length === 1) {
    // 如果只有一个标签页，则不能关闭
    return;
  }

  if (targetName === activeTab.value) {
    // 如果关闭的是当前激活的标签页
    const nextTabIndex = Math.min(tabIndex, tabs.value.length - 2);
    if (nextTabIndex >= 0) {
      activeTab.value = tabs.value[nextTabIndex].name;
    }
  }

  tabs.value = tabs.value.filter(tab => tab.name !== targetName);
};

// 菜单选择事件
const handleMenuSelect = (key) => {
  activeMenu.value = key;
  addTab(key, getMenuTitle(key));
};

// 当前显示的组件
const currentViewComponent = computed(() => {
  const currentTab = tabs.value.find(tab => tab.name === activeTab.value);
  if (!currentTab) return HomeView;

  switch(currentTab.component) {
    case 'HomeView':
      return HomeView;
    case 'SealArchive':
      return SealArchive;
    case 'Application':
      return Application;
    case 'Record':
      return Record;
    case 'Todo':
      return Todo;
    case 'Done':
      return Done;
    case 'Template':
      return Template;
    case 'Monitor':
      return Monitor;
    case 'Role':
      return Role;
    case 'UserComponent':
      return UserComponent;
    case 'Permission':
      return Permission;
    default:
      return HomeView;
  }
});

// 获取用户信息
onMounted(async () => {
  const userStore = useUserStore();
  if(userStore.isLoggedIn) {
    userInfo.value = {
      realName: userStore.getRealName,
      username: userStore.getRealName
    };
  } else {
    router.push('/login');
  }
});

// 切换侧边栏展开/收起
const toggleCollapse = () => {
  isCollapse.value = !isCollapse.value;
};



// 登出处理函数
const handleLogout = async () => {
  try {
    // 清除本地状态
    const userStore = useUserStore();
    userStore.logout();

    // 重定向到登录页
    router.push('/login');
  } catch (error) {
    console.error('Logout error:', error);
    ElMessage.error('登出失败，请重试');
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

.collapse-btn {
  color: #666;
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

.tabs-container {
  flex-shrink: 0;
}

:deep(.el-tabs__header) {
  margin: 0;
  border-bottom: 1px solid #dcdfe6;
}

:deep(.el-tabs__nav-wrap)::after {
  height: 1px;
}

:deep(.el-tabs__item) {
  height: 40px;
  line-height: 40px;
  color: #606266;
}

:deep(.el-tabs__item.is-active) {
  color: #409eff;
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
}

.content-wrapper {
  background-color: #ffffff;
  border-radius: 4px;
  padding: 20px;
  height: 100%;
  box-sizing: border-box;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}
</style>
