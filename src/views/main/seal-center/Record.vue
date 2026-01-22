<template>
  <div class="record-container">
    <h1 class="text-2xl font-bold text-gray-800 mb-6">用章记录</h1>
    <div class="bg-white rounded-lg shadow p-6">
      <p class="text-gray-600">用章记录页面</p>
      
      <div class="mt-4">
        <div class="flex justify-between items-center mb-4">
          <div class="flex space-x-4">
            <input 
              type="text" 
              placeholder="搜索申请人..." 
              class="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
            <select class="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500">
              <option>全部状态</option>
              <option>已用章</option>
              <option>已归档</option>
            </select>
          </div>
          
          <div>
            <button class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
              导出记录
            </button>
          </div>
        </div>
        
        <div class="overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">申请编号</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">申请人</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">印章名称</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">申请时间</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">用章时间</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">状态</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">操作</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr>
                <td class="px-6 py-4 whitespace-nowrap">SY20231201001</td>
                <td class="px-6 py-4 whitespace-nowrap">张三</td>
                <td class="px-6 py-4 whitespace-nowrap">公司公章</td>
                <td class="px-6 py-4 whitespace-nowrap">2023-12-01 09:30</td>
                <td class="px-6 py-4 whitespace-nowrap">2023-12-01 14:20</td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                    已归档
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <button class="text-blue-600 hover:text-blue-900 mr-3">详情</button>
                  <button class="text-gray-600 hover:text-gray-900">打印</button>
                </td>
              </tr>
              <tr>
                <td class="px-6 py-4 whitespace-nowrap">SY20231202002</td>
                <td class="px-6 py-4 whitespace-nowrap">李四</td>
                <td class="px-6 py-4 whitespace-nowrap">合同专用章</td>
                <td class="px-6 py-4 whitespace-nowrap">2023-12-02 10:15</td>
                <td class="px-6 py-4 whitespace-nowrap">2023-12-02 15:45</td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                    已归档
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <button class="text-blue-600 hover:text-blue-900 mr-3">详情</button>
                  <button class="text-gray-600 hover:text-gray-900">打印</button>
                </td>
              </tr>
              <tr>
                <td class="px-6 py-4 whitespace-nowrap">SY20231203003</td>
                <td class="px-6 py-4 whitespace-nowrap">王五</td>
                <td class="px-6 py-4 whitespace-nowrap">财务专用章</td>
                <td class="px-6 py-4 whitespace-nowrap">2023-12-03 11:20</td>
                <td class="px-6 py-4 whitespace-nowrap">-</td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                    待归档
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <button class="text-blue-600 hover:text-blue-900 mr-3">详情</button>
                  <button class="text-gray-600 hover:text-gray-900">催办</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <div class="mt-6 flex items-center justify-between">
          <div class="text-sm text-gray-700">
            显示第 <span class="font-medium">1</span> 到 <span class="font-medium">10</span> 项，共 <span class="font-medium">32</span> 项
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
// 用章记录组件逻辑
</script>

<style scoped>
.record-container {
  /* 用章记录样式 */
}
</style>