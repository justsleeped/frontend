import apiClient from '@/api/index.js';

export const getSealPage = (params) => {
  return apiClient.post('/v1/sealInfo/page', params);
};

export const addSeal = (sealData) => {
  return apiClient.post('/v1/sealInfo/add', sealData);
};

export const updateSeal = (id, sealData) => {
  return apiClient.put(`/v1/sealInfo/${id}/update`, sealData);
};

export const getSealById = (id) => {
  return apiClient.get(`/v1/sealInfo/${id}/form`);
};

export const getSealList = () => {
  return apiClient.get('/v1/sealInfo/list');
};

export const deleteSeal = (ids) => {
  return apiClient.delete(`/v1/sealInfo/${ids}/delete`);
};

export const uploadSealImage = (file) => {
  const formData = new FormData();
  formData.append('file', file);
  return apiClient.post('/v1/sealInfo/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
};
