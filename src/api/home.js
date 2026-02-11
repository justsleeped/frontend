import apiClient from '@/api/index.js';

export const getSealInfoList = (params) => {
  return apiClient.post('/v1/sealInfo/page', params);
};

export const getTodoTaskCount = () => {
  return apiClient.get('/v1/approvalTask/todoTasks/count');
};

export const getRecentActivities = () => {
  return apiClient.post('/v1/sealApply/page', {
    pageNum: 1,
    pageSize: 5,
    orderBy: 'createTime',
    order: 'desc'
  });
};

export const getTodoTasks = (params) => {
  return apiClient.post('/v1/approvalTask/todoTasks/page', params);
};

export const getMyStartedApplies = (params) => {
  return apiClient.post('/v1/sealApply/myStarted', params);
};

export const getUserList = (params) => {
  return apiClient.post('/v1/sysUser/page', params);
};
