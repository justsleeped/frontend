<template>
  <div class="bg-background min-h-screen flex items-center justify-center" style="background: linear-gradient(135deg, #F5F7FA 0%, #FFFFFF 100%);">
    <div v-if="redirecting" class="loading-overlay">
      <div class="loading-content">
        <div class="loading-spinner"></div>
        <p class="loading-text">正在跳转...</p>
      </div>
    </div>
    
    <div class="login-card" 
         style="background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(10px); border-radius: 24px; box-shadow: 0 10px 30px rgba(0, 102, 204, 0.15); overflow: hidden; max-width: 450px; width: 100%; border: 1px solid rgba(189, 195, 199, 0.2);">
      <div class="form-body" style="padding: 20px 40px;">
        <div class="text-center mb-8">
          <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i :class="loginType === 'student' ? 'fas fa-user-graduate' : 'fas fa-chalkboard-teacher'" class="text-primary text-2xl"></i>
          </div>
          <p class="text-gray-600 mt-2">{{ loginType === 'student' ? '学生端智能印章管控系统' : '教师端智能印章管控系统' }}</p>
        </div>

        <div class="login-type-tabs" style="display: flex; background: #F0F4F8; border-radius: 12px; padding: 4px; margin-bottom: 24px;">
          <button 
            @click="switchLoginType('student')"
            :class="{ 'active': loginType === 'student' }"
            style="flex: 1; padding: 12px; border: none; border-radius: 10px; font-size: 14px; font-weight: 500; cursor: pointer; transition: all 0.3s ease; color: #7F8C8D; background: transparent;"
          >
            学生登录
          </button>
          <button 
            @click="switchLoginType('teacher')"
            :class="{ 'active': loginType === 'teacher' }"
            style="flex: 1; padding: 12px; border: none; border-radius: 10px; font-size: 14px; font-weight: 500; cursor: pointer; transition: all 0.3s ease; color: #7F8C8D; background: transparent;"
          >
            教师登录
          </button>
        </div>
        
        <form @submit.prevent="handleLogin">
          <div class="input-group" style="margin-bottom: 20px;">
            <label for="username" style="display: block; margin-bottom: 8px; font-weight: 500; color: #2C3E50;">账号</label>
            <input 
              type="text" 
              id="username" 
              v-model="username" 
              name="username" 
              placeholder="请输入账号 " 
              required
              :disabled="loading"
              style="width: 100%; padding: 14px; border: 1px solid rgba(189, 195, 199, 0.3); border-radius: 12px; font-size: 16px; transition: all 0.3s ease; background: rgba(255, 255, 255, 0.95);"
              @focus="setFocusStyle($event)"
              @blur="removeFocusStyle($event)"
            >
          </div>
          
          <div class="input-group" style="margin-bottom: 20px;">
            <label for="password" style="display: block; margin-bottom: 8px; font-weight: 500; color: #2C3E50;">密码</label>
            <input 
              type="password" 
              id="password" 
              v-model="password" 
              name="password" 
              placeholder="请输入密码" 
              required
              :disabled="loading"
              style="width: 100%; padding: 14px; border: 1px solid rgba(189, 195, 199, 0.3); border-radius: 12px; font-size: 16px; transition: all 0.3s ease; background: rgba(255, 255, 255, 0.95);"
              @focus="setFocusStyle($event)"
              @blur="removeFocusStyle($event)"
            >
          </div>
          
          <div class="flex items-center justify-between mb-6" style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px;">
            <div class="flex items-center" style="display: flex; align-items: center;">
              <input 
                type="checkbox" 
                id="remember" 
                v-model="rememberMe" 
                name="remember" 
                class="w-4 h-4 text-primary bg-white border-gray-300 rounded focus:ring-primary focus:ring-2" 
                style="border-radius: 4px; background: rgba(255, 255, 255, 0.8);"
              >
              <label for="remember" class="ml-2 text-sm text-gray-600" style="margin-left: 8px; font-size: 14px; color: #7F8C8D;">记住我</label>
            </div>
            <router-link to="/forgot-password" class="text-sm text-primary hover:underline" style="color: #0066CC; text-decoration: none; font-size: 14px;">忘记密码？</router-link>
          </div>
          
          <button type="submit" class="btn-login" 
                  :disabled="loading"
                  style="width: 100%; padding: 16px; background: #0066CC; color: white; border: none; border-radius: 12px; font-size: 16px; font-weight: 600; cursor: pointer; transition: all 0.3s ease;">
            {{ loading ? '登录中...' : '登录系统' }}
          </button>
        </form>
        
        <div class="divider" style="display: flex; align-items: center; margin: 25px 0;">
          <div style="flex: 1; border-bottom: 1px solid rgba(189, 195, 199, 0.3);"></div>
          <span style="padding: 0 15px; color: #7F8C8D; font-size: 14px;">或</span>
          <div style="flex: 1; border-bottom: 1px solid rgba(189, 195, 199, 0.3);"></div>
        </div>        
        <div class="links mt-6" style="text-align: center; margin-top: 20px;">
          <p class="text-gray-600" style="color: #7F8C8D;">还没有账户？ <router-link to="/register" class="text-primary font-medium" style="color: #0066CC; font-weight: 500;">立即注册</router-link></p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import { login } from '@/api/auth.js';
