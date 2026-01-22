<template>
  <div class="seal-archive-container">
    <div class="mb-4 bg-white p-4 rounded shadow">
      <el-form :inline="true" :model="queryParams" class="flex items-center justify-center w-full">
        <div class="flex items-center justify-center space-x-4">
          <el-form-item label="印章编码" label-width="80px" class="mb-0">
            <el-input
              v-model="queryParams.code"
              placeholder="请输入印章编码"
              clearable
              @keyup.enter="handleQuery"
              style="width: 150px;"
            />
          </el-form-item>
          
          <el-form-item label="印章名称" label-width="80px" class="mb-0">
            <el-input
              v-model="queryParams.name"
              placeholder="请输入印章名称"
              clearable
              @keyup.enter="handleQuery"
              style="width: 150px;"
            />
          </el-form-item>
          
          <el-form-item label="状态" label-width="50px" class="mb-0">
            <el-select
              v-model="queryParams.status"
              placeholder="选择状态"
              clearable
              style="width: 120px;"
            >
              <el-option label="启用" :value="1"/>
              <el-option label="停用" :value="0"/>
              <el-option label="损坏" :value="2"/>
              <el-option label="丢失" :value="3"/>
            </el-select>
          </el-form-item>
          
          <el-button type="primary" @click="handleQuery">
            <el-icon><Search /></el-icon>
            搜索
          </el-button>
          <el-button @click="handleResetQuery">
            重置
          </el-button>
          <el-button type="danger" @click="handleBatchDelete" :disabled="selectedRows.length === 0">
            <el-icon><Delete /></el-icon>
            批量删除
          </el-button>
          <el-button type="primary" @click="handleAdd">
            <el-icon><Plus /></el-icon>
            新增印章
          </el-button>
        </div>
      </el-form>
    </div>

    <div class="bg-white rounded shadow overflow-hidden">
      <el-table
        :data="sealList"
        v-loading="loading"
        stripe
        style="width: 100%"
        @selection-change="handleSelectionChange"
        fit
        max-height="400"
        :header-cell-style="{background: '#f5f7fa', color: '#606266', fontWeight: '600'}"
      >
        <el-table-column type="selection" width="55"/>
        <el-table-column type="index" label="序号" width="60" align="center">
          <template #default="{ $index }">
            <span class="text-gray-600 font-medium">{{ (pagination.pageNum - 1) * pagination.pageSize + $index + 1 }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="code" label="印章编码" min-width="120"/>
        <el-table-column prop="name" label="印章名称" min-width="120"/>
        <el-table-column prop="categoryName" label="分类" min-width="100"/>
        <el-table-column prop="storageLocation" label="存放位置" min-width="120"/>
        <el-table-column prop="custodyUserName" label="保管人" min-width="100"/>
        <el-table-column prop="status" label="状态" min-width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="getStatusTagType(row.status)">
              {{ getStatusText(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="isArchived" label="归档状态" min-width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="row.isArchived === 1 ? 'success' : 'info'">
              {{ row.isArchived === 1 ? '已归档' : '未归档' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" min-width="200" fixed="right" align="center">
          <template #default="{ row }">
            <div class="flex items-center justify-center space-x-2">
              <el-button size="small" @click="handleEdit(row)" type="primary" plain>
                <el-icon><Edit /></el-icon>
                编辑
              </el-button>
              <el-popconfirm
                title="确定要删除此印章吗？"
                @confirm="handleDelete(row.id)"
              >
                <template #reference>
                  <el-button size="small" type="danger" plain>
                    <el-icon><Delete /></el-icon>
                    删除
                  </el-button>
                </template>
              </el-popconfirm>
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
      :title="dialogTitle"
      v-model="dialogVisible"
      width="600px"
      :close-on-click-modal="false"
    >
      <el-form
        :model="formData"
        :rules="formRules"
        ref="formRef"
        label-width="100px"
      >
        <el-form-item label="印章编码" prop="code">
          <el-input
            v-model="formData.code"
            :disabled="!!formData.id"
            placeholder="请输入印章编码"
          />
        </el-form-item>
        <el-form-item label="印章名称" prop="name">
          <el-input v-model="formData.name" placeholder="请输入印章名称"/>
        </el-form-item>
        <el-form-item label="所属分类" prop="categoryId">
          <el-input v-model="formData.categoryId" placeholder="请输入所属分类ID"/>
        </el-form-item>
        <el-form-item label="存放位置" prop="storageLocation">
          <el-input v-model="formData.storageLocation" placeholder="请输入存放位置"/>
        </el-form-item>
        <el-form-item label="保管人ID" prop="custodyUserId">
          <el-input v-model="formData.custodyUserId" placeholder="请输入保管人ID"/>
        </el-form-item>
        <el-form-item label="印章描述" prop="description">
          <el-input
            v-model="formData.description"
            type="textarea"
            :rows="3"
            placeholder="请输入印章描述"
          />
        </el-form-item>
        <el-form-item label="印章图片" prop="imageUrl">
          <el-input v-model="formData.imageUrl" placeholder="请输入印章图片URL"/>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select v-model="formData.status" placeholder="请选择状态" style="width: 100%">
            <el-option label="启用" :value="1"/>
            <el-option label="停用" :value="0"/>
            <el-option label="损坏" :value="2"/>
            <el-option label="丢失" :value="3"/>
          </el-select>
        </el-form-item>
        <el-form-item label="归档状态" prop="isArchived">
          <el-switch
            v-model="formData.isArchived"
            :active-value="1"
            :inactive-value="0"
            active-text="已归档"
            inactive-text="未归档"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialogVisible = false">取 消</el-button>
          <el-button type="primary" @click="handleSubmit">确 定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import {onMounted, reactive, ref} from 'vue';
import {ElMessage} from 'element-plus';
import {addSeal, deleteSeal, getSealPage, updateSeal} from '@/api/seal.js';
import {Search, Plus, Delete, Edit} from '@element-plus/icons-vue';

const sealList = ref([]);
const loading = ref(false);
const dialogVisible = ref(false);
const dialogTitle = ref('');
const formRef = ref();
const selectedRows = ref([]);

const pagination = reactive({
  pageNum: 1,
  pageSize: 10,
  total: 0
});

const queryParams = reactive({
  code: '',
  name: '',
  status: ''
});

const formData = reactive({
  id: undefined,
  code: '',
  name: '',
  categoryId: undefined,
  description: '',
  imageUrl: '',
  storageLocation: '',
  custodyUserId: undefined,
  status: 1,
  isArchived: 0
});

const formRules = {
  code: [
    {required: true, message: '请输入印章编码', trigger: 'blur'},
    {min: 2, max: 50, message: '长度在 2 到 50 个字符', trigger: 'blur'}
  ],
  name: [
    {required: true, message: '请输入印章名称', trigger: 'blur'},
    {min: 2, max: 100, message: '长度在 2 到 100 个字符', trigger: 'blur'}
  ],
  categoryId: [
    {required: true, message: '请输入所属分类ID', trigger: 'blur'}
  ],
  custodyUserId: [
    {required: true, message: '请输入保管人ID', trigger: 'blur'}
  ],
  status: [
    {required: true, message: '请选择状态', trigger: 'change'}
  ],
  isArchived: [
    {required: true, message: '请选择归档状态', trigger: 'change'}
  ]
};

const getStatusTagType = (status) => {
  const map = {0: 'info', 1: 'success', 2: 'warning', 3: 'danger'};
  return map[status] || 'info';
};

const getStatusText = (status) => {
  const map = {0: '停用', 1: '启用', 2: '损坏', 3: '丢失'};
  return map[status] || '未知';
};

const getSealList = async () => {
  loading.value = true;
  try {
    const params = {
      ...queryParams,
      pageNum: pagination.pageNum,
      pageSize: pagination.pageSize
    };

    const response = await getSealPage(params);
    if (response.status === 200) {
      sealList.value = response.data.list || [];
      pagination.total = parseInt(response.data.total) || 0;
    } else {
      ElMessage.error(response.statusText || '获取印章列表失败');
    }
  } catch (error) {
    console.error('获取印章列表失败:', error);
    ElMessage.error('获取印章列表失败');
  } finally {
    loading.value = false;
  }
};

const handleQuery = () => {
  pagination.pageNum = 1;
  getSealList();
};

const handleResetQuery = () => {
  Object.assign(queryParams, {
    code: '',
    name: '',
    status: ''
  });
  handleQuery();
};

const handleSizeChange = (val) => {
  pagination.pageSize = val;
  getSealList();
};

const handleCurrentChange = (val) => {
  pagination.pageNum = val;
  getSealList();
};

const handleAdd = () => {
  resetFormData();
  dialogTitle.value = '添加印章';
  dialogVisible.value = true;
};

const handleEdit = (row) => {
  resetFormData();
  Object.assign(formData, {...row});
  formData.status = Number(formData.status);
  formData.isArchived = Number(formData.isArchived);
  dialogTitle.value = '编辑印章';
  dialogVisible.value = true;
};

const handleDelete = async (id) => {
  try {
    const response = await deleteSeal(id.toString());
    if (response.status === 200 && response.data === true) {
      ElMessage.success('删除成功');
      getSealList();
    } else {
      ElMessage.error(response.statusText || '删除失败');
    }
  } catch (error) {
    console.error('删除印章失败:', error);
    ElMessage.error('删除失败');
  }
};

const handleSubmit = () => {
  formRef.value.validate(async (valid) => {
    if (!valid) return;

    try {
      let response;
      if (formData.id) {
        response = await updateSeal(formData.id, formData);
      } else {
        response = await addSeal(formData);
      }

      if (response.status === 200) {
        if (formData.id || (!formData.id && response.data > 0)) {
          ElMessage.success(`${formData.id ? '更新' : '添加'}成功`);
          dialogVisible.value = false;
          getSealList();
        } else {
          ElMessage.error(response.statusText || `${formData.id ? '更新' : '添加'}失败`);
        }
      } else {
        ElMessage.error(response.statusText || `${formData.id ? '更新' : '添加'}失败`);
      }
    } catch (error) {
      console.error(`${formData.id ? '更新' : '添加'}印章失败:`, error);
      ElMessage.error(`${formData.id ? '更新' : '添加'}失败`);
    }
  });
};

const resetFormData = () => {
  Object.assign(formData, {
    id: undefined,
    code: '',
    name: '',
    categoryId: undefined,
    description: '',
    imageUrl: '',
    storageLocation: '',
    custodyUserId: undefined,
    status: 1,
    isArchived: 0
  });
};

const handleSelectionChange = (selection) => {
  selectedRows.value = selection;
};

const handleBatchDelete = async () => {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请至少选择一个印章');
    return;
  }

  try {
    const ids = selectedRows.value.map(item => item.id);
    const idsStr = ids.join(',');

    const response = await deleteSeal(idsStr);
    if (response.status === 200 && response.data === true) {
      ElMessage.success('批量删除成功');
      getSealList();
      selectedRows.value = [];
    } else {
      ElMessage.error(response.statusText || '批量删除失败');
    }
  } catch (error) {
    console.error('批量删除印章失败:', error);
    ElMessage.error('批量删除失败');
  }
};

onMounted(() => {
  getSealList();
});
</script>

<style scoped>
.seal-archive-container {
  background-color: #f5f7fa;
  min-height: calc(100vh - 60px);
  padding: 20px;
}

.dialog-footer {
  text-align: right;
}
</style>