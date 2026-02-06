<template>
  <div class="application-detail-container">
    <div class="detail-content">
      <div class="left-panel">
        <h3 class="panel-title">申请信息</h3>
        <el-descriptions :column="2" border class="descriptions">
          <el-descriptions-item label="申请单号">{{ data.applyNo }}</el-descriptions-item>
          <el-descriptions-item label="流程名称">{{ data.processName }}</el-descriptions-item>
          <el-descriptions-item label="印章名称">{{ data.sealName }}</el-descriptions-item>
          <el-descriptions-item label="印章分类">{{ data.sealCategoryName }}</el-descriptions-item>
          <el-descriptions-item label="印章类型">{{ data.sealTypeName }}</el-descriptions-item>
          <el-descriptions-item label="申请人">{{ data.applicantName }}</el-descriptions-item>
          <el-descriptions-item label="学号">{{ data.applicantNo }}</el-descriptions-item>
          <el-descriptions-item label="紧急程度">
            <el-tag :type="getUrgencyTagType(data.urgencyLevel)">
              {{ data.urgencyLevelName }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag :type="getStatusTagType(data.status)">
              {{ data.statusName }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="当前节点">{{ data.currentNodeName }}</el-descriptions-item>
          <el-descriptions-item label="当前审批人">{{ data.currentApproverName || '-' }}</el-descriptions-item>
          <el-descriptions-item label="申请时间" :span="2">{{ data.applyTime }}</el-descriptions-item>
          <el-descriptions-item label="申请日期" :span="2">{{ data.applyDate || '-' }}</el-descriptions-item>
          <el-descriptions-item label="预计使用时间" :span="2">{{ data.expectedUseDate || '-' }}</el-descriptions-item>
          <el-descriptions-item label="完成时间" :span="2">{{ data.finishTime || '-' }}</el-descriptions-item>
          <el-descriptions-item label="申请事由" :span="2">{{ data.applyReason }}</el-descriptions-item>
          <el-descriptions-item label="具体用途说明" :span="2">{{ data.usageDetails || '-' }}</el-descriptions-item>
          <el-descriptions-item label="附件" :span="2">
            <el-link v-if="data.attachmentUrl" :href="data.attachmentUrl" target="_blank" type="primary">查看附件</el-link>
            <span v-else>无</span>
          </el-descriptions-item>
          <el-descriptions-item v-if="data.pdfUrl" label="PDF文件" :span="2">
            <el-link :href="data.pdfUrl" target="_blank" type="primary">查看PDF</el-link>
          </el-descriptions-item>
          <el-descriptions-item v-if="data.rejectReason" label="拒绝原因" :span="2">{{ data.rejectReason }}</el-descriptions-item>
        </el-descriptions>

        <h3 class="panel-title mt-4">区块链存证</h3>
        <div class="blockchain-container" v-loading="evidenceLoading">
          <div v-if="!evidenceList || evidenceList.length === 0" class="empty-evidence">
            <el-empty description="暂无存证记录"></el-empty>
          </div>
          <div v-else class="evidence-list">
            <div
              v-for="evidence in evidenceList"
              :key="evidence.id"
              class="evidence-item"
            >
              <div class="evidence-header">
                <div class="evidence-type">
                  <el-tag :type="getEvidenceTypeTag(evidence.businessType)" size="small">
                    {{ evidence.businessTypeName }}
                  </el-tag>
                </div>
                <div class="evidence-no">
                  <span class="label">存证编号：</span>
                  <span class="value">{{ evidence.evidenceNo }}</span>
                </div>
              </div>
              <div class="evidence-info">
                <div class="info-row">
                  <span class="label">区块高度：</span>
                  <span class="value">{{ evidence.blockHeight }}</span>
                </div>
                <div class="info-row">
                  <span class="label">存证时间：</span>
                  <span class="value">{{ formatTime(evidence.timestamp) }}</span>
                </div>
                <div class="info-row">
                  <span class="label">操作人：</span>
                  <span class="value">{{ evidence.operatorName || '-' }}</span>
                </div>
                <div class="info-row">
                  <span class="label">数据哈希：</span>
                  <span class="value hash">{{ evidence.dataHash }}</span>
                </div>
              </div>
              <div class="evidence-verify">
                <div class="verify-status">
                  <span class="label">验证状态：</span>
                  <el-tag
                    :type="evidence.verifyStatus === 1 ? 'success' : (evidence.verifyStatus === 2 ? 'danger' : 'info')"
                    size="small"
                  >
                    {{ evidence.verifyStatusName }}
                  </el-tag>
                </div>
                <div v-if="evidence.verifyTime" class="verify-time">
                  <span class="label">验证时间：</span>
                  <span class="value">{{ formatTime(evidence.verifyTime) }}</span>
                </div>
                <el-button
                  size="small"
                  type="primary"
                  @click="handleVerify(evidence)"
                  :loading="verifying && verifyingEvidenceId === evidence.id"
                >
                  {{ evidence.verifyStatus === 0 ? '验证' : '重新验证' }}
                </el-button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="right-panel">
        <h3 class="panel-title">审批流程</h3>
        <div class="flow-steps-container" v-loading="loading">
          <el-steps direction="vertical" :active="activeStep" finish-status="success">
            <el-step
              v-for="(node, index) in flowNodes"
              :key="node.id"
              :status="getStepStatus(node)"
              :icon="getStepIcon(node)"
            >
              <template #title>
                <div class="step-title">{{ node.nodeName }}</div>
              </template>
              <template #description>
                <div class="step-description">
                  <div v-if="node.approverName" class="node-approver">
                    <span class="approver-name">{{ node.approverName }}</span>
                    <el-tag v-if="node.roleName" size="small" type="info" class="approver-role">{{ node.roleName }}</el-tag>
                  </div>
                  <div v-if="node.finishTime" class="node-time">
                    <el-icon><Clock /></el-icon>
                    {{ formatTime(node.finishTime) }}
                  </div>
                  <div v-if="node.type === 'revoke'" class="node-result">
                    <el-tag type="danger" size="small">已撤销</el-tag>
                  </div>
                  <div v-if="node.type === 'approve' && node.approveResult != null" class="node-result">
                    <el-tag :type="node.approveResult === 1 ? 'success' : 'danger'" size="small">
                      {{ node.approveResult === 1 ? '已通过' : '已拒绝' }}
                    </el-tag>
                  </div>
                  <div v-if="node.comment" class="node-comment">
                    <div class="comment-label">审批意见：</div>
                    <div class="comment-text">{{ node.comment }}</div>
                  </div>
                </div>
              </template>
            </el-step>
          </el-steps>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue';
import { VideoPlay, VideoPause, Clock, CircleCheck, CircleClose, Lock } from '@element-plus/icons-vue';
import { getEvidenceListByBusiness, verifyEvidence } from '@/api/blockchain.js';
import { ElMessage } from 'element-plus';

const props = defineProps({
  data: {
    type: Object,
    required: true,
    default: () => ({})
  },
  loading: {
    type: Boolean,
    default: false
  }
});

const evidenceList = ref([]);
const evidenceLoading = ref(false);
const verifying = ref(false);
const verifyingEvidenceId = ref(null);

const flowNodes = computed(() => {
  if (!props.data.processNodes || props.data.processNodes.length === 0) {
    return [];
  }

  return props.data.processNodes.map(node => ({
    id: node.id,
    type: node.type,
    nodeName: node.nodeName,
    status: node.status === 2 ? 'completed' : (node.status === 3 ? 'rejected' : 'pending'),
    approverName: node.approverName,
    roleName: node.roleName,
    finishTime: node.finishTime,
    approveResult: node.approveResult,
    comment: node.comment
  }));
});

const activeStep = computed(() => {
  const nodes = flowNodes.value;
  if (nodes.length === 0) return 0;
  
  let activeIndex = 0;
  for (let i = 0; i < nodes.length; i++) {
    if (nodes[i].status === 'completed') {
      activeIndex = i + 1;
    } else if (nodes[i].status === 'rejected') {
      activeIndex = i;
      break;
    } else if (nodes[i].status === 'pending') {
      activeIndex = i;
      break;
    }
  }
  
  return activeIndex;
});

const getStepStatus = (node) => {
  if (node.status === 'completed') {
    return 'success';
  } else if (node.status === 'rejected') {
    return 'error';
  } else {
    return 'wait';
  }
};

const getStepIcon = (node) => {
  if (node.type === 'start') {
    return VideoPlay;
  } else if (node.type === 'end') {
    return VideoPause;
  } else if (node.type === 'revoke') {
    return CircleClose;
  } else if (node.status === 'completed') {
    return CircleCheck;
  } else if (node.status === 'rejected') {
    return CircleClose;
  }
  return null;
};

const getStatusTagType = (status) => {
  const map = {0: 'info', 1: 'warning', 2: 'success', 3: 'danger', 4: 'info'};
  return map[status] || 'info';
};

const getUrgencyTagType = (level) => {
  const map = {1: 'info', 2: 'warning', 3: 'danger'};
  return map[level] || 'info';
};

const formatTime = (time) => {
  if (!time) return '-';
  return new Date(time).toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  });
};

