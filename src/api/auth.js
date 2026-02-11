import apiClient from '@/api/index.js';

// 用户登录
export const login = (username, password) => {
  return apiClient.post('/v1/auth/login', {
    username,
    password
  });
};

// 用户注册
export const register = (userData) => {
  return apiClient.post('/v1/auth/register', userData);
};

// 用户登出
export const logout = () => {
  return apiClient.post('/v1/auth/logout');
};

// 发送邮箱验证码
export const sendEmailCode = (email) => {
  return apiClient.post('/v1/auth/send-email-code', null, {
    params: { email }
  });
};