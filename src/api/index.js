import axios from 'axios';

// 创建axios实例
const apiClient = axios.create({
  baseURL: 'http://127.0.0.1:9090/api', // 后端API基础URL
  timeout: 10000, // 请求超时时间
  headers: {
    'Content-Type': 'application/json',
  }
});

// 请求拦截器
apiClient.interceptors.request.use(
  config => {
    // 在发送请求之前做些什么，比如添加token
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => {
    // 对请求错误做些什么
    return Promise.reject(error);
  }
);

// 响应拦截器
apiClient.interceptors.response.use(
  response => {
    // 对响应数据做点什么
    return response.data;
  },
  error => {
    // 对响应错误做点什么
    if (error.response?.status === 401) {
      // 可能需要清除token并重定向到登录页
      localStorage.removeItem('token');
    }
    return Promise.reject(error);
  }
);

export default apiClient;