const getEvidenceTypeTag = (businessType) => {
  const map = { 'APPLY': 'primary', 'APPROVE': 'success', 'STAMP': 'warning' };
  return map[businessType] || 'info';
};

const loadEvidenceList = async () => {
  if (!props.data.id) return;
  
  evidenceLoading.value = true;
  try {
    const response = await getEvidenceListByBusiness(props.data.id);
    if (response.status === 200 && response.data) {
      evidenceList.value = response.data || [];
    } else {
      evidenceList.value = [];
    }
  } catch (error) {
    console.error('获取存证列表失败:', error);
    evidenceList.value = [];
  } finally {
    evidenceLoading.value = false;
  }
};

const handleVerify = async (evidence) => {
  verifying.value = true;
  verifyingEvidenceId.value = evidence.id;
  
  try {
    const response = await verifyEvidence(evidence.id);
    if (response.status === 200 && response.data) {
      const result = response.data;
      
      const index = evidenceList.value.findIndex(e => e.id === evidence.id);
      if (index !== -1) {
        if (result.isValid && result.isDataConsistent) {
          ElMessage.success('验证通过：数据完整性验证通过，未被篡改，且与当前数据库数据一致');
          evidenceList.value[index].verifyStatus = 1;
          evidenceList.value[index].verifyStatusName = '验证通过';
        } else if (!result.isValid) {
          ElMessage.error('验证失败：数据完整性验证失败，可能已被篡改');
          evidenceList.value[index].verifyStatus = 2;
          evidenceList.value[index].verifyStatusName = '验证失败';
        } else {
          ElMessage.error('验证失败：数据完整性验证通过，但与当前数据库数据不一致，数据可能已被篡改');
          evidenceList.value[index].verifyStatus = 2;
          evidenceList.value[index].verifyStatusName = '验证失败';
        }
        evidenceList.value[index].verifyTime = new Date().toISOString();
      }
    } else {
      ElMessage.error('验证失败');
    }
  } catch (error) {
    console.error('验证失败:', error);
    ElMessage.error('验证失败');
  } finally {
    verifying.value = false;
    verifyingEvidenceId.value = null;
  }
};

