<template>
  <div class="seal-archive-container">
    <h1 class="text-2xl font-bold text-gray-800 mb-6">印章档案</h1>
    <div class="bg-white rounded-lg shadow p-6">
      <p class="text-gray-600">印章档案管理页面</p>
      <div class="mt-4">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-lg font-semibold">印章列表</h2>
          <button class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
            新增印章
          </button>
        </div>
        
        <div class="overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">印章名称</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">类型</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">状态</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">保管人</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">操作</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr>
                <td class="px-6 py-4 whitespace-nowrap">公司公章</td>
                <td class="px-6 py-4 whitespace-nowrap">公章</td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                    正常
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">张三</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <button class="text-blue-600 hover:text-blue-900 mr-3">编辑</button>
                  <button class="text-red-600 hover:text-red-900">删除</button>
                </td>
              </tr>
              <tr>
                <td class="px-6 py-4 whitespace-nowrap">合同专用章</td>
                <td class="px-6 py-4 whitespace-nowrap">业务章</td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                    维护中
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">李四</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <button class="text-blue-600 hover:text-blue-900 mr-3">编辑</button>
                  <button class="text-red-600 hover:text-red-900">删除</button>
                </td>
              </tr>
              <tr>
                <td class="px-6 py-4 whitespace-nowrap">财务专用章</td>
                <td class="px-6 py-4 whitespace-nowrap">财务章</td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                    正常
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">王五</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <button class="text-blue-600 hover:text-blue-900 mr-3">编辑</button>
                  <button class="text-red-600 hover:text-red-900">删除</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// 印章档案组件逻辑
</script>

<style scoped>
.seal-archive-container {
  /* 印章档案样式 */
}
</style>