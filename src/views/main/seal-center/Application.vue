<template>
  <div class="application-container">
    <h1 class="text-2xl font-bold text-gray-800 mb-6">用章申请</h1>
    <div class="bg-white rounded-lg shadow p-6">
      <p class="text-gray-600">用章申请页面</p>
      
      <div class="mt-6">
        <form class="space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">申请人</label>
              <input 
                type="text" 
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="请输入申请人姓名"
                readonly
                value="当前用户"
              />
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">申请日期</label>
              <input 
                type="date" 
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                :value="new Date().toISOString().split('T')[0]"
              />
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">用章类型</label>
              <select class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500">
                <option>请选择用章类型</option>
                <option>公司公章</option>
                <option>合同专用章</option>
                <option>财务专用章</option>
                <option>法人章</option>
              </select>
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">紧急程度</label>
              <select class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500">
                <option>普通</option>
                <option>紧急</option>
                <option>特急</option>
              </select>
            </div>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">用章事由</label>
            <textarea 
              rows="4"
              class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="请详细说明用章事由..."
            ></textarea>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">附件上传</label>
            <div class="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
              <div class="space-y-1 text-center">
                <svg class="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                  <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
                <div class="flex text-sm text-gray-600">
                  <label class="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500">
                    <span>上传文件</span>
                    <input type="file" class="sr-only" multiple>
                  </label>
                  <p class="pl-1">或拖拽到此处</p>
                </div>
                <p class="text-xs text-gray-500">PDF, DOC, XLS 最大 10MB</p>
              </div>
            </div>
          </div>
          
          <div class="flex justify-end space-x-3">
            <button 
              type="button"
              class="px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
            >
              保存草稿
            </button>
            <button 
              type="submit"
              class="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              提交申请
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
// 用章申请组件逻辑
</script>

<style scoped>
.application-container {
  /* 用章申请样式 */
}
</style>