<template>
  <div class="monitor-container">
    <h1 class="text-2xl font-bold text-gray-800 mb-6">流程监控</h1>
    <div class="bg-white rounded-lg shadow p-6">
      <p class="text-gray-600">流程监控页面</p>
      
      <div class="mt-4">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <div class="bg-white border border-gray-200 rounded-lg p-4">
            <div class="text-2xl font-bold text-blue-600">24</div>
            <div class="text-sm text-gray-600">总申请数</div>
          </div>
          <div class="bg-white border border-gray-200 rounded-lg p-4">
            <div class="text-2xl font-bold text-yellow-600">8</div>
            <div class="text-sm text-gray-600">待审批</div>
          </div>
          <div class="bg-white border border-gray-200 rounded-lg p-4">
            <div class="text-2xl font-bold text-green-600">14</div>
            <div class="text-sm text-gray-600">已批准</div>
          </div>
          <div class="bg-white border border-gray-200 rounded-lg p-4">
            <div class="text-2xl font-bold text-red-600">2</div>
            <div class="text-sm text-gray-600">已驳回</div>
          </div>
        </div>
        
        <div class="mb-6">
          <h2 class="text-lg font-semibold text-gray-800 mb-4">审批时效分析</h2>
          <div class="bg-gray-50 p-4 rounded-lg">
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm text-gray-600">1小时内完成</span>
              <span class="text-sm font-medium">65%</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-2">
              <div class="bg-blue-600 h-2 rounded-full" style="width: 65%"></div>
            </div>
            
            <div class="flex items-center justify-between mb-2 mt-3">
              <span class="text-sm text-gray-600">1-4小时完成</span>
              <span class="text-sm font-medium">25%</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-2">
              <div class="bg-green-600 h-2 rounded-full" style="width: 25%"></div>
            </div>
            
            <div class="flex items-center justify-between mb-2 mt-3">
              <span class="text-sm text-gray-600">超过4小时</span>
              <span class="text-sm font-medium">10%</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-2">
              <div class="bg-yellow-600 h-2 rounded-full" style="width: 10%"></div>
            </div>
          </div>
        </div>
        
        <div>
          <h2 class="text-lg font-semibold text-gray-800 mb-4">待办分布</h2>
          <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">审批人</th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">待办数量</th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">平均耗时</th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">超时数量</th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr>
                  <td class="px-6 py-4 whitespace-nowrap">张三</td>
                  <td class="px-6 py-4 whitespace-nowrap">3</td>
                  <td class="px-6 py-4 whitespace-nowrap">1.5小时</td>
                  <td class="px-6 py-4 whitespace-nowrap">0</td>
                </tr>
                <tr>
                  <td class="px-6 py-4 whitespace-nowrap">李四</td>
                  <td class="px-6 py-4 whitespace-nowrap">2</td>
                  <td class="px-6 py-4 whitespace-nowrap">2小时</td>
                  <td class="px-6 py-4 whitespace-nowrap">1</td>
                </tr>
                <tr>
                  <td class="px-6 py-4 whitespace-nowrap">王五</td>
                  <td class="px-6 py-4 whitespace-nowrap">3</td>
                  <td class="px-6 py-4 whitespace-nowrap">30分钟</td>
                  <td class="px-6 py-4 whitespace-nowrap">0</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// 流程监控组件逻辑
</script>

<style scoped>
.monitor-container {
  /* 流程监控样式 */
}
</style>