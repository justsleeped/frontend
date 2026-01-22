import apiClient from '@/api/index.js';

// 权限相关API
// 获取权限分页列表
export const getPermissionPage = (params) => {
  return apiClient.post('/v1/sysPermission/page', params);
};

// 新增权限
export const addPermission = (permissionData) => {
  return apiClient.post('/v1/sysPermission/add', permissionData);
};

// 更新权限
export const updatePermission = (id, permissionData) => {
  return apiClient.put(`/v1/sysPermission/${id}/update`, permissionData);
};

// 获取权限详情
export const getPermissionById = (id) => {
  return apiClient.get(`/v1/sysPermission/${id}/form`);
};

// 获取权限列表
export const getPermissionList = () => {
  return apiClient.get('/v1/sysPermission/list');
};

// 删除权限
export const deletePermission = (ids) => {
  return apiClient.delete(`/v1/sysPermission/${ids}/delete`);
};