watch(() => props.data.id, () => {
  if (props.data.id) {
    loadEvidenceList();
  }
}, { immediate: true });
</script>

<style scoped>
.application-detail-container {
  background-color: #f5f7fa;
  height: 100%;
  padding: 16px;
  overflow: hidden;
}

.detail-content {
  display: flex;
  gap: 16px;
  height: 100%;
}

.left-panel {
  flex: 0 0 60%;
  background: white;
  border-radius: 8px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
}

.right-panel {
  flex: 0 0 40%;
  background: white;
  border-radius: 8px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
}

.panel-title {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 2px solid #409eff;
  flex-shrink: 0;
}

.descriptions {
  margin-top: 8px;
  flex: 1;
}

.flow-steps-container {
  flex: 1;
  padding: 8px 0;
}

.blockchain-container {
  flex: 1;
  padding: 8px 0;
  max-height: 400px;
  overflow-y: auto;
}

.empty-evidence {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 200px;
}

.evidence-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.evidence-item {
  background: #f8f9fa;
  border: 1px solid #e4e7ed;
  border-radius: 8px;
  padding: 12px;
  transition: all 0.3s ease;
}

.evidence-item:hover {
  box-shadow: 0 2px 8px rgba(64, 158, 255, 0.1);
}

.evidence-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.evidence-type {
  flex-shrink: 0;
}

