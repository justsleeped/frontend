<template>
  <div class="bg-background min-h-screen flex items-center justify-center" style="background: linear-gradient(135deg, #F5F7FA 0%, #FFFFFF 100%);">
    <div class="login-card" 
         style="background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(10px); border-radius: 24px; box-shadow: 0 10px 30px rgba(0, 102, 204, 0.15); overflow: hidden; max-width: 450px; width: 100%; border: 1px solid rgba(189, 195, 199, 0.2);">
      <div class="form-body" style="padding: 40px;">
        <div class="text-center mb-8">
          <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i class="fas fa-stamp text-primary text-2xl"></i>
          </div>
          <h1 class="text-2xl font-bold text-gray-800">智能印章管控系统</h1>
          <p class="text-gray-600 mt-2">政企级合规印章管理平台</p>
        </div>
        
        <form @submit.prevent="handleLogin">
          <div class="input-group" style="margin-bottom: 20px;">
            <label for="username" style="display: block; margin-bottom: 8px; font-weight: 500; color: #2C3E50;">用户名</label>
            <input 
              type="text" 
              id="username" 
              v-model="username" 
              name="username" 
              placeholder="请输入用户名或邮箱" 
              required
              style="width: 100%; padding: 14px; border: 1px solid rgba(189, 195, 199, 0.3); border-radius: 12px; font-size: 16px; transition: all 0.3s ease; background: rgba(255, 255, 255, 0.8);"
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
              style="width: 100%; padding: 14px; border: 1px solid rgba(189, 195, 199, 0.3); border-radius: 12px; font-size: 16px; transition: all 0.3s ease; background: rgba(255, 255, 255, 0.8);"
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
                  style="width: 100%; padding: 16px; background: #0066CC; color: white; border: none; border-radius: 12px; font-size: 16px; font-weight: 600; cursor: pointer; transition: all 0.3s ease;">
            登录系统
          </button>
        </form>
        
        <div class="divider" style="display: flex; align-items: center; margin: 25px 0;">
          <div style="flex: 1; border-bottom: 1px solid rgba(189, 195, 199, 0.3);"></div>
          <span style="padding: 0 15px; color: #7F8C8D; font-size: 14px;">或</span>
          <div style="flex: 1; border-bottom: 1px solid rgba(189, 195, 199, 0.3);"></div>
        </div>
        
        <div class="social-login">
          <div class="grid grid-cols-1 gap-3">
            <!-- Removed social login options as requested -->
          </div>
        </div>
        
        <div class="links mt-6" style="text-align: center; margin-top: 20px;">
          <p class="text-gray-600" style="color: #7F8C8D;">还没有账户？ <router-link to="/register" class="text-primary font-medium" style="color: #0066CC; font-weight: 500;">立即注册</router-link></p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Login',
  data() {
    return {
      username: '',
      password: '',
      rememberMe: false
    }
  },
  methods: {
    handleLogin() {
      // Simple validation
      if(this.username.trim() === '' || this.password.trim() === '') {
        alert('请填写完整的用户名和密码');
        return;
      }
      
      // Simulate login
      alert('登录成功！欢迎使用智能印章管控系统。');
      // In a real app, you would typically redirect to dashboard
      // this.$router.push('/dashboard'); 
      // For this demo, let's go to home page
      this.$router.push('/');
    },
    setFocusStyle(event) {
      event.target.style.outline = 'none';
      event.target.style.borderColor = '#0066CC';
      event.target.style.boxShadow = '0 0 0 3px rgba(0, 102, 204, 0.1)';
    },
    removeFocusStyle(event) {
      event.target.style.outline = '';
      event.target.style.borderColor = 'rgba(189, 195, 199, 0.3)';
      event.target.style.boxShadow = '';
    }
  },
  mounted() {
    // Initialize font awesome icons if not already loaded
    if (!document.querySelector('link[href*="font-awesome"]')) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';
      document.head.appendChild(link);
    }
  }
}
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

.btn-login:hover {
  background: #0056b3;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 102, 204, 0.3);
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