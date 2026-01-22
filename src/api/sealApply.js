import apiClient from '@/api/index.js';

export const addSealApply = (applyData) => {
  return apiClient.post('/v1/partyApply/add', applyData);
};

export const updateSealApply = (id, applyData) => {
  return apiClient.put(`/v1/partyApply/${id}/update`, applyData);
};

export const deleteSealApply = (ids) => {
  return apiClient.delete(`/v1/partyApply/${ids}/delete`);
};

export const getSealApplyById = (id) => {
  return apiClient.get(`/v1/partyApply/${id}/form`);
};

export const getSealApplyPage = (params) => {
  return apiClient.post('/v1/partyApply/page', params);
};

export const startProcess = (id) => {
  return apiClient.post(`/v1/partyApply/${id}/startProcess`);
};

export const approveTask = (approveData) => {
  return apiClient.post('/v1/partyApply/approve', approveData);
};

export const revokeProcess = (id) => {
  return apiClient.post(`/v1/partyApply/${id}/revoke`);
};

export const getMyStarted = (params) => {
  return apiClient.post('/v1/partyApply/myStarted', params);
};

export const getMyApproved = (params) => {
  return apiClient.post('/v1/partyApply/myApproved', params);
};

export const getTodoTasks = (params) => {
  return apiClient.post('/v1/partyApply/todoTasks', params);
};

export const getProcessDetail = (processInstanceId) => {
  return apiClient.get(`/v1/partyApply/processDetail/${processInstanceId}`);
};
