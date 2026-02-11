<template>
  <div class="home-view">
    <h1 class="home-title">智能印章管控系统</h1>
    
    <div class="overview-cards">
      <div class="card">
        <div class="card-icon">
          <el-icon><Document /></el-icon>
        </div>
        <div class="card-content">
          <div class="card-value">{{ statistics.sealCount }}</div>
          <div class="card-label">印章数量</div>
        </div>
      </div>
      
      <div class="card">
        <div class="card-icon">
          <el-icon><Clock /></el-icon>
        </div>
        <div class="card-content">
          <div class="card-value">{{ statistics.todoCount }}</div>
          <div class="card-label">待审批</div>
        </div>
      </div>
      
      <div class="card">
        <div class="card-icon">
          <el-icon><CircleCheck /></el-icon>
        </div>
        <div class="card-content">
          <div class="card-value">{{ statistics.monthlyUsage }}</div>
          <div class="card-label">本月使用</div>
        </div>
      </div>
      
      <div class="card">
        <div class="card-icon">
          <el-icon><User /></el-icon>
        </div>
        <div class="card-content">
          <div class="card-value">{{ statistics.userCount }}</div>
          <div class="card-label">用户数</div>
        </div>
      </div>
    </div>
    
    <div class="content-grid">
      <div class="content-card">
        <h2 class="card-title">最近活动</h2>
        <div class="activity-list" v-loading="loading">
          <div v-if="recentActivities.length === 0" class="empty-state">
            暂无活动记录
          </div>
          <div v-else class="activity-item" v-for="activity in recentActivities" :key="activity.id">
            <div class="activity-icon" :class="getActivityIconClass(activity)">
              <el-icon v-if="activity.activityType === 'apply'">
                <Document v-if="activity.status === 0" />
                <Loading v-else-if="activity.status === 1" />
                <CircleCheck v-else-if="activity.status === 2" />
                <CircleClose v-else-if="activity.status === 3" />
                <CircleClose v-else />
              </el-icon>
              <el-icon v-else>
                <CircleCheck v-if="activity.approveResult === 1" />
                <CircleClose v-else />
              </el-icon>
            </div>
            <div class="activity-content">
              <p class="activity-text">{{ getActivityText(activity) }}</p>
              <p class="activity-time">{{ formatTime(activity.displayTime) }}</p>
            </div>
          </div>
        </div>
      </div>
      
      <div class="content-card">
        <h2 class="card-title">快速操作</h2>
        <div class="quick-actions">
          <button class="action-btn" @click="goToNewApply">
            <el-icon><Document /></el-icon>
            <span>新建申请</span>
          </button>
          <button class="action-btn" @click="goToTodoTasks">
            <el-icon><Clock /></el-icon>
            <span>待办审批</span>
          </button>
          <button class="action-btn" @click="goToMyApplies">
            <el-icon><List /></el-icon>
            <span>已办审批</span>
          </button>
          <button class="action-btn" @click="goToMonitor">
            <el-icon><DataAnalysis /></el-icon>
            <span>监控大屏</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { getSealInfoList, getTodoTaskCount, getRecentActivities, getUserList } from '@/api/home';
import { Document, Clock, CircleCheck, CircleClose, Loading, User, List, DataAnalysis } from '@element-plus/icons-vue';

const router = useRouter();

const loading = ref(false);
const statistics = ref({
  sealCount: 0,
  todoCount: 0,
  monthlyUsage: 0,
  userCount: 0
});
const recentActivities = ref([]);

const loadStatistics = async () => {
  try {
    const [sealRes, todoRes, userRes] = await Promise.all([
      getSealInfoList({ pageNum: 1, pageSize: 1 }),
      getTodoTaskCount(),
      getUserList({ pageNum: 1, pageSize: 1 })
    ]);
    statistics.value.sealCount = sealRes.data.total || 0;
    statistics.value.todoCount = todoRes.data || 0;
    statistics.value.userCount = userRes.data.total || 0;
  } catch (error) {
    console.error('加载统计数据失败:', error);
  }
};

