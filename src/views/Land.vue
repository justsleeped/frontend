<template>
  <div class="bg-background text-gray-800 relative overflow-hidden">
    <!-- 动画背景元素 -->
    <div class="absolute inset-0 overflow-hidden z-0">
      <!-- 大型浮动形状 -->
      <div class="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div class="absolute top-1/3 right-1/4 w-72 h-72 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div class="absolute bottom-1/4 left-1/3 w-60 h-60 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      
      <!-- 浮动几何元素 -->
      <div class="absolute top-20 left-10 w-16 h-16 rotate-45 border border-blue-200 opacity-20 animate-pulse-slow"></div>
      <div class="absolute top-1/2 right-20 w-12 h-12 rotate-12 border border-indigo-200 opacity-20 animate-pulse-slow animation-delay-3000"></div>
      <div class="absolute bottom-40 left-1/4 w-20 h-20 rounded-full border border-purple-200 opacity-20 animate-pulse-slow animation-delay-6000"></div>
    </div>
    
    <!-- 页眉/导航 -->
    <header class="land-header fixed top-4 left-4 right-4 rounded-xl shadow-md z-50 px-8 py-4">
      <div class="container mx-auto flex justify-between items-center">
        <div class="flex items-center space-x-2">
          <div class="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
            <i class="fas fa-stamp text-primary"></i>
          </div>
          <span class="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">智能印章管控系统</span>
        </div>
        
        <nav class="hidden md:flex space-x-8">
          <a href="#features" class="font-medium hover:text-primary transition-colors">系统特性</a>
          <a href="#tech" class="font-medium hover:text-primary transition-colors">技术架构</a>
          <a href="#workflow" class="font-medium hover:text-primary transition-colors">工作流程</a>
          <a href="#security" class="font-medium hover:text-primary transition-colors">安全保障</a>
        </nav>
        
        <div class="flex items-center space-x-4">
          <router-link to="/login" class="px-4 py-2 rounded-lg font-medium text-primary hover:bg-blue-50 transition-colors">登录</router-link>
          <router-link to="/register" class="px-4 py-2 rounded-lg font-medium text-primary hover:bg-blue-50 transition-colors">注册</router-link>
        </div>
      </div>
    </header>
    
    <!-- 固定头部的间距 -->
    <div class="h-20"></div> <!-- 这里创建与头部高度相等的空间 -->

    <!-- 带有视差效果的区域 -->
    <section id="hero" class="h-[calc(100vh-5rem)] flex items-center relative" 
             style="background: linear-gradient(135deg, #F5F7FA 0%, #FFFFFF 100%);">
      <!-- 视差背景元素 -->
      <div class="absolute inset-0 overflow-hidden">
        <div class="parallax-element absolute top-1/3 left-1/4 w-8 h-8 rounded-full bg-blue-200 opacity-40" style="transform: translateZ(0)"></div>
        <div class="parallax-element absolute top-1/4 right-1/3 w-6 h-6 rounded-full bg-indigo-200 opacity-40" style="transform: translateZ(0)"></div>
        <div class="parallax-element absolute bottom-1/3 left-1/2 w-10 h-10 rounded-full bg-purple-200 opacity-40" style="transform: translateZ(0)"></div>
        <div class="parallax-element absolute top-2/3 right-1/4 w-5 h-5 rounded-full bg-blue-300 opacity-40" style="transform: translateZ(0)"></div>
      </div>
      
      <div class="container mx-auto px-4 text-center max-w-4xl pt-16 relative z-10">
        <h1 class="text-4xl md:text-6xl font-bold mb-6 gap-2 flex flex-col items-center">
          <span class="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">基于RBAC与工作流引擎</span>
          <br>
          <span class="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">智能印章管控系统</span>
        </h1>
        <p class="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
          面向校企的合规、安全、高效印章管理解决方案，结合物联网技术实现物理章与电子章统一管控。
        </p>
        <div class="flex flex-col sm:flex-row justify-center gap-4">
          <router-link to="/register" class="px-8 py-4 bg-gradient-to-r from-blue-50 to-blue-100 backdrop-blur-sm rounded-xl font-semibold text-blue-700 hover:from-blue-100 hover:to-blue-200 transition-all border border-blue-200 flex items-center justify-center cursor-pointer">
            <i class="fas fa-external-link-alt mr-2"></i> 申请试用
          </router-link>
          <button class="px-8 py-4 bg-gradient-to-r from-blue-50 to-blue-100 backdrop-blur-sm rounded-xl font-semibold text-blue-700 hover:from-blue-100 hover:to-blue-200 transition-all border border-blue-200">
            <i class="fas fa-play-circle mr-2"></i> 演示视频
          </button>
        </div>
      </div>
      </section>

    <!-- 技术栈区域 -->
    <section id="tech" class="pt-20 pb-16 bg-white fade-in-element">
      <div class="container mx-auto px-12">
        <div class="text-center mb-16 fade-in-element">
          <h2 class="text-3xl md:text-4xl font-bold mb-4">先进技术架构</h2>
          <p class="text-gray-600 max-w-2xl mx-auto">采用现代化技术栈，确保系统的高性能、可扩展性和安全性。</p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div class="soft-card bg-white p-8 border border-border fade-in-element" 
               style="transition: all 0.3s ease; border-radius: 16px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);">
            <div class="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center mb-6">
              <i class="fas fa-cogs text-2xl text-primary"></i>
            </div>
            <h3 class="text-xl font-bold mb-3">Spring Boot</h3>
            <p class="text-gray-600">企业级后端框架，提供稳定可靠的RESTful API服务，支持微服务架构。</p>
          </div>
          
          <div class="soft-card bg-white p-8 border border-border fade-in-element" 
               style="transition: all 0.3s ease; border-radius: 16px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);">
            <div class="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center mb-6">
              <i class="fab fa-vuejs text-2xl text-primary"></i>
            </div>
            <h3 class="text-xl font-bold mb-3">Vue全家桶</h3>
            <p class="text-gray-600">现代化前端框架，搭配Vuex、Vue Router等生态工具，构建响应式用户界面。</p>
          </div>
          
          <div class="soft-card bg-white p-8 border border-border fade-in-element" 
               style="transition: all 0.3s ease; border-radius: 16px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);">
            <div class="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center mb-6">
              <i class="fas fa-wind text-2xl text-primary"></i>
            </div>
            <h3 class="text-xl font-bold mb-3">Flowable</h3>
            <p class="text-gray-600">企业级工作流引擎，支持复杂业务流程定义与执行，确保审批流程合规。</p>
          </div>
          
          <div class="soft-card bg-white p-8 border border-border fade-in-element" 
               style="transition: all 0.3s ease; border-radius: 16px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);">
            <div class="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center mb-6">
              <i class="fas fa-microchip text-2xl text-primary"></i>
            </div>
            <h3 class="text-xl font-bold mb-3">智能物联柜</h3>
            <p class="text-gray-600">搭载智能物联网柜门，实时监控印章使用状态，确保物理印章安全可控。</p>
          </div>
        </div>
      </div>
      </section>

    <!-- 特性区域 -->
    <section id="features" class="py-16 gradient-bg fade-in-element" 
             style="background: linear-gradient(135deg, #F5F7FA 0%, #FFFFFF 100%);">
      <div class="container mx-auto px-12">
        <div class="text-center mb-16 fade-in-element">
          <h2 class="text-3xl md:text-4xl font-bold mb-4">核心功能特性</h2>
          <p class="text-gray-600 max-w-2xl mx-auto">专注于印章管理的核心需求，提供全面的功能覆盖。</p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div class="soft-card bg-white p-8 border border-border fade-in-element" 
               style="transition: all 0.3s ease; border-radius: 16px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);">
            <div class="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center mb-6">
              <i class="fas fa-user-lock text-2xl text-primary"></i>
            </div>
            <h3 class="text-xl font-bold mb-3">RBAC权限控制</h3>
            <p class="text-gray-600">基于角色的访问控制模型，细粒度权限管理，确保印章操作的合规性与安全性。</p>
          </div>
          
          <div class="soft-card bg-white p-8 border border-border fade-in-element" 
               style="transition: all 0.3s ease; border-radius: 16px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);">
            <div class="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center mb-6">
              <i class="fas fa-file-signature text-2xl text-primary"></i>
            </div>
            <h3 class="text-xl font-bold mb-3">OA审批流程</h3>
            <p class="text-gray-600">集成OA系统审批流程，实现印章申请的规范化管理，提升工作效率。</p>
          </div>
          
          <div class="soft-card bg-white p-8 border border-border fade-in-element" 
               style="transition: all 0.3s ease; border-radius: 16px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);">
            <div class="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center mb-6">
              <i class="fas fa-stamp text-2xl text-primary"></i>
            </div>
            <h3 class="text-xl font-bold mb-3">电子章管理</h3>
            <p class="text-gray-600">支持电子印章的生成、使用、废止全生命周期管理，确保电子文档法律效力。</p>
          </div>
          
          <div class="soft-card bg-white p-8 border border-border fade-in-element" 
               style="transition: all 0.3s ease; border-radius: 16px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);">
            <div class="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center mb-6">
              <i class="fas fa-box-open text-2xl text-primary"></i>
            </div>
            <h3 class="text-xl font-bold mb-3">物理章管控</h3>
            <p class="text-gray-600">通过智能物联柜实现物理印章的智能化管理，记录每次使用轨迹。</p>
          </div>
          
          <div class="soft-card bg-white p-8 border border-border fade-in-element" 
               style="transition: all 0.3s ease; border-radius: 16px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);">
            <div class="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center mb-6">
              <i class="fas fa-chart-line text-2xl text-primary"></i>
            </div>
            <h3 class="text-xl font-bold mb-3">数据可视化</h3>
            <p class="text-gray-600">提供印章使用统计、流程分析等多维度数据报表，辅助决策优化。</p>
          </div>
          
          <div class="soft-card bg-white p-8 border border-border fade-in-element" 
               style="transition: all 0.3s ease; border-radius: 16px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);">
            <div class="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center mb-6">
              <i class="fas fa-shield-alt text-2xl text-primary"></i>
            </div>
            <h3 class="text-xl font-bold mb-3">安全审计</h3>
            <p class="text-gray-600">完整操作日志记录，支持追溯查询，满足监管审计要求。</p>
          </div>
        </div>
      </div>
      </section>

    <!-- 工作流程区域 -->
    <section id="workflow" class="py-16 bg-white fade-in-element">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12 fade-in-element">
          <h2 class="text-3xl md:text-4xl font-bold mb-4">智能工作流程</h2>
          <p class="text-gray-600 max-w-2xl mx-auto">基于Flowable工作流引擎，实现印章使用的全流程自动化管理。</p>
        </div>
        
        <div class="bg-white rounded-2xl shadow-xl p-6 max-w-6xl mx-auto fade-in-element">
          <div class="flex justify-between items-center mb-8">
            <h3 class="text-2xl font-bold">印章申请审批流程</h3>
          </div>
          
          <div v-if="loading" class="text-center py-8">
            <i class="fas fa-spinner fa-spin text-3xl text-gray-400"></i>
            <p class="text-gray-500 mt-2">加载中...</p>
          </div>
          
          <div v-else-if="applyList.length === 0" class="text-center py-8">
            <i class="fas fa-inbox text-3xl text-gray-400"></i>
            <p class="text-gray-500 mt-2">暂无申请记录</p>
          </div>
          
          <div v-else class="space-y-4">
            <div v-for="apply in applyList" :key="apply.id" class="flex items-center p-4 border border-border rounded-xl hover:bg-gray-50 transition-colors cursor-pointer fade-in-element">
              <div class="w-3 h-3 rounded-full mr-4" :class="getStatusDotColor(apply.status)"></div>
              <div class="flex-1">
                <div class="font-medium">{{ apply.applicantName }}</div>
                <div class="text-sm text-gray-500">申请使用{{ apply.sealName }} - {{ apply.reason }}</div>
              </div>
              <div class="text-sm text-gray-500">{{ formatTime(apply.applyTime) }}</div>
              <span class="ml-4 px-3 py-1 rounded-full text-sm" :style="{ backgroundColor: getStatusColor(apply.status), color: 'white' }">
                {{ apply.statusName }}
              </span>
            </div>
          </div>
          
          <div class="mt-8 text-center fade-in-element">
            <router-link to="/main/seal-center/application" class="inline-flex items-center text-primary font-medium hover:text-blue-700">
              查看全部申请 <i class="fas fa-arrow-right ml-2"></i>
            </router-link>
          </div>
        </div>
      </div>
      </section>

    <!-- 安全与合规区域 -->
    <section id="security" class="py-16 gradient-bg fade-in-element" 
             style="background: linear-gradient(135deg, #F5F7FA 0%, #FFFFFF 100%);">
      <div class="container mx-auto px-12">
        <div class="text-center mb-16 fade-in-element">
          <h2 class="text-3xl md:text-4xl font-bold mb-4">安全与合规保障</h2>
          <p class="text-gray-600 max-w-2xl mx-auto">严格按照政企/金融级安全标准设计，确保系统合规运行。</p>
        </div>
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div class="space-y-8">
            <div class="flex items-start fade-in-element">
              <div class="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mr-4 flex-shrink-0">
                <i class="fas fa-lock text-xl text-primary"></i>
              </div>
              <div>
                <h3 class="text-xl font-bold mb-2">多重加密保护</h3>
                <p class="text-gray-600">采用国密算法对印章数据进行加密存储，确保敏感信息安全。</p>
              </div>
            </div>
            
            <div class="flex items-start fade-in-element">
              <div class="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mr-4 flex-shrink-0">
                <i class="fas fa-history text-xl text-primary"></i>
              </div>
              <div>
                <h3 class="text-xl font-bold mb-2">全程审计追踪</h3>
                <p class="text-gray-600">完整记录印章申请、审批、使用、归还全过程，支持追溯查询。</p>
              </div>
            </div>
            
            <div class="flex items-start fade-in-element">
              <div class="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mr-4 flex-shrink-0">
                <i class="fas fa-fingerprint text-xl text-primary"></i>
              </div>
              <div>
                <h3 class="text-xl font-bold mb-2">生物识别认证</h3>
                <p class="text-gray-600">支持指纹、人脸识别等生物特征认证，确保操作人员身份真实性。</p>
              </div>
            </div>
            
            <div class="flex items-start fade-in-element">
              <div class="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mr-4 flex-shrink-0">
                <i class="fas fa-shield-alt text-xl text-primary"></i>
              </div>
              <div>
                <h3 class="text-xl font-bold mb-2">合规风险控制</h3>
                <p class="text-gray-600">内置风险控制机制，防止违规用印，满足内控合规要求。</p>
              </div>
            </div>
          </div>
          
          <div class="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 border border-border fade-in-element">
            <div class="bg-white rounded-xl shadow-lg overflow-hidden">
              <div class="bg-gray-100 px-4 py-2 flex items-center">
                <div class="flex space-x-1.5">
                  <div class="w-3 h-3 rounded-full bg-red-400"></div>
                  <div class="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div class="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div class="text-xs text-gray-500 flex-1 text-center">印章管理系统仪表板</div>
              </div>
              <div class="p-4">
                <div class="flex justify-between mb-4 fade-in-element">
                  <div class="text-sm font-medium">印章使用统计</div>
                  <div class="text-xs text-gray-500">最近24小时</div>
                </div>
                
                <div v-if="sealLoading" class="text-center py-8">
                  <i class="fas fa-spinner fa-spin text-2xl text-gray-400"></i>
                  <p class="text-gray-500 mt-2 text-sm">加载中...</p>
                </div>
                
                <div v-else-if="sealList.length === 0" class="text-center py-8">
                  <i class="fas fa-inbox text-2xl text-gray-400"></i>
                  <p class="text-gray-500 mt-2 text-sm">暂无印章数据</p>
                </div>
                
                <div v-else class="space-y-3">
                  <div v-for="(seal, index) in sealList" :key="seal.id" class="fade-in-element">
                    <div class="flex justify-between text-sm mb-1">
                      <span>{{ seal.name }}</span>
                      <span>{{ seal.usageCount || Math.floor(Math.random() * 50) + 1 }}次使用</span>
                    </div>
                    <div class="w-full bg-gray-200 rounded-full h-2">
                      <div class="h-2 rounded-full" 
                           :class="getBarColor(index)"
                           :style="{ width: getBarWidth(seal.usageCount || Math.floor(Math.random() * 50) + 1) }"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </section>

    <!-- 优势区域 -->
    <section class="py-16 bg-white fade-in-element">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12 fade-in-element">
          <h2 class="text-3xl md:text-4xl font-bold mb-4">选择我们的优势</h2>
          <p class="text-gray-600 max-w-2xl mx-auto">为校企客户提供专业、可靠的印章管理解决方案。</p>
        </div>
        
        <div class="max-w-4xl mx-auto">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="bg-white rounded-xl p-6 text-center soft-card border border-border fade-in-element" 
                 style="transition: all 0.3s ease; border-radius: 16px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);">
              <div class="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center mx-auto mb-4">
                <i class="fas fa-gavel text-2xl text-primary"></i>
              </div>
              <h3 class="text-xl font-bold mb-2">合规保障</h3>
              <p class="text-gray-600">严格遵循国家法律法规及行业规范，确保印章使用的合规性。</p>
            </div>
            
            <div class="bg-white rounded-xl p-6 text-center soft-card border border-border fade-in-element" 
                 style="transition: all 0.3s ease; border-radius: 16px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);">
              <div class="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
                <i class="fas fa-shield-alt text-2xl text-success"></i>
              </div>
              <h3 class="text-xl font-bold mb-2">安全保障</h3>
              <p class="text-gray-600">多层次安全防护体系，从网络到应用全方位保障系统安全。</p>
            </div>
            
            <div class="bg-white rounded-xl p-6 text-center soft-card border border-border fade-in-element" 
                 style="transition: all 0.3s ease; border-radius: 16px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);">
              <div class="w-16 h-16 rounded-full bg-purple-50 flex items-center justify-center mx-auto mb-4">
                <i class="fas fa-bolt text-2xl text-primary"></i>
              </div>
              <h3 class="text-xl font-bold mb-2">效率提升</h3>
              <p class="text-gray-600">自动化审批流程，减少人工干预，大幅提升印章使用效率。</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="bg-gradient-to-r from-secondary to-gray-700 text-white pt-16 pb-8" 
            style="background: linear-gradient(to right, #2C3E50 0%, #4a5568 100%);">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div class="flex items-center space-x-2 mb-6">
              <div class="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <i class="fas fa-stamp text-primary"></i>
              </div>
              <span class="text-xl font-bold">智能印章管控系统</span>
            </div>
            <p class="text-gray-400 mb-6">面向校企打造的专业印章管理平台，以科技赋能合规管理。</p>
            <div class="flex space-x-4">
              <a href="#" class="text-gray-400 hover:text-white transition-colors">
                <i class="fab fa-weixin"></i>
              </a>
              <a href="#" class="text-gray-400 hover:text-white transition-colors">
                <i class="fab fa-qq"></i>
              </a>
              <a href="#" class="text-gray-400 hover:text-white transition-colors">
                <i class="fab fa-github"></i>
              </a>
            </div>
          </div>
          
          <div>
            <h4 class="text-lg font-bold mb-6">产品功能</h4>
            <ul class="space-y-3">
              <li><a href="#" class="text-gray-400 hover:text-white transition-colors">印章申请审批</a></li>
              <li><a href="#" class="text-gray-400 hover:text-white transition-colors">电子章管理</a></li>
              <li><a href="#" class="text-gray-400 hover:text-white transition-colors">物理章管控</a></li>
              <li><a href="#" class="text-gray-400 hover:text-white transition-colors">工作流引擎</a></li>
              <li><a href="#" class="text-gray-400 hover:text-white transition-colors">安全审计</a></li>
            </ul>
          </div>
          
          <div>
            <h4 class="text-lg font-bold mb-6">技术支持</h4>
            <ul class="space-y-3">
              <li><a href="#" class="text-gray-400 hover:text-white transition-colors">开发文档</a></li>
              <li><a href="#" class="text-gray-400 hover:text-white transition-colors">API接口</a></li>
              <li><a href="#" class="text-gray-400 hover:text-white transition-colors">技术咨询</a></li>
              <li><a href="#" class="text-gray-400 hover:text-white transition-colors">实施服务</a></li>
              <li><a href="#" class="text-gray-400 hover:text-white transition-colors">培训服务</a></li>
            </ul>
          </div>
          
          <div>
            <h4 class="text-lg font-bold mb-6">关于我们</h4>
            <ul class="space-y-3">
              <li><a href="#" class="text-gray-400 hover:text-white transition-colors">公司简介</a></li>
              <li><a href="#" class="text-gray-400 hover:text-white transition-colors">资质证书</a></li>
              <li><a href="#" class="text-gray-400 hover:text-white transition-colors">联系方式</a></li>
              <li><a href="#" class="text-gray-400 hover:text-white transition-colors">合作伙伴</a></li>
              <li><a href="#" class="text-gray-400 hover:text-white transition-colors">服务条款</a></li>
            </ul>
          </div>
        </div>
        
        <div class="pt-8 border-t border-gray-700 text-center text-gray-400">
          <p>&copy; 2026 智能印章管控系统. 版权所有.</p>
        </div>
      </div>
    </footer>
  </div>
