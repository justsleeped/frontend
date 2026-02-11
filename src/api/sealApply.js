import apiClient from '@/api/index.js';

export const addSealApply = (applyData) => {
  return apiClient.post('/v1/sealApply/add', applyData);
};

export const getSealApplyById = (id) => {
  return apiClient.get(`/v1/sealApply/${id}/form`);
};

export const getSealApplyPage = (params) => {
  return apiClient.post('/v1/sealApply/page', params);
};

export const revokeProcess = (id) => {
  return apiClient.post(`/v1/sealApply/${id}/revoke`);
};

export const getMyStarted = (params) => {
  return apiClient.post('/v1/sealApply/myStarted', params);
};

export const downloadStampedPdf = (formData) => {
  return apiClient.post('/v1/pdfStamp/download', formData, {
    responseType: 'blob'
  });
};