import { useUserStore } from '@/stores/userStore.js';

const router = useRouter();

const loginType = ref('student');
const username = ref('');
const password = ref('');
const rememberMe = ref(false);
const loading = ref(false);
const redirecting = ref(false);

const switchLoginType = (type) => {
  loginType.value = type;
  username.value = '';
  password.value = '';
};

// 登录处理函数
const handleLogin = async () => {
  // 简单验证
  if(username.value.trim() === '' || password.value.trim() === '') {
    ElMessage.error('请填写完整的用户名和密码');
    return;
  }
  
  loading.value = true;
  
  try {
    const response = await login(username.value, password.value);
    
    if(response.status === 200 && response.data) {
      const userStore = useUserStore();
      userStore.setToken(response.data.accessToken);
      userStore.setRealName(response.data.realName);
      userStore.setRole(response.data.role);
      
      ElMessage.success('登录成功！欢迎使用智能印章管控系统。');
      
      loading.value = false;
      redirecting.value = true;
      
      setTimeout(() => {
        router.push('/main/home');
      }, 800);
    } else {
      ElMessage.error('登录失败：' + (response.statusText || '未知错误'));
    }
  } catch (error) {
    console.error('Login error:', error);
    let errorMessage = '登录失败';
    if (error.response) {
      const status = error.response.status;
      const responseData = error.response.data;
      
      if (status === 401) {
        errorMessage = '用户名或密码错误';
      } else if (status === 400) {
        errorMessage = responseData?.statusText || '请求参数错误';
      } else if (status === 500) {
        errorMessage = '服务器内部错误，请稍后重试';
      } else {
        errorMessage = responseData?.statusText || `服务器错误 (${status})`;
      }
    } else if (error.request) {
      errorMessage = '网络连接错误，请检查网络连接';
    } else {
      errorMessage = error.message || '发生未知错误';
    }
    ElMessage.error(errorMessage);
  } finally {
    loading.value = false;
  }
};

// 设置焦点样式
const setFocusStyle = (event) => {
  event.target.style.outline = 'none';
  event.target.style.borderColor = '#0066CC';
  event.target.style.boxShadow = '0 0 0 3px rgba(0, 102, 204, 0.1)';
};

// 移除焦点样式
const removeFocusStyle = (event) => {
  event.target.style.outline = '';
  event.target.style.borderColor = 'rgba(189, 195, 199, 0.3)';
  event.target.style.boxShadow = '';
};

// 组件挂载后初始化font awesome图标
onMounted(() => {
  // 初始化font awesome图标
  if (!document.querySelector('link[href*="font-awesome"]')) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';
    document.head.appendChild(link);
  }
});
</script>

<style scoped>
.login-type-tabs button.active {
  background: #0066CC;
  color: white;
  box-shadow: 0 2px 8px rgba(0, 102, 204, 0.3);
}

.login-type-tabs button:hover:not(.active) {
  background: rgba(0, 102, 204, 0.1);
}

.form-body {
  padding: 40px;
}

.input-group {
  margin-bottom: 20px;
}

.input-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #2C3E50;
}

.input-group input {
  width: 100%;
  padding: 14px;
  border: 1px solid rgba(189, 195, 199, 0.3);
  border-radius: 12px;
  font-size: 16px;
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.8);
}

.input-group input:focus {
  outline: none;
  border-color: #0066CC;
  box-shadow: 0 0 0 3px rgba(0, 102, 204, 0.1);
}

.input-group input:disabled {
  background: #f5f5f5;
  cursor: not-allowed;
}

.btn-login {
  width: 100%;
  padding: 16px;
  background: #0066CC;
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-login:hover:not(:disabled) {
  background: #0056b3;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 102, 204, 0.3);
}

.btn-login:disabled {
  background: #ccc;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.divider {
  display: flex;
  align-items: center;
  margin: 25px 0;
}

.divider::before,
.divider::after {
  content: '';
  flex: 1;
  border-bottom: 1px solid rgba(189, 195, 199, 0.3);
}

.divider span {
  padding: 0 15px;
  color: #7F8C8D;
  font-size: 14px;
}

.links {
  text-align: center;
  margin-top: 20px;
}

.links a {
  color: #0066CC;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.3s ease;
}

.links a:hover {
  color: #0056b3;
  text-decoration: underline;
}

.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}

.loading-content {
  text-align: center;
}

.loading-spinner {
  width: 50px;
  height: 50px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #0066CC;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 16px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.loading-text {
  color: #0066CC;
  font-size: 16px;
  font-weight: 500;
}

.flex {
  display: flex;
}

.items-center {
  align-items: center;
}

.justify-between {
  justify-content: space-between;
}

.mt-6 {
  margin-top: 24px;
}

.mb-6 {
  margin-bottom: 24px;
}

.ml-2 {
  margin-left: 8px;
}

.text-sm {
  font-size: 14px;
}

.text-gray-600 {
  color: #7F8C8D;
}

.text-primary {
  color: #0066CC;
}

.font-medium {
  font-weight: 500;
}

.grid {
  display: grid;
}

.grid-cols-1 {
  grid-template-columns: repeat(1, minmax(0, 1fr));
}

.gap-3 {
  gap: 12px;
}
</style>