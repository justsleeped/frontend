import apiClient from '@/api/index.js';

export const getEvidenceByBusiness = (businessType, businessId) => {
  return apiClient.get(`/api/blockchain/evidence/business?businessType=${businessType}&businessId=${businessId}`);
};

export const getEvidenceListByBusiness = (businessId) => {
  return apiClient.get(`/api/blockchain/evidence/business/${businessId}`);
};

export const getEvidencePage = (params) => {
  return apiClient.get(`/api/blockchain/evidence/page`, { params });
};

export const verifyEvidence = (evidenceId) => {
  return apiClient.post(`/api/blockchain/evidence/verify/consistency/${evidenceId}`);
};

export const verifyEvidenceByBusiness = (businessType, businessId) => {
  return apiClient.post(`/api/blockchain/evidence/verify/business`, null, {
    params: { businessType, businessId }
  });
};