const loadRecentActivities = async () => {
  loading.value = true;
  try {
    const response = await getRecentActivities();
    
    const applyList = response.data.list || [];
    
    const activities = [];
    
    applyList.forEach(apply => {
      activities.push({
        ...apply,
        activityType: 'apply',
        displayTime: apply.applyTime
      });
      
      if (apply.approvalRecords && apply.approvalRecords.length > 0) {
        apply.approvalRecords.forEach(record => {
          activities.push({
            ...record,
            activityType: 'approval',
            displayTime: record.approveTime || record.taskStartTime,
            applicantName: apply.applicantName,
            sealName: apply.sealName
          });
        });
      }
    });
    
    activities.sort((a, b) => new Date(b.displayTime) - new Date(a.displayTime));
    
    recentActivities.value = activities.slice(0, 5);
    
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    
    const monthlyCount = applyList.filter(activity => {
      const applyDate = new Date(activity.applyTime);
      return applyDate.getMonth() === currentMonth && applyDate.getFullYear() === currentYear;
    }).length;
    
    statistics.value.monthlyUsage = monthlyCount;
  } catch (error) {
    console.error('加载最近活动失败:', error);
  } finally {
    loading.value = false;
  }
};

const getStatusClass = (status) => {
  const statusMap = {
    0: 'status-pending',
    1: 'status-progress',
    2: 'status-approved',
    3: 'status-rejected',
    4: 'status-revoked'
  };
  return statusMap[status] || 'status-default';
};

const getActivityIconClass = (activity) => {
  if (activity.activityType === 'approval') {
    return activity.approveResult === 1 ? 'status-approved' : 'status-rejected';
  }
  return getStatusClass(activity.status);
};

const getActivityText = (activity) => {
  if (activity.activityType === 'approval') {
    const resultText = activity.approveResult === 1 ? '同意' : '拒绝';
    return `${activity.approverName} ${resultText}了 ${activity.applicantName} 的申请`;
  }
  return `${activity.applicantName} 申请使用 ${activity.sealName}`;
};

const formatTime = (time) => {
  if (!time) return '';
  const now = new Date();
  const createTime = new Date(time);
  const diff = now - createTime;
  
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  
  if (minutes < 1) return '刚刚';
  if (minutes < 60) return `${minutes}分钟前`;
  if (hours < 24) return `${hours}小时前`;
  if (days < 7) return `${days}天前`;
  return createTime.toLocaleDateString('zh-CN');
};

const goToNewApply = () => {
  router.push('/main/seal-center/application');
};

const goToTodoTasks = () => {
  router.push('/main/approval-process/todo');
};

const goToMyApplies = () => {
  router.push('/main/approval-process/done');
};

const goToMonitor = () => {
  router.push('/main/approval-process/monitor');
};

onMounted(async () => {
  await new Promise(resolve => setTimeout(resolve, 300));
  loadStatistics();
  loadRecentActivities();
});
</script>

<style scoped>
.home-view {
  padding: 20px;
  background: #ffffff;
  min-height: calc(100vh - 120px);
}

.home-title {
  font-size: 24px;
  font-weight: bold;
  color: #1e3a8a;
  margin-bottom: 24px;
}

.overview-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.card {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  transition: all 0.3s;
}

.card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}

.card-icon {
  width: 48px;
  height: 48px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: #1e3a8a;
}

.card-content {
  flex: 1;
}

.card-value {
  font-size: 28px;
  font-weight: bold;
  color: #1e3a8a;
  margin-bottom: 4px;
}

.card-label {
  font-size: 14px;
  color: #6b7280;
}

.content-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.content-card {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.card-title {
  font-size: 18px;
  font-weight: 600;
  color: #1e3a8a;
  margin-bottom: 16px;
}

.activity-list {
  max-height: 400px;
  overflow-y: auto;
}

.empty-state {
  text-align: center;
  color: #9ca3af;
  padding: 40px 0;
}

.activity-item {
  display: flex;
  align-items: flex-start;
  padding: 12px 0;
  border-bottom: 1px solid #f3f4f6;
}

.activity-item:last-child {
  border-bottom: none;
}

.activity-icon {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 12px;
  flex-shrink: 0;
}

.status-pending {
  background: #fef3c7;
  color: #d97706;
}

.status-approved {
  background: #d1fae5;
  color: #059669;
}

.status-rejected {
  background: #fee2e2;
  color: #dc2626;
}

.status-progress {
  background: #dbeafe;
  color: #2563eb;
}

.status-revoked {
  background: #f3f4f6;
  color: #6b7280;
}

.activity-content {
  flex: 1;
}

.activity-text {
  font-size: 14px;
  font-weight: 500;
  color: #374151;
  margin-bottom: 4px;
}

.activity-time {
  font-size: 12px;
  color: #9ca3af;
}

.quick-actions {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.action-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
  color: #374151;
}

.action-btn:hover {
  background: #f3f4f6;
  border-color: #d1d5db;
  transform: translateY(-2px);
}

.action-btn .el-icon {
  font-size: 24px;
  margin-bottom: 8px;
  color: #1e3a8a;
}

.action-btn span {
  font-size: 14px;
}
</style>
