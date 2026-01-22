<template>
  <div class="home-view">
    <h1 class="text-2xl font-bold text-gray-800 mb-6">智能印章管控系统 - 首页</h1>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div class="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg shadow p-6 text-white">
        <div class="flex items-center">
          <i class="fas fa-stamp text-3xl mr-4"></i>
          <div>
            <div class="text-3xl font-bold">12</div>
            <div class="text-blue-100">印章数量</div>
          </div>
        </div>
      </div>
      
      <div class="bg-gradient-to-r from-green-500 to-green-600 rounded-lg shadow p-6 text-white">
        <div class="flex items-center">
          <i class="fas fa-tasks text-3xl mr-4"></i>
          <div>
            <div class="text-3xl font-bold">5</div>
            <div class="text-green-100">待审批</div>
          </div>
        </div>
      </div>
      
      <div class="bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-lg shadow p-6 text-white">
        <div class="flex items-center">
          <i class="fas fa-history text-3xl mr-4"></i>
          <div>
            <div class="text-3xl font-bold">8</div>
            <div class="text-yellow-100">本月使用</div>
          </div>
        </div>
      </div>
      
      <div class="bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg shadow p-6 text-white">
        <div class="flex items-center">
          <i class="fas fa-users text-3xl mr-4"></i>
          <div>
            <div class="text-3xl font-bold">24</div>
            <div class="text-purple-100">用户数</div>
          </div>
        </div>
      </div>
    </div>
    
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div class="bg-white rounded-lg shadow p-6">
        <h2 class="text-lg font-semibold text-gray-800 mb-4">最近活动</h2>
        <ul class="space-y-3">
          <li class="flex items-start">
            <i class="fas fa-circle text-blue-500 text-xs mt-1.5 mr-3"></i>
            <div>
              <p class="font-medium text-gray-700">张三 申请使用合同章</p>
              <p class="text-sm text-gray-500">2分钟前</p>
            </div>
          </li>
          <li class="flex items-start">
            <i class="fas fa-circle text-green-500 text-xs mt-1.5 mr-3"></i>
            <div>
              <p class="font-medium text-gray-700">李四 的用章申请已批准</p>
              <p class="text-sm text-gray-500">15分钟前</p>
            </div>
          </li>
          <li class="flex items-start">
            <i class="fas fa-circle text-yellow-500 text-xs mt-1.5 mr-3"></i>
            <div>
              <p class="font-medium text-gray-700">王五 提交了新印章申请</p>
              <p class="text-sm text-gray-500">1小时前</p>
            </div>
          </li>
          <li class="flex items-start">
            <i class="fas fa-circle text-red-500 text-xs mt-1.5 mr-3"></i>
            <div>
              <p class="font-medium text-gray-700">赵六 的申请被驳回</p>
              <p class="text-sm text-gray-500">2小时前</p>
            </div>
          </li>
        </ul>
      </div>
      
      <div class="bg-white rounded-lg shadow p-6">
        <h2 class="text-lg font-semibold text-gray-800 mb-4">快速操作</h2>
        <div class="grid grid-cols-2 gap-4">
          <button class="flex flex-col items-center justify-center p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
            <i class="fas fa-file-alt text-blue-600 text-2xl mb-2"></i>
            <span class="text-gray-700">新建申请</span>
          </button>
          <button class="flex flex-col items-center justify-center p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
            <i class="fas fa-tasks text-green-600 text-2xl mb-2"></i>
            <span class="text-gray-700">待办审批</span>
          </button>
          <button class="flex flex-col items-center justify-center p-4 bg-yellow-50 rounded-lg hover:bg-yellow-100 transition-colors">
            <i class="fas fa-history text-yellow-600 text-2xl mb-2"></i>
            <span class="text-gray-700">使用记录</span>
          </button>
          <button class="flex flex-col items-center justify-center p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors">
            <i class="fas fa-cog text-purple-600 text-2xl mb-2"></i>
            <span class="text-gray-700">系统设置</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// 首页组件逻辑
</script>

<style scoped>
.home-view {
  /* 首页样式 */
}
</style>