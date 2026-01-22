<template>
  <div class="done-container">
    <h1 class="text-2xl font-bold text-gray-800 mb-6">我的已办</h1>
    <div class="bg-white rounded-lg shadow p-6">
      <p class="text-gray-600">我的已办事项页面</p>
      
      <div class="mt-4">
        <div class="flex justify-between items-center mb-4">
          <div class="flex space-x-4">
            <input 
              type="text" 
              placeholder="搜索已办事项..." 
              class="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
            <select class="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500">
              <option>全部状态</option>
              <option>已批准</option>
              <option>已驳回</option>
            </select>
          </div>
          
          <div>
            <button class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
              导出
            </button>
          </div>
        </div>
        
        <div class="space-y-4">
          <div class="border border-gray-200 rounded-lg p-4 bg-gray-50">
            <div class="flex justify-between items-start">
              <div>
                <h3 class="text-lg font-medium text-gray-900">张三的合同用章申请</h3>
                <p class="text-sm text-gray-500 mt-1">申请人：张三 | 申请时间：2023-12-01 09:30</p>
                <p class="text-sm text-gray-500">审批时间：2023-12-01 10:15 | 审批人：您</p>
              </div>
              <div class="flex space-x-2">
                <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                  已批准
                </span>
              </div>
            </div>
            <div class="mt-4 flex justify-end">
              <button class="px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                详情
              </button>
            </div>
          </div>
          
          <div class="border border-gray-200 rounded-lg p-4 bg-gray-50">
            <div class="flex justify-between items-start">
              <div>
                <h3 class="text-lg font-medium text-gray-900">李四的新印章申请</h3>
                <p class="text-sm text-gray-500 mt-1">申请人：李四 | 申请时间：2023-12-01 14:20</p>
                <p class="text-sm text-gray-500">审批时间：2023-12-01 15:30 | 审批人：您</p>
              </div>
              <div class="flex space-x-2">
                <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
                  已驳回
                </span>
              </div>
            </div>
            <div class="mt-4 flex justify-end">
              <button class="px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                详情
              </button>
            </div>
          </div>
          
          <div class="border border-gray-200 rounded-lg p-4 bg-gray-50">
            <div class="flex justify-between items-start">
              <div>
                <h3 class="text-lg font-medium text-gray-900">王五的用章申请</h3>
                <p class="text-sm text-gray-500 mt-1">申请人：王五 | 申请时间：2023-12-02 10:15</p>
                <p class="text-sm text-gray-500">审批时间：2023-12-02 11:00 | 审批人：您</p>
              </div>
              <div class="flex space-x-2">
                <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                  已批准
                </span>
              </div>
            </div>
            <div class="mt-4 flex justify-end">
              <button class="px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                详情
              </button>
            </div>
          </div>
        </div>
        
        <div class="mt-6 flex items-center justify-between">
          <div class="text-sm text-gray-700">
            显示第 <span class="font-medium">1</span> 到 <span class="font-medium">5</span> 项，共 <span class="font-medium">24</span> 项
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
              3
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
// 我的已办组件逻辑
</script>

<style scoped>
.done-container {
  /* 我的已办样式 */
}
</style>