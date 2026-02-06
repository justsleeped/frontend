import apiClient from '@/api/index.js';

export const getMonitorStatistics = () => {
  return apiClient.get('/v1/monitor/statistics');
};