</template>
  
  <script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue';
import { getSealApplyPage } from '@/api/sealApply';
import { getSealList } from '@/api/seal';

const applyList = ref([]);
const loading = ref(false);
const sealList = ref([]);
const sealLoading = ref(false);

const fetchApplyList = async () => {
  loading.value = true;
  try {
    const response = await getSealApplyPage({
      pageNum: 1,
      pageSize: 4
    });
    if (response.status === 200 && response.data) {
      applyList.value = response.data.list || [];
    }
  } catch (error) {
    console.error('获取申请列表失败:', error);
  } finally {
    loading.value = false;
  }
};

const fetchSealList = async () => {
  sealLoading.value = true;
  try {
    const response = await getSealList();
    if (response.status === 200 && response.data) {
      sealList.value = response.data || [];
    }
  } catch (error) {
    console.error('获取印章列表失败:', error);
  } finally {
    sealLoading.value = false;
  }
};

const formatTime = (time) => {
  if (!time) return '';
  const date = new Date(time);
  const now = new Date();
  const diff = now - date;
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  
  if (minutes < 1) return '刚刚';
  if (minutes < 60) return `${minutes}分钟前`;
  if (hours < 24) return `${hours}小时前`;
  if (days < 7) return `${days}天前`;
  return date.toLocaleDateString('zh-CN');
};

