<template>
  <div class="process-tree-container">
    <div v-if="!nodes || nodes.length === 0" class="empty-tree text-gray-400 py-4 text-center">
      暂无流程信息
    </div>
    <div v-else class="tree-content">
      <div v-for="(node, index) in nodes" :key="node.nodeId" class="node-item">
        <!-- 节点左侧线条和圆圈 -->
        <div class="node-left">
          <div 
            class="node-dot" 
            :class="{
              'is-completed': node.status === 2,
              'is-active': node.status === 1,
              'is-pending': node.status === 0
            }"
          >
            <el-icon v-if="node.status === 2"><Check /></el-icon>
            <span v-else>{{ index + 1 }}</span>
          </div>
          <div v-if="index < nodes.length - 1" class="node-line" :class="{ 'is-active': node.status === 2 }"></div>
        </div>
        
        <!-- 节点内容 -->
        <div class="node-right">
          <div class="node-header">
            <span class="node-name font-medium">{{ node.nodeName }}</span>
            <el-tag :type="getStatusTagType(node.status)" size="small">
              {{ getStatusText(node.status) }}
            </el-tag>
          </div>
          <div v-if="node.status === 2 || node.status === 1" class="node-details text-sm text-gray-500 mt-1">
            <span v-if="node.approverName">审批人：{{ node.approverName }}</span>
            <span v-else-if="node.roleName && node.status === 1">候选角色：{{ node.roleName }}</span>
            <span v-if="node.finishTime" class="ml-4">时间：{{ formatTime(node.finishTime) }}</span>
          </div>
          <div v-if="node.comment" class="node-comment bg-gray-50 p-2 rounded mt-2 text-sm italic text-gray-600">
            "{{ node.comment }}"
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Check } from '@element-plus/icons-vue';

const props = defineProps({
  nodes: {
    type: Array,
    default: () => []
  }
});

const getStatusTagType = (status) => {
  switch (status) {
    case 2: return 'success';
    case 1: return 'primary';
    default: return 'info';
  }
};

const getStatusText = (status) => {
  switch (status) {
    case 2: return '已通过';
    case 1: return '进行中';
    case 3: return '已拒绝';
    default: return '代办';
  }
};

const formatTime = (timeStr) => {
  if (!timeStr) return '';
  const date = new Date(timeStr);
  return date.toLocaleString();
};
</script>

<style scoped>
.process-tree-container {
  padding: 10px 0;
}

.node-item {
  display: flex;
  margin-bottom: 2px;
  position: relative;
}

.node-left {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-right: 16px;
  width: 32px;
}

.node-dot {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 2px solid #dcdfe6;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  background-color: #fff;
  color: #c0c4cc;
  z-index: 2;
}

.node-dot.is-completed {
  background-color: #67c23a;
  border-color: #67c23a;
  color: #fff;
}

.node-dot.is-active {
  border-color: #409eff;
  color: #409eff;
  background-color: #ecf5ff;
}

.node-line {
  position: absolute;
  top: 24px;
  bottom: -2px;
  width: 2px;
  background-color: #e4e7ed;
  z-index: 1;
}

.node-line.is-active {
  background-color: #67c23a;
}

.node-right {
  flex: 1;
  padding-bottom: 24px;
}

.node-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.node-name {
  color: #303133;
}
</style>
