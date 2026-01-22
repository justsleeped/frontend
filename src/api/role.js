import apiClient from '@/api/index.js';

// 角色相关API
// 获取角色分页列表
export const getRolePage = (params) => {
  return apiClient.post('/v1/sysRole/page', params);
};

// 新增角色
export const addRole = (roleData) => {
  return apiClient.post('/v1/sysRole/add', roleData);
};

// 更新角色
export const updateRole = (id, roleData) => {
  return apiClient.put(`/v1/sysRole/${id}/update`, roleData);
};

// 获取角色详情
export const getRoleById = (id) => {
  return apiClient.get(`/v1/sysRole/${id}/form`);
};

// 获取角色列表
export const getRoleList = () => {
  return apiClient.get('/v1/sysRole/list');
};

// 删除角色
export const deleteRole = (ids) => {
  return apiClient.delete(`/v1/sysRole/${ids}/delete`);
};