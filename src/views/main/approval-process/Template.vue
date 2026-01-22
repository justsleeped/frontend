<template>
  <div class="template-container">
    <h1 class="text-2xl font-bold text-gray-800 mb-6">流程模板</h1>
    <div class="bg-white rounded-lg shadow p-6">
      <p class="text-gray-600">流程模板页面</p>
      
      <div class="mt-4">
        <div class="flex justify-between items-center mb-4">
          <div class="flex space-x-4">
            <input 
              type="text" 
              placeholder="搜索模板..." 
              class="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
            <select class="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500">
              <option>全部类型</option>
              <option>用章申请</option>
              <option>印章申请</option>
              <option>其他</option>
            </select>
          </div>
          
          <div>
            <button class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
              新建模板
            </button>
          </div>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div class="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div class="flex justify-between items-start mb-4">
              <h3 class="text-lg font-medium text-gray-900">用章申请流程</h3>
              <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                系统
              </span>
            </div>
            <p class="text-sm text-gray-500 mb-4">适用于一般性用章申请，需部门经理审批</p>
            <div class="text-xs text-gray-400 mb-4">
              <p>审批节点：2个</p>
              <p>平均耗时：2小时</p>
            </div>
            <div class="flex justify-end space-x-2">
              <button class="text-sm text-blue-600 hover:text-blue-900">预览</button>
              <button class="text-sm text-blue-600 hover:text-blue-900">编辑</button>
              <button class="text-sm text-gray-400 hover:text-gray-600">删除</button>
            </div>
          </div>
          
          <div class="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div class="flex justify-between items-start mb-4">
              <h3 class="text-lg font-medium text-gray-900">重要合同审批</h3>
              <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                部门
              </span>
            </div>
            <p class="text-sm text-gray-500 mb-4">适用于重要合同签署，需多级审批</p>
            <div class="text-xs text-gray-400 mb-4">
              <p>审批节点：4个</p>
              <p>平均耗时：1天</p>
            </div>
            <div class="flex justify-end space-x-2">
              <button class="text-sm text-blue-600 hover:text-blue-900">预览</button>
              <button class="text-sm text-blue-600 hover:text-blue-900">编辑</button>
              <button class="text-sm text-gray-400 hover:text-gray-600">删除</button>
            </div>
          </div>
          
          <div class="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div class="flex justify-between items-start mb-4">
              <h3 class="text-lg font-medium text-gray-900">紧急用章流程</h3>
              <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">
                部门
              </span>
            </div>
            <p class="text-sm text-gray-500 mb-4">适用于紧急情况下的用章申请</p>
            <div class="text-xs text-gray-400 mb-4">
              <p>审批节点：1个</p>
              <p>平均耗时：30分钟</p>
            </div>
            <div class="flex justify-end space-x-2">
              <button class="text-sm text-blue-600 hover:text-blue-900">预览</button>
              <button class="text-sm text-blue-600 hover:text-blue-900">编辑</button>
              <button class="text-sm text-gray-400 hover:text-gray-600">删除</button>
            </div>
          </div>
          
          <div class="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div class="flex justify-between items-start mb-4">
              <h3 class="text-lg font-medium text-gray-900">印章刻制申请</h3>
              <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800">
                系统
              </span>
            </div>
            <p class="text-sm text-gray-500 mb-4">用于申请刻制新的印章</p>
            <div class="text-xs text-gray-400 mb-4">
              <p>审批节点：3个</p>
              <p>平均耗时：3天</p>
            </div>
            <div class="flex justify-end space-x-2">
              <button class="text-sm text-blue-600 hover:text-blue-900">预览</button>
              <button class="text-sm text-blue-600 hover:text-blue-900">编辑</button>
              <button class="text-sm text-gray-400 hover:text-gray-600">删除</button>
            </div>
          </div>
        </div>
        
        <div class="mt-6 flex items-center justify-between">
          <div class="text-sm text-gray-700">
            显示第 <span class="font-medium">1</span> 到 <span class="font-medium">8</span> 项，共 <span class="font-medium">15</span> 项
          </div>
          <div class="flex space-x-2">
            <button class="px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
              上一页
            </button>
            <button class="px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-blue-50 hover:bg-blue-100">
              1
            </button>
            <button class="px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
              2
            </button>
            <button class="px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
              下一页
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// 流程模板组件逻辑
</script>

<style scoped>
.template-container {
  /* 流程模板样式 */
}
</style>