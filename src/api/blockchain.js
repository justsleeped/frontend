import apiClient from '@/api/index.js';

export const getEvidenceByBusiness = (businessType, businessId) => {
  return apiClient.get(`/api/blockchain/evidence/business?businessType=${businessType}&businessId=${businessId}`);
};

export const getEvidenceListByBusiness = (businessId) => {
  return apiClient.get(`/api/blockchain/evidence/business/${businessId}`);
};

export const verifyEvidence = (evidenceId) => {
  return apiClient.post(`/api/blockchain/evidence/verify/consistency/${evidenceId}`);
};
