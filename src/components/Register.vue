<template>
  <div class="bg-background min-h-screen flex items-center justify-center" style="background: linear-gradient(135deg, #F5F7FA 0%, #FFFFFF 100%);">
    <div class="register-card" 
         style="background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(10px); border-radius: 24px; box-shadow: 0 10px 30px rgba(0, 102, 204, 0.15); overflow: hidden; max-width: 800px; width: 100%; border: 1px solid rgba(189, 195, 199, 0.2);">
      <div class="form-body" style="padding: 20px 40px;">
        <div class="text-center mb-6">
          <div class="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <i class="fas fa-stamp text-primary text-xl"></i>
          </div>
          <h1 class="text-xl font-bold text-gray-800">创建账户</h1>
          <p class="text-sm text-gray-600 mt-2">政企级合规印章管理平台</p>
        </div>
        
        <form @submit.prevent="handleRegister">
          <!-- 第一行：用户名和姓名 -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6" style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; margin-bottom: 20px;">
            <div class="input-group" style="margin-bottom: 15px;">
              <label for="username" style="display: block; margin-bottom: 8px; font-weight: 500; color: #2C3E50; font-size: 14px;">用户名</label>
              <input 
                type="text" 
                id="username" 
                v-model="username" 
                name="username" 
                placeholder="请输入用户名" 
                required
                style="width: 100%; padding: 12px; border: 1px solid rgba(189, 195, 199, 0.3); border-radius: 10px; font-size: 14px; transition: all 0.3s ease; background: rgba(255, 255, 255, 0.8);"
                @focus="setFocusStyle($event)"
                @blur="removeFocusStyle($event)"
              >
            </div>
            <div class="input-group" style="margin-bottom: 15px;">
              <label for="fullName" style="display: block; margin-bottom: 8px; font-weight: 500; color: #2C3E50; font-size: 14px;">姓名</label>
              <input 
                type="text" 
                id="fullName" 
                v-model="fullName" 
                name="fullName" 
                placeholder="请输入您的姓名" 
                required
                style="width: 100%; padding: 12px; border: 1px solid rgba(189, 195, 199, 0.3); border-radius: 10px; font-size: 14px; transition: all 0.3s ease; background: rgba(255, 255, 255, 0.8);"
                @focus="setFocusStyle($event)"
                @blur="removeFocusStyle($event)"
              >
            </div>
          </div>
          
          <!-- 第二行：邮箱和验证码 -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6" style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; margin-bottom: 20px;">
            <div class="input-group" style="margin-bottom: 15px;">
              <label for="email" style="display: block; margin-bottom: 8px; font-weight: 500; color: #2C3E50; font-size: 14px;">邮箱地址</label>
              <input 
                type="email" 
                id="email" 
                v-model="email" 
                name="email" 
                placeholder="请输入邮箱地址" 
                required
                style="width: 100%; padding: 12px; border: 1px solid rgba(189, 195, 199, 0.3); border-radius: 10px; font-size: 14px; transition: all 0.3s ease; background: rgba(255, 255, 255, 0.8);"
                @focus="setFocusStyle($event)"
                @blur="removeFocusStyle($event)"
              >
            </div>
            <div class="input-group" style="margin-bottom: 15px;">
              <label for="verificationCode" style="display: block; margin-bottom: 8px; font-weight: 500; color: #2C3E50; font-size: 14px;">验证码</label>
              <div class="flex gap-2">
                <input 
                  type="text" 
                  id="verificationCode" 
                  v-model="verificationCode" 
                  name="verificationCode" 
                  placeholder="输入验证码" 
                  required
                  style="flex: 1; padding: 12px; border: 1px solid rgba(189, 195, 199, 0.3); border-radius: 10px; font-size: 14px; transition: all 0.3s ease; background: rgba(255, 255, 255, 0.8);"
                  @focus="setFocusStyle($event)"
                  @blur="removeFocusStyle($event)"
                >
                <button 
                  type="button" 
                  @click="sendVerificationCode"
                  :disabled="isSendingCode"
                  class="px-3 py-2 bg-primary text-white rounded-lg font-medium text-sm"
                  style="white-space: nowrap;"
                >
                  {{ codeButtonText }}
                </button>
              </div>
            </div>
          </div>
          
          <!-- 第三行：所属机构和职位 -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6" style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; margin-bottom: 20px;">
            <div class="input-group" style="margin-bottom: 15px;">
              <label for="organization" style="display: block; margin-bottom: 8px; font-weight: 500; color: #2C3E50; font-size: 14px;">所属机构</label>
              <input 
                type="text" 
                id="organization" 
                v-model="organization" 
                name="organization" 
                placeholder="请输入所属机构名称" 
                required
                style="width: 100%; padding: 12px; border: 1px solid rgba(189, 195, 199, 0.3); border-radius: 10px; font-size: 14px; transition: all 0.3s ease; background: rgba(255, 255, 255, 0.8);"
                @focus="setFocusStyle($event)"
                @blur="removeFocusStyle($event)"
              >
            </div>
            <div class="input-group" style="margin-bottom: 15px;">
              <label for="position" style="display: block; margin-bottom: 8px; font-weight: 500; color: #2C3E50; font-size: 14px;">职位</label>
              <input 
                type="text" 
                id="position" 
                v-model="position" 
                name="position" 
                placeholder="请输入职位" 
                required
                style="width: 100%; padding: 12px; border: 1px solid rgba(189, 195, 199, 0.3); border-radius: 10px; font-size: 14px; transition: all 0.3s ease; background: rgba(255, 255, 255, 0.8);"
                @focus="setFocusStyle($event)"
                @blur="removeFocusStyle($event)"
              >
            </div>
          </div>
          
          <!-- 第四行：密码和确认密码 -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6" style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; margin-bottom: 20px;">
            <div class="input-group" style="margin-bottom: 15px;">
              <label for="password" style="display: block; margin-bottom: 8px; font-weight: 500; color: #2C3E50; font-size: 14px;">密码</label>
              <input 
                type="password" 
                id="password" 
                v-model="password" 
                name="password" 
                placeholder="请输入密码" 
                required
                style="width: 100%; padding: 12px; border: 1px solid rgba(189, 195, 199, 0.3); border-radius: 10px; font-size: 14px; transition: all 0.3s ease; background: rgba(255, 255, 255, 0.8);"
                @focus="setFocusStyle($event)"
                @blur="removeFocusStyle($event)"
              >
            </div>
            <div class="input-group" style="margin-bottom: 15px;">
              <label for="confirmPassword" style="display: block; margin-bottom: 8px; font-weight: 500; color: #2C3E50; font-size: 14px;">确认密码</label>
              <input 
                type="password" 
                id="confirmPassword" 
                v-model="confirmPassword" 
                name="confirmPassword" 
                placeholder="请再次输入密码" 
                required
                style="width: 100%; padding: 12px; border: 1px solid rgba(189, 195, 199, 0.3); border-radius: 10px; font-size: 14px; transition: all 0.3s ease; background: rgba(255, 255, 255, 0.8);"
                @focus="setFocusStyle($event)"
                @blur="removeFocusStyle($event)"
              >
            </div>
          </div>
          

          
          <div class="flex items-center mb-4" style="display: flex; align-items: center; margin-bottom: 15px;">
            <input 
              type="checkbox" 
              id="terms" 
              v-model="acceptedTerms" 
              name="terms" 
              class="w-4 h-4 text-primary bg-white border-gray-300 rounded focus:ring-primary focus:ring-2" 
              required
              style="border-radius: 4px; background: rgba(255, 255, 255, 0.8);"
            >
            <label for="terms" class="ml-2 text-xs text-gray-600" style="margin-left: 6px; font-size: 12px; color: #7F8C8D;">我同意 <a href="#" class="text-primary hover:underline" style="color: #0066CC;">服务条款</a> 和 <a href="#" class="text-primary hover:underline" style="color: #0066CC;">隐私政策</a></label>
          </div>
          
          <button type="submit" class="btn-register" 
                  style="width: 100%; padding: 14px; background: #0066CC; color: white; border: none; border-radius: 10px; font-size: 15px; font-weight: 600; cursor: pointer; transition: all 0.3s ease;">
            注册账户
          </button>
        </form>
        
        <div class="divider" style="display: flex; align-items: center; margin: 15px 0;">
          <div style="flex: 1; border-bottom: 1px solid rgba(189, 195, 199, 0.3);"></div>
          <span style="padding: 0 10px; color: #7F8C8D; font-size: 13px;">或</span>
          <div style="flex: 1; border-bottom: 1px solid rgba(189, 195, 199, 0.3);"></div>
        </div>
        
        <div class="social-login">
          <div class="grid grid-cols-1 gap-2" style="display: grid; grid-template-columns: repeat(1, minmax(0, 1fr)); gap: 8px;">
            <!-- Removed social login options as requested -->
          </div>
        </div>
        
        <div class="links mt-4" style="text-align: center; margin-top: 15px;">
          <p class="text-sm text-gray-600" style="color: #7F8C8D; font-size: 14px;">已有账户？ <router-link to="/login" class="text-primary font-medium" style="color: #0066CC; font-weight: 500;">立即登录</router-link></p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Register',
  data() {
    return {
      fullName: '',
      email: '',
      organization: '',
      position: '',
      username: '',
      password: '',
      confirmPassword: '',
      verificationCode: '', // 验证码
      acceptedTerms: false,
      isSendingCode: false, // 是否正在发送验证码
      codeButtonText: '获取验证码', // 验证码按钮文字
      countdown: 60 // 倒计时秒数
    }
  },
  methods: {
    handleRegister() {
      if(this.password !== this.confirmPassword) {
        alert('两次输入的密码不一致，请重新输入');
        return;
      }
      
      if(this.password.length < 6) {
        alert('密码长度至少为6位');
        return;
      }
      
      if(!this.acceptedTerms) {
        alert('请同意服务条款和隐私政策');
        return;
      }
      
      if(this.verificationCode.trim() === '') {
        alert('请输入验证码');
        return;
      }
      
      // Simple validation
      if(this.email.trim() === '' || this.username.trim() === '') {
        alert('请填写必填信息');
        return;
      }
      
      // Simulate registration
      alert('注册成功！您的账户已创建，请登录系统。');
      this.$router.push('/login');
    },
    sendVerificationCode() {
      if (!this.email) {
        alert('请先填写邮箱地址');
        return;
      }
      
      // 简单邮箱格式验证
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(this.email)) {
        alert('请输入有效的邮箱地址');
        return;
      }
      
      // 模拟发送验证码
      this.isSendingCode = true;
      let seconds = this.countdown;
      this.codeButtonText = `${seconds}秒后重发`;
      
      const timer = setInterval(() => {
        seconds--;
        this.codeButtonText = `${seconds}秒后重发`;
        
        if (seconds <= 0) {
          clearInterval(timer);
          this.isSendingCode = false;
          this.codeButtonText = '重新获取';
        }
      }, 1000);
      
      // 模拟API调用
      console.log(`验证码已发送到: ${this.email}`);
      alert('验证码已发送到您的邮箱，请注意查收！');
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

.btn-register {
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

.btn-register:hover {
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

.md-grid-cols-2 {
  /* On medium screens and up */
}

.gap-4 {
  gap: 16px;
}

.mb-4 {
  margin-bottom: 16px;
}

.gap-3 {
  gap: 12px;
}
</style>