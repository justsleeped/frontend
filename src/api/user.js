import apiClient from '@/api/index.js';

// 用户相关API
// 获取用户分页列表
export const getUserPage = (params) => {
  return apiClient.post('/v1/sysUser/page', params);
};

// 获取用户列表
export const getUserList = (roleId) => {
  const params = roleId ? { roleId } : {};
  return apiClient.get('/v1/sysUser/list', { params });
};

// 新增用户
export const addUser = (userData) => {
  return apiClient.post('/v1/sysUser/add', userData);
};

// 更新用户
export const updateUser = (id, userData) => {
  return apiClient.put(`/v1/sysUser/${id}/update`, userData);
};

// 获取用户详情
export const getUserById = (id) => {
  return apiClient.get(`/v1/sysUser/${id}/form`);
};

// 删除用户
export const deleteUser = (ids) => {
  return apiClient.delete(`/v1/sysUser/${ids}/delete`);
};