.evidence-no {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
}

.evidence-no .label {
  color: #909399;
}

.evidence-no .value {
  color: #303133;
  font-weight: 500;
}

.evidence-info {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 8px;
}

.info-row {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
}

.info-row .label {
  color: #909399;
  flex-shrink: 0;
}

.info-row .value {
  color: #303133;
  font-weight: 500;
}

.info-row .value.hash {
  font-family: 'Courier New', monospace;
  font-size: 11px;
  word-break: break-all;
}

.evidence-verify {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 8px;
  border-top: 1px dashed #dcdfe6;
}

.verify-status {
  display: flex;
  align-items: center;
  gap: 6px;
}

.verify-status .label {
  color: #909399;
  font-size: 12px;
}

.verify-time {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
}

.verify-time .label {
  color: #909399;
}

.verify-time .value {
  color: #303133;
  font-weight: 500;
}

.step-title {
  font-size: 14px;
  font-weight: 600;
  color: #303133;
}

.step-description {
  margin-top: 6px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.node-approver {
  display: flex;
  align-items: center;
  gap: 6px;
}

.approver-name {
  font-size: 13px;
  color: #606266;
  font-weight: 500;
}

.approver-role {
  font-size: 11px;
}

.node-time {
  display: flex;
  align-items: center;
  gap: 3px;
  font-size: 11px;
  color: #909399;
}

.node-result {
  align-self: flex-start;
}

.node-comment {
  background: #f5f7fa;
  padding: 6px 10px;
  border-radius: 4px;
  border-left: 3px solid #409eff;
  margin-top: 4px;
}

.comment-label {
  font-size: 11px;
  color: #909399;
  margin-bottom: 3px;
}

.comment-text {
  font-size: 12px;
  color: #303133;
  line-height: 1.4;
}

:deep(.el-descriptions__body) {
  display: flex;
  flex-direction: column;
}

:deep(.el-descriptions__table) {
  flex: 1;
}

:deep(.el-descriptions__table .el-descriptions__cell) {
  padding: 8px 12px;
  font-size: 13px;
}

:deep(.el-descriptions__label) {
  font-weight: 600;
  color: #606266;
  background-color: #fafafa;
  font-size: 13px;
}

:deep(.el-step__title) {
  font-size: 14px;
  font-weight: 600;
}

:deep(.el-step__description) {
  padding-top: 6px;
}

:deep(.el-step.is-vertical .el-step__main) {
  padding-left: 10px;
}

:deep(.el-step__icon) {
  width: 28px;
  height: 28px;
}

:deep(.el-step__icon-inner) {
  font-size: 14px;
}

:deep(.el-step.is-vertical) {
  flex: 1;
}

:deep(.el-step__head) {
  padding-right: 8px;
}

:deep(.el-step__line) {
  width: 1px;
}

:deep(.el-step__line-inner) {
  border-width: 1px;
}
</style>
