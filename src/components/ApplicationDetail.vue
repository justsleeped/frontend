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
import { VideoPlay, VideoPause, Clock, CircleCheck, CircleClose } from '@element-plus/icons-vue';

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
