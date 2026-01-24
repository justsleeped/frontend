<template>
  <div class="todo-container">
    <h1 class="text-2xl font-bold text-gray-800 mb-6">我的待办</h1>
    
    <div class="mb-4 bg-white p-4 rounded shadow">
      <el-form :inline="true" :model="queryParams" class="flex items-center justify-center w-full">
        <div class="flex items-center justify-center space-x-4">
          <el-form-item label="任务名称" label-width="80px" class="mb-0">
            <el-input
              v-model="queryParams.taskName"
              placeholder="请输入任务名称"
              clearable
              @keyup.enter="handleQuery"
              style="width: 150px;"
            />
          </el-form-item>
          
          <el-form-item label="流程名称" label-width="80px" class="mb-0">
            <el-input
              v-model="queryParams.processName"
              placeholder="请输入流程名称"
              clearable
              @keyup.enter="handleQuery"
              style="width: 150px;"
            />
          </el-form-item>
          
          <el-form-item label="申请人" label-width="60px" class="mb-0">
            <el-input
              v-model="queryParams.applicantName"
              placeholder="请输入申请人"
              clearable
              @keyup.enter="handleQuery"
              style="width: 120px;"
            />
          </el-form-item>
          
          <el-form-item label="申请单号" label-width="80px" class="mb-0">
            <el-input
              v-model="queryParams.applyNo"
              placeholder="请输入申请单号"
              clearable
              @keyup.enter="handleQuery"
              style="width: 150px;"
            />
          </el-form-item>
          
          <el-button type="primary" @click="handleQuery">
            <el-icon><Search /></el-icon>
            搜索
          </el-button>
          <el-button @click="handleResetQuery">
            重置
          </el-button>
        </div>
      </el-form>
    </div>

    <div class="bg-white rounded shadow overflow-hidden">
      <el-table
        :data="todoList"
        v-loading="loading"
        stripe
        style="width: 100%"
        fit
        max-height="400"
        :header-cell-style="{background: '#f5f7fa', color: '#606266', fontWeight: '600'}"
      >
        <el-table-column type="index" label="序号" width="60" align="center">
          <template #default="{ $index }">
            <span class="text-gray-600 font-medium">{{ (pagination.pageNum - 1) * pagination.pageSize + $index + 1 }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="applyNo" label="申请单号" min-width="150"/>
        <el-table-column prop="taskName" label="任务名称" min-width="120"/>
        <el-table-column prop="processName" label="流程名称" min-width="120"/>
        <el-table-column prop="applicantName" label="申请人" min-width="100"/>
        <el-table-column prop="sealName" label="印章名称" min-width="120"/>
        <el-table-column prop="statusName" label="申请状态" min-width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="getStatusTagType(row.status)">
              {{ row.statusName }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="currentNodeName" label="当前节点" min-width="120"/>
        <el-table-column prop="taskCreateTime" label="任务创建时间" min-width="160"/>
        <el-table-column label="操作" min-width="200" fixed="right" align="center">
          <template #default="{ row }">
            <div class="flex items-center justify-center space-x-2">
              <el-button size="small" @click="handleViewDetail(row)" type="primary" plain>
                查看
              </el-button>
              <el-button size="small" @click="handleApprove(row)" type="success" plain>
                <el-icon><Check /></el-icon>
                审批
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <div class="mt-4 flex justify-end bg-white p-4 rounded">
      <el-pagination
        v-model:current-page="pagination.pageNum"
        v-model:page-size="pagination.pageSize"
        :page-sizes="[10, 20, 50, 100]"
        :total="pagination.total"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        background
      />
    </div>

    <el-dialog
      title="申请详情"
      v-model="detailVisible"
      width="900px"
    >
      <div v-if="currentApply">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="申请单号">{{ currentApply.applyNo }}</el-descriptions-item>
          <el-descriptions-item label="印章名称">{{ currentApply.sealName }}</el-descriptions-item>
          <el-descriptions-item label="印章分类">{{ currentApply.sealCategoryName }}</el-descriptions-item>
          <el-descriptions-item label="印章类型">{{ currentApply.sealTypeName }}</el-descriptions-item>
          <el-descriptions-item label="申请人">{{ currentApply.applicantName }}</el-descriptions-item>
          <el-descriptions-item label="学号">{{ currentApply.applicantNo }}</el-descriptions-item>
          <el-descriptions-item label="紧急程度">{{ currentApply.urgencyLevelName }}</el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag :type="getStatusTagType(currentApply.status)">
              {{ currentApply.statusName }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="当前节点">{{ currentApply.currentNodeName }}</el-descriptions-item>
          <el-descriptions-item label="当前审批人">{{ currentApply.currentApproverName || '-' }}</el-descriptions-item>
          <el-descriptions-item label="申请时间" :span="2">{{ currentApply.applyTime }}</el-descriptions-item>
          <el-descriptions-item label="申请日期" :span="2">{{ currentApply.applyDate || '-' }}</el-descriptions-item>
          <el-descriptions-item label="预计使用时间" :span="2">{{ currentApply.expectedUseDate || '-' }}</el-descriptions-item>
          <el-descriptions-item label="完成时间" :span="2">{{ currentApply.finishTime || '-' }}</el-descriptions-item>
          <el-descriptions-item label="申请事由" :span="2">{{ currentApply.applyReason }}</el-descriptions-item>
          <el-descriptions-item label="具体用途说明" :span="2">{{ currentApply.usageDetails || '-' }}</el-descriptions-item>
          <el-descriptions-item label="附件" :span="2">
            <el-link v-if="currentApply.attachmentUrl" :href="currentApply.attachmentUrl" target="_blank" type="primary">查看附件</el-link>
            <span v-else>无</span>
          </el-descriptions-item>
          <el-descriptions-item v-if="currentApply.rejectReason" label="拒绝原因" :span="2">{{ currentApply.rejectReason }}</el-descriptions-item>
        </el-descriptions>
        
        <div class="mt-6" v-loading="detailLoading">
          <h3 class="text-lg font-semibold mb-4">流程进度</h3>
          <ProcessFlowTree :nodes="currentApply.processNodes" />
        </div>

        <div class="mt-6">
          <h3 class="text-lg font-semibold mb-4">审批记录</h3>
          <el-timeline v-if="currentApply.approvalRecords && currentApply.approvalRecords.length > 0">
            <el-timeline-item
              v-for="record in currentApply.approvalRecords"
              :key="record.id"
              :timestamp="record.approveTime"
              placement="top"
            >
              <el-card>
                <h4>{{ record.taskName }}</h4>
                <p class="mt-2">审批人：{{ record.approverName }}（{{ record.approverRoleName }}）</p>
                <p>审批结果：<el-tag :type="record.approveResult === 1 ? 'success' : 'danger'">{{ record.approveResultName }}</el-tag></p>
                <p v-if="record.approveComment">审批意见：{{ record.approveComment }}</p>
              </el-card>
            </el-timeline-item>
          </el-timeline>
          <div v-else class="text-gray-400 text-center py-4">暂无审批记录</div>
        </div>
      </div>
    </el-dialog>


    <el-dialog
      title="审批"
      v-model="approveVisible"
      width="600px"
      :close-on-click-modal="false"
    >
      <el-form
        :model="approveForm"
        :rules="approveRules"
        ref="approveFormRef"
        label-width="100px"
      >
        <el-form-item label="申请单号">
          <span>{{ currentApply?.applyNo }}</span>
        </el-form-item>
        <el-form-item label="印章名称">
          <span>{{ currentApply?.sealName }}</span>
        </el-form-item>
        <el-form-item label="申请事由">
          <span>{{ currentApply?.applyReason }}</span>
        </el-form-item>
        <el-form-item label="审批结果" prop="approveResult">
          <el-radio-group v-model="approveForm.approveResult">
            <el-radio :value="1">同意</el-radio>
            <el-radio :value="2">拒绝</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="审批意见" prop="approveComment">
          <el-input
            v-model="approveForm.approveComment"
            type="textarea"
            :rows="4"
            placeholder="请输入审批意见..."
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="approveVisible = false">取 消</el-button>
          <el-button type="primary" @click="handleApproveSubmit">确 定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import {onMounted, reactive, ref} from 'vue';
import {ElMessage} from 'element-plus';
import {getTodoTasksPage, approveTask, rejectTask} from '@/api/approvalTask.js';
import {getSealApplyById} from '@/api/sealApply.js';
import {Search, Check} from '@element-plus/icons-vue';
import ProcessFlowTree from '@/components/ProcessFlowTree.vue';

const todoList = ref([]);
const loading = ref(false);
const detailVisible = ref(false);
const detailLoading = ref(false);
const approveVisible = ref(false);
const approveFormRef = ref();
const currentApply = ref(null);


const pagination = reactive({
  pageNum:1,
  pageSize: 10,
  total: 0
});

const queryParams = reactive({
  taskName: '',
  processName: '',
  applicantName: '',
  applyNo: ''
});

const approveForm = reactive({
  taskId: '',
  approveResult: 1,
  approveComment: ''
});

const approveRules = {
  approveResult: [
    {required: true, message: '请选择审批结果', trigger: 'change'}
  ],
  approveComment: [
    {required: true, message: '请输入审批意见', trigger: 'blur'}
  ]
};

const getStatusTagType = (status) => {
  const map = {0: 'info', 1: 'warning', 2: 'success', 3: 'danger', 4: 'info'};
  return map[status] || 'info';
};

const getUrgencyTagType = (level) => {
  const map = {1: 'info', 2: 'warning', 3: 'danger'};
  return map[level] || 'info';
};

const getTodoList = async () => {
  loading.value = true;
  try {
    const params = {
      ...queryParams,
      pageNum: pagination.pageNum,
      pageSize: pagination.pageSize
    };

    const response = await getTodoTasksPage(params);
    if (response.status === 200) {
      todoList.value = response.data.list || [];
      pagination.total = parseInt(response.data.total) || 0;
    } else {
      ElMessage.error(response.statusText || '获取待办列表失败');
    }
  } catch (error) {
    console.error('获取待办列表失败:', error);
    ElMessage.error('获取待办列表失败');
  } finally {
    loading.value = false;
  }
};

const handleQuery = () => {
  pagination.pageNum = 1;
  getTodoList();
};

const handleResetQuery = () => {
  Object.assign(queryParams, {
    taskName: '',
    processName: '',
    applicantName: '',
    applyNo: ''
  });
  handleQuery();
};

const handleSizeChange = (val) => {
  pagination.pageSize = val;
  getTodoList();
};

const handleCurrentChange = (val) => {
  pagination.pageNum = val;
  getTodoList();
};

const handleViewDetail = async (row) => {
  currentApply.value = row;
  detailVisible.value = true;
  
  if (row.applyId) {
    detailLoading.value = true;
    try {
      const response = await getSealApplyById(row.applyId);
      if (response.status === 200) {
        currentApply.value = response.data;
      }
    } catch (error) {
      console.error('获取申请详情失败:', error);
    } finally {
      detailLoading.value = false;
    }
  }
};


const handleApprove = (row) => {
  currentApply.value = row;
  Object.assign(approveForm, {
    taskId: row.taskId,
    approveResult: 1,
    approveComment: ''
  });
  approveVisible.value = true;
};

const handleApproveSubmit = () => {
  approveFormRef.value.validate(async (valid) => {
    if (!valid) return;

    try {
      let response;
      if (approveForm.approveResult === 1) {
        response = await approveTask(approveForm.taskId, approveForm.approveComment);
      } else {
        response = await rejectTask(approveForm.taskId, approveForm.approveComment);
      }
      
      if (response.status === 200) {
        ElMessage.success('审批成功');
        approveVisible.value = false;
        getTodoList();
      } else {
        ElMessage.error(response.statusText || '审批失败');
      }
    } catch (error) {
      console.error('审批失败:', error);
      ElMessage.error('审批失败');
    }
  });
};

onMounted(() => {
  getTodoList();
});
</script>

<style scoped>
.todo-container {
  background-color: #f5f7fa;
  min-height: calc(100vh - 60px);
  padding: 20px;
}

.dialog-footer {
  text-align: right;
}
</style>