const getStatusColor = (status) => {
  const colors = {
    0: '#F39C12',
    1: '#BDC3C7',
    2: '#16A085',
    3: '#E74C3C',
    4: '#C53030'
  };
  return colors[status] || '#BDC3C7';
};

const getStatusDotColor = (status) => {
  const colors = {
    0: 'bg-yellow-400',
    1: 'bg-gray-400',
    2: 'bg-green-400',
    3: 'bg-red-400',
    4: 'bg-orange-400'
  };
  return colors[status] || 'bg-gray-400';
};

const getBarColor = (index) => {
  const colors = ['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-red-500'];
  return colors[index % colors.length];
};

const getBarWidth = (count) => {
  const maxCount = 50;
  const percentage = Math.min((count / maxCount) * 100, 100);
  return `${percentage}%`;
};

onMounted(() => {
  fetchApplyList();
  fetchSealList();
  
  if (!document.querySelector('link[href*="font-awesome"]')) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';
    document.head.appendChild(link);
  }
  
  const cards = document.querySelectorAll('.soft-card');
  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-5px)';
      card.style.boxShadow = '0 10px 15px rgba(0, 0, 0, 0.1)';
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0)';
      card.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.05)';
    });
  });
  
  window.addEventListener('scroll', handleParallaxScroll);
  window.addEventListener('scroll', handleScrollAnimations);
  handleScrollAnimations();
});

