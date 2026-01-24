<template>
  <div class="application-container">
    <div class="bg-white rounded-lg shadow p-6 mb-6">
      <div class="flex justify-between items-center mb-4">
        <h2 class="text-lg font-semibold">我的申请记录</h2>
        <el-button type="primary" @click="handleAdd">
          <el-icon><Plus /></el-icon>
          新增申请
        </el-button>
      </div>
      
      <el-table :data="applyList" v-loading="loading" stripe style="width: 100%">
        <el-table-column prop="applyNo" label="申请单号" min-width="150"/>
        <el-table-column prop="processName" label="流程模板" min-width="150"/>
        <el-table-column prop="sealName" label="印章名称" min-width="120"/>
        <el-table-column prop="sealCategoryName" label="印章分类" min-width="100"/>
        <el-table-column prop="sealTypeName" label="印章类型" min-width="100"/>
        <el-table-column prop="urgencyLevelName" label="紧急程度" min-width="100"/>
        <el-table-column prop="statusName" label="状态" min-width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="getStatusTagType(row.status)">
              {{ row.statusName }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="currentNodeName" label="当前节点" min-width="120"/>
        <el-table-column prop="currentApproverName" label="当前审批人" min-width="120"/>
        <el-table-column prop="applyTime" label="申请时间" min-width="160"/>
        <el-table-column label="操作" min-width="200" fixed="right" align="center">
          <template #default="{ row }">
            <el-button size="small" @click="handleViewDetail(row)" type="primary" plain>
              查看详情
            </el-button>
            <el-button 
              size="small" 
              @click="handleRevoke(row)" 
              type="danger" 
              plain
              :disabled="row.status !== 1"
            >
              撤销
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <div class="mt-4 flex justify-end">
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
    </div>

    <el-dialog
      :title="dialogTitle"
      v-model="dialogVisible"
      width="700px"
      :close-on-click-modal="false"
    >
      <el-form
        :model="formData"
        :rules="formRules"
        ref="formRef"
        label-width="110px"
      >
        <el-form-item label="流程模板" prop="templateId">
          <el-select v-model="formData.templateId" placeholder="请选择流程模板" style="width: 100%">
            <el-option
              v-for="template in templateList"
              :key="template.id"
              :label="template.name"
              :value="template.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="选择印章" prop="sealId">
          <el-select v-model="formData.sealId" placeholder="请选择印章" style="width: 100%" @change="handleSealChange">
            <el-option
              v-for="seal in sealList"
              :key="seal.id"
              :label="`${seal.name}`"
              :value="seal.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="印章分类" prop="sealCategory">
          <el-input v-model="sealCategoryText" disabled />
        </el-form-item>
        <el-form-item label="印章类型" prop="sealType">
          <el-input v-model="sealTypeText" disabled />
        </el-form-item>
        <el-form-item label="申请事由" prop="applyReason">
          <el-input
            v-model="formData.applyReason"
            type="textarea"
            :rows="3"
            placeholder="请详细说明用章事由..."
          />
        </el-form-item>
        <el-form-item label="具体用途说明" prop="usageDetails">
          <el-input
            v-model="formData.usageDetails"
            type="textarea"
            :rows="3"
            placeholder="请说明具体用途..."
          />
        </el-form-item>
        <el-form-item label="申请日期" prop="applyDate">
          <el-date-picker
            v-model="formData.applyDate"
            type="date"
            placeholder="选择申请日期"
            style="width: 100%"
            format="YYYY-MM-DD"
            value-format="YYYY-MM-DD"
          />
        </el-form-item>
        <el-form-item label="预计使用时间" prop="expectedUseDate">
          <el-date-picker
            v-model="formData.expectedUseDate"
            type="datetime"
            placeholder="选择预计使用时间"
            style="width: 100%"
            format="YYYY-MM-DD HH:mm:ss"
            value-format="YYYY-MM-DDTHH:mm:ss"
          />
        </el-form-item>
        <el-form-item label="紧急程度" prop="urgencyLevel">
          <el-select v-model="formData.urgencyLevel" placeholder="请选择紧急程度" style="width: 100%">
            <el-option label="普通" :value="1"/>
            <el-option label="紧急" :value="2"/>
            <el-option label="特急" :value="3"/>
          </el-select>
        </el-form-item>
        <el-form-item label="附件URL" prop="attachmentUrl">
          <el-input v-model="formData.attachmentUrl" placeholder="请输入附件URL"/>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialogVisible = false">取 消</el-button>
          <el-button type="primary" @click="handleSubmit">确 定</el-button>
        </div>
      </template>
    </el-dialog>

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
        
        <div class="mt-6">
          <h3 class="text-lg font-semibold mb-4">审批记录</h3>
          <el-timeline>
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
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import {onMounted, reactive, ref, computed} from 'vue';
import {ElMessage} from 'element-plus';
import {addSealApply, getMyStarted, revokeProcess} from '@/api/sealApply.js';
import {getSealList} from '@/api/seal.js';
import {getWorkflowTemplatePage} from '@/api/workflowTemplate.js';
import {Plus} from '@element-plus/icons-vue';

const applyList = ref([]);
const sealList = ref([]);
const templateList = ref([]);
const loading = ref(false);
const dialogVisible = ref(false);
const dialogTitle = ref('');
const detailVisible = ref(false);
const formRef = ref();
const currentApply = ref(null);

const pagination = reactive({
  pageNum:1,
  pageSize: 10,
  total: 0
});

const formData = reactive({
  templateId: undefined,
  sealId: undefined,
  applyReason: '',
  usageDetails: '',
  applyDate: '',
  expectedUseDate: '',
  urgencyLevel: 1,
  attachmentUrl: ''
});

const sealCategoryText = computed(() => {
  if (!formData.sealId) return '';
  const seal = sealList.value.find(s => s.id === formData.sealId);
  if (!seal) return '';
  return seal.category === 1 ? '院章' : '党章';
});

const sealTypeText = computed(() => {
  if (!formData.sealId) return '';
  const seal = sealList.value.find(s => s.id === formData.sealId);
  if (!seal) return '';
  return seal.sealType === 1 ? '物理章' : '电子章';
});

const formRules = {
  templateId: [
    {required: true, message: '请选择流程模板', trigger: 'change'}
  ],
  sealId: [
    {required: true, message: '请选择印章', trigger: 'change'}
  ],
  applyReason: [
    {required: true, message: '请输入申请事由', trigger: 'blur'},
    {min: 5, message: '至少输入5个字符', trigger: 'blur'}
  ],
  urgencyLevel: [
    {required: true, message: '请选择紧急程度', trigger: 'change'}
  ]
};

const getStatusTagType = (status) => {
  const map = {0: 'info', 1: 'warning', 2: 'success', 3: 'danger', 4: 'info'};
  return map[status] || 'info';
};

const getApplyList = async () => {
  loading.value = true;
  try {
    const params = {
      pageNum: pagination.pageNum,
      pageSize: pagination.pageSize
    };

    const response = await getMyStarted(params);
    if (response.status === 200) {
      applyList.value = response.data.list || [];
      pagination.total = parseInt(response.data.total) || 0;
    } else {
      ElMessage.error(response.statusText || '获取申请列表失败');
    }
  } catch (error) {
    console.error('获取申请列表失败:', error);
    ElMessage.error('获取申请列表失败');
  } finally {
    loading.value = false;
  }
};

const getSealOptions = async () => {
  try {
    const response = await getSealList();
    if (response.status === 200) {
      sealList.value = response.data || [];
    }
  } catch (error) {
    console.error('获取印章列表失败:', error);
  }
};

// 获取流程模板列表
const getTemplateList = async () => {
  try {
    const response = await getWorkflowTemplatePage({
      pageNum: 1,
      pageSize: 100,
      deployed: 1,
      status: 1
    });
    if (response.status === 200) {
      templateList.value = response.data.list || [];
    }
  } catch (error) {
    console.error('获取模板列表失败:', error);
  }
};

const handleSealChange = () => {
  const seal = sealList.value.find(s => s.id === formData.sealId);
  if (seal) {
    formData.sealCategory = seal.category;
    formData.sealType = seal.sealType;
  }
};

const handleAdd = () => {
  resetFormData();
  dialogTitle.value = '新增印章使用申请';
  dialogVisible.value = true;
};

const handleSubmit = () => {
  formRef.value.validate(async (valid) => {
    if (!valid) return;

    try {
      const submitData = {
        templateId: formData.templateId,
        sealId: formData.sealId,
        applyReason: formData.applyReason,
        usageDetails: formData.usageDetails,
        applyDate: formData.applyDate,
        expectedUseDate: formData.expectedUseDate,
        urgencyLevel: formData.urgencyLevel,
        attachmentUrl: formData.attachmentUrl
      };
      const response = await addSealApply(submitData);
      if (response.status === 200) {
        if (response.data > 0) {
          ElMessage.success('申请提交成功');
          dialogVisible.value = false;
          getApplyList();
        } else {
          ElMessage.error(response.statusText || '申请提交失败');
        }
      } else {
        ElMessage.error(response.statusText || '申请提交失败');
      }
    } catch (error) {
      console.error('提交申请失败:', error);
      ElMessage.error('提交申请失败');
    }
  });
};

const handleViewDetail = (row) => {
  currentApply.value = row;
  detailVisible.value = true;
};

const handleRevoke = async (row) => {
  try {
    const response = await revokeProcess(row.id);
    if (response.status === 200) {
      ElMessage.success('撤销成功');
      getApplyList();
    } else {
      ElMessage.error(response.statusText || '撤销失败');
    }
  } catch (error) {
    console.error('撤销申请失败:', error);
    ElMessage.error('撤销失败');
  }
};

const resetFormData = () => {
  Object.assign(formData, {
    templateId: undefined,
    sealId: undefined,
    applyReason: '',
    usageDetails: '',
    applyDate: '',
    expectedUseDate: '',
    urgencyLevel: 1,
    attachmentUrl: ''
  });
};

const handleSizeChange = (val) => {
  pagination.pageSize = val;
  getApplyList();
};

const handleCurrentChange = (val) => {
  pagination.pageNum = val;
  getApplyList();
};

onMounted(() => {
  getTemplateList();
  getSealOptions();
  getApplyList();
});
</script>

<style scoped>
.application-container {
  background-color: #f5f7fa;
  min-height: calc(100vh - 60px);
  padding: 20px;
}

.dialog-footer {
  text-align: right;
}
</style>
