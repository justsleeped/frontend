import apiClient from '@/api/index.js';

export const getTodoTasksPage = (params) => {
  return apiClient.post('/v1/approvalTask/todoTasks/page', params);
};

export const getDoneTasksPage = (params) => {
  return apiClient.post('/v1/approvalTask/doneTasks/page', params);
};

export const getTodoTaskCount = () => {
  return apiClient.get('/v1/approvalTask/todoTasks/count');
};

export const approveTask = (taskId, approveComment) => {
  return apiClient.post(`/v1/approvalTask/approve/${taskId}`, null, {
    params: { approveComment }
  });
};

export const rejectTask = (taskId, rejectReason) => {
  return apiClient.post(`/v1/approvalTask/reject/${taskId}`, null, {
    params: { rejectReason }
  });
};