// 组件卸载前移除事件监听器
onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleParallaxScroll);
  window.removeEventListener('scroll', handleScrollAnimations);
});

// 处理视差滚动
const handleParallaxScroll = () => {
  const scrolled = window.pageYOffset;
  const parallaxElements = document.querySelectorAll('.parallax-element');
  
  parallaxElements.forEach((element, index) => {
    const speed = 0.5 + (index * 0.1); // 每个元素的不同速度
    const yPos = -(scrolled * speed);
    element.style.transform = `translate3d(0, ${yPos}px, 0)`;
  });
};

// 处理滚动动画
const handleScrollAnimations = () => {
  const fadeElements = document.querySelectorAll('.fade-in-element:not(.visible)');
  
  fadeElements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150; // 像素阈值
    
    if (elementTop < window.innerHeight - elementVisible) {
      element.classList.add('visible');
    }
  });
};
</script>

<style scoped>
/* Define CSS variables for colors */
:root {
  --primary: #0066CC;
  --secondary: #2C3E50;
  --accent: #C53030;
  --success: #16A085;
  --background: #F5F7FA;
  --card: #FFFFFF;
  --border: #BDC3C7;
  --textSecondary: #7F8C8D;
}

.primary { color: var(--primary); }
.secondary { color: var(--secondary); }
.accent { color: var(--accent); }
.success { color: var(--success); }
.background { background-color: var(--background); }
.card { background-color: var(--card); }
.border { border-color: var(--border); }
.textSecondary { color: var(--textSecondary); }

