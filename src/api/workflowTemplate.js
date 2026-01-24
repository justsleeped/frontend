import apiClient from '@/api/index.js';

// 工作流模板相关API

// 获取模板分页列表
export const getWorkflowTemplatePage = (params) => {
    return apiClient.post('/v1/workflowTemplate/page', params);
};

// 新增模板
export const addWorkflowTemplate = (templateData) => {
    return apiClient.post('/v1/workflowTemplate/add', templateData);
};

// 更新模板
export const updateWorkflowTemplate = (id, templateData) => {
    return apiClient.put(`/v1/workflowTemplate/${id}/update`, templateData);
};

// 获取模板详情
export const getWorkflowTemplateById = (id) => {
    return apiClient.get(`/v1/workflowTemplate/${id}/form`);
};

// 删除模板
export const deleteWorkflowTemplate = (ids) => {
    return apiClient.delete(`/v1/workflowTemplate/${ids}/delete`);
};

// 部署模板
export const deployWorkflowTemplate = (id) => {
    return apiClient.post(`/v1/workflowTemplate/${id}/deploy`);
};

// 取消部署模板
export const undeployWorkflowTemplate = (id) => {
    return apiClient.post(`/v1/workflowTemplate/${id}/undeploy`);
};

// 挂起模板
export const suspendWorkflowTemplate = (id) => {
    return apiClient.post(`/v1/workflowTemplate/${id}/suspend`);
};

// 激活模板
export const activateWorkflowTemplate = (id) => {
    return apiClient.post(`/v1/workflowTemplate/${id}/activate`);
};

// 获取角色列表
export const getRoleList = () => {
    return apiClient.get('/v1/workflowTemplate/roles');
};

// 获取用户列表
export const getUserList = (roleId) => {
    const params = roleId ? { roleId } : {};
    return apiClient.get('/v1/workflowTemplate/users', { params });
};
