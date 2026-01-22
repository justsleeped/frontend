<template>
  <div class="bg-background min-h-screen flex items-center justify-center" style="background: linear-gradient(135deg, #F5F7FA 0%, #FFFFFF 100%);">
    <div class="forgot-card" 
         style="background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(10px); border-radius: 24px; box-shadow: 0 10px 30px rgba(0, 102, 204, 0.15); overflow: hidden; max-width: 450px; width: 100%; border: 1px solid rgba(189, 195, 199, 0.2);">
      <div class="form-body" style="padding: 40px;">
        <div class="text-center mb-8">
          <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i class="fas fa-key text-primary text-2xl"></i>
          </div>
          <h1 class="text-2xl font-bold text-gray-800">重置密码</h1>
          <p class="text-gray-600 mt-2">请输入您注册时使用的邮箱地址</p>
        </div>
        
        <form @submit.prevent="handleForgotPassword">
          <div class="input-group" style="margin-bottom: 20px;">
            <label for="email" style="display: block; margin-bottom: 8px; font-weight: 500; color: #2C3E50;">邮箱地址</label>
            <input 
              type="email" 
              id="email" 
              v-model="email" 
              name="email" 
              placeholder="请输入您的邮箱地址" 
              required
              style="width: 100%; padding: 14px; border: 1px solid rgba(189, 195, 199, 0.3); border-radius: 12px; font-size: 16px; transition: all 0.3s ease; background: rgba(255, 255, 255, 0.95);"
              @focus="setFocusStyle($event)"
              @blur="removeFocusStyle($event)"
            >
          </div>
          
          <button type="submit" class="btn-reset" 
                  style="width: 100%; padding: 16px; background: #0066CC; color: white; border: none; border-radius: 12px; font-size: 16px; font-weight: 600; cursor: pointer; transition: all 0.3s ease;">
            发送重置链接
          </button>
        </form>
        
        <div class="links mt-6" style="text-align: center; margin-top: 20px;">
          <p class="text-gray-600" style="color: #7F8C8D;"><router-link to="/login" class="text-primary font-medium" style="color: #0066CC; font-weight: 500;"><i class="fas fa-arrow-left mr-1"></i> 返回登录</router-link></p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';

const router = useRouter();
const email = ref('');

// 处理忘记密码
const handleForgotPassword = () => {
  // 简单验证
  if(email.value.trim() === '') {
    ElMessage.error('请输入您的邮箱地址');
    return;
  }
  
  // 模拟密码重置请求
  ElMessage.success('重置密码邮件已发送至您的邮箱，请查收并按邮件提示完成密码重置。');
  router.push('/login');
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
  // 如果尚未加载则初始化font awesome图标
    if (!document.querySelector('link[href*="font-awesome"]')) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';
      document.head.appendChild(link);
    }
});
</script>

<style scoped>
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

.btn-reset {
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

.btn-reset:hover {
  background: #0056b3;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 102, 204, 0.3);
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

.mt-6 {
  margin-top: 24px;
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

.mr-1 {
  margin-right: 4px;
}
</style>