.land-header {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(189, 195, 199, 0.3);
}

.gradient-bg {
  background: linear-gradient(135deg, #F5F7FA 0%, #FFFFFF 100%);
}

.soft-card {
  transition: all 0.3s ease;
  border-radius: 16px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}

.seal-status-active { 
  background-color: #C53030; 
  color: white; 
}
.seal-status-inactive { 
  background-color: #BDC3C7; 
  color: white; 
}
.seal-status-approved { 
  background-color: #16A085; 
  color: white; 
}

.pulse-animation {
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% { box-shadow: 0 0 0 0 rgba(197, 48, 48, 0.4); }
  70% { box-shadow: 0 0 0 10px rgba(197, 48, 48, 0); }
  100% { box-shadow: 0 0 0 0 rgba(197, 48, 48, 0); }
}

/* Animation classes for modern background effects */
.animate-blob {
  animation: blob 7s infinite;
}

.animation-delay-2000 {
  animation-delay: 2s;
}

.animation-delay-3000 {
  animation-delay: 3s;
}

.animation-delay-4000 {
  animation-delay: 4s;
}

.animation-delay-6000 {
  animation-delay: 6s;
}

@keyframes blob {
  0% {
    transform: translate(0px, 0px) scale(1);
  }
  33% {
    transform: translate(30px, -50px) scale(1.1);
  }
  66% {
    transform: translate(-20px, 20px) scale(0.9);
  }
  100% {
    transform: translate(0px, 0px) scale(1);
  }
}

.animate-pulse-slow {
  animation: pulse-slow 6s infinite;
}

@keyframes pulse-slow {
  0%, 100% {
    opacity: 0.2;
  }
  50% {
    opacity: 0.4;
  }
}

/* Parallax effect */
.parallax-element {
  will-change: transform;
  transition: transform 0.1s ease-out;
}

/* Scroll-based animations */
.fade-in-element {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.6s ease-out, transform 0.6s ease-out;
}

.fade-in-element.visible {
  opacity: 1;
  transform: translateY(0);
}
</style>