import apiClient from '@/api/index.js';

export const addSealApply = (applyData) => {
  return apiClient.post('/v1/sealApply/add', applyData);
};

export const updateSealApply = (id, applyData) => {
  return apiClient.put(`/v1/sealApply/${id}/update`, applyData);
};

export const deleteSealApply = (ids) => {
  return apiClient.delete(`/v1/sealApply/${ids}/delete`);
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

export const getProcessDetail = (processInstanceId) => {
  return apiClient.get(`/v1/sealApply/processDetail/${processInstanceId}`);
};

export const uploadPdf = (file) => {
  const formData = new FormData();
  formData.append('file', file);
  return apiClient.post('/v1/pdfStamp/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
};

export const stampPdf = (formData) => {
  return apiClient.post('/v1/pdfStamp/stamp', formData);
};

export const downloadStampedPdf = (formData) => {
  return apiClient.post('/v1/pdfStamp/download', formData, {
    responseType: 'blob'
  });
};
