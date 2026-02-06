<template>
    <div class="bg-white rounded-lg shadow p-6 mb-6">
        <div class="mb-4 bg-white p-4">
            <el-form :inline="true" :model="queryParams" class="flex items-center justify-center w-full">
                <div class="flex items-center justify-center space-x-4">
                    <el-form-item label="印章名称" label-width="80px" class="mb-0">
                        <el-input
                            v-model="queryParams.name"
                            placeholder="请输入印章名称"
                            clearable
                            @keyup.enter="handleQuery"
                            style="width: 150px;"
                        />
                    </el-form-item>

                    <el-form-item label="所属分类" label-width="80px" class="mb-0">
                        <el-select
                            v-model="queryParams.category"
                            placeholder="选择分类"
                            clearable
                            style="width: 120px;"
                        >
                            <el-option label="院章" :value="1"/>
                            <el-option label="党章" :value="2"/>
                        </el-select>
                    </el-form-item>

                    <el-form-item label="印章类型" label-width="80px" class="mb-0">
                        <el-select
                            v-model="queryParams.sealType"
                            placeholder="选择类型"
                            clearable
                            style="width: 120px;"
                        >
                            <el-option label="物理章" :value="1"/>
                            <el-option label="电子章" :value="2"/>
                        </el-select>
                    </el-form-item>

                    <el-form-item label="状态" label-width="50px" class="mb-0">
                        <el-select
                            v-model="queryParams.status"
                            placeholder="选择状态"
                            clearable
                            style="width: 100px;"
                        >
                            <el-option label="启用" :value="1"/>
                            <el-option label="停用" :value="0"/>
                        </el-select>
                    </el-form-item>

                    <el-button type="primary" @click="handleQuery">
                        <el-icon>
                            <Search/>
                        </el-icon>
                        搜索
                    </el-button>
                    <el-button @click="handleResetQuery">
                        重置
                    </el-button>
                    <el-button type="danger" @click="handleBatchDelete" :disabled="selectedRows.length === 0">
                        <el-icon>
                            <Delete/>
                        </el-icon>
                        批量删除
                    </el-button>
                    <el-button type="primary" @click="handleAdd">
                        <el-icon>
                            <Plus/>
                        </el-icon>
                        新增印章
                    </el-button>
                </div>
            </el-form>
        </div>

        <div class="bg-white overflow-hidden">
            <el-table
                :data="sealList"
                v-loading="loading"
                style="width: 100%"
                @selection-change="handleSelectionChange"
                fit
                max-height="360"
            >
                <el-table-column type="selection" width="55"/>
                <el-table-column type="index" label="序号" width="60" align="center">
                    <template #default="{ $index }">
                        <span class="text-gray-600 font-medium">{{
                                (pagination.pageNum - 1) * pagination.pageSize + $index + 1
                            }}</span>
                    </template>
                </el-table-column>
                <el-table-column prop="code" label="印章编码" min-width="120"/>
                <el-table-column prop="name" label="印章名称" min-width="120"/>
                <el-table-column prop="category" label="所属分类" min-width="100" align="center">
                    <template #default="{ row }">
                        <el-tag :type="row.category === 1 ? 'primary' : 'success'">
                            {{ row.category === 1 ? '院章' : '党章' }}
                        </el-tag>
                    </template>
                </el-table-column>
                <el-table-column prop="sealType" label="印章类型" min-width="100" align="center">
                    <template #default="{ row }">
                        <el-tag :type="row.sealType === 1 ? 'warning' : 'info'">
                            {{ row.sealType === 1 ? '物理章' : '电子章' }}
                        </el-tag>
                    </template>
                </el-table-column>
                <el-table-column prop="imageUrl" label="印章图片" min-width="120" align="center">
                    <template #default="{ row }">
                        <el-image
                            v-if="row.imageUrl"
                            :src="row.imageUrl"
                            :preview-src-list="[row.imageUrl]"
                            fit="cover"
                            style="width: 60px; height: 60px; border-radius: 4px;"
                            preview-teleported
                        />
                        <span v-else class="text-gray-400">暂无图片</span>
                    </template>
                </el-table-column>
                <el-table-column prop="status" label="状态" min-width="100" align="center">
                    <template #default="{ row }">
                        <el-tag :type="getStatusTagType(row.status)">
                            {{ getStatusText(row.status) }}
                        </el-tag>
                    </template>
                </el-table-column>
                <el-table-column label="操作" min-width="200" fixed="right" align="center">
                    <template #default="{ row }">
                        <div class="flex items-center justify-center space-x-2">
                            <el-button size="small" @click="handleEdit(row)" type="primary" plain>
                                <el-icon>
                                    <Edit/>
                                </el-icon>
                                编辑
                            </el-button>
                            <el-popconfirm
                                title="确定要删除此印章吗？"
                                @confirm="handleDelete(row.id)"
                            >
                                <template #reference>
                                    <el-button size="small" type="danger" plain>
                                        <el-icon>
                                            <Delete/>
                                        </el-icon>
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
                <el-form-item label="所属分类" prop="category">
                    <el-select v-model="formData.category" placeholder="请选择所属分类" style="width: 100%">
                        <el-option label="院章" :value="1"/>
                        <el-option label="党章" :value="2"/>
                    </el-select>
                </el-form-item>
                <el-form-item label="印章类型" prop="sealType">
                    <el-select v-model="formData.sealType" placeholder="请选择印章类型" style="width: 100%">
                        <el-option label="物理章" :value="1"/>
                        <el-option label="电子章" :value="2"/>
                    </el-select>
                </el-form-item>
                <el-form-item label="印章图片" prop="imageUrl">
                    <el-upload
                        class="seal-image-uploader"
                        :action="uploadAction"
                        :headers="uploadHeaders"
                        :show-file-list="false"
                        :on-success="handleUploadSuccess"
                        :before-upload="beforeUpload"
                        :on-error="handleUploadError"
                        accept="image/jpeg,image/jpg,image/png,image/gif"
                    >
                        <img v-if="formData.imageUrl" :src="formData.imageUrl" class="seal-image"/>
                        <el-icon v-else class="seal-uploader-icon"><Plus /></el-icon>
                    </el-upload>
                    <div class="text-gray-500 text-xs mt-1">支持jpg、jpeg、png、gif格式，文件大小不超过10MB</div>
                </el-form-item>
                <el-form-item label="印章描述" prop="description">
                    <el-input
                        v-model="formData.description"
                        type="textarea"
                        :rows="3"
                        placeholder="请输入印章描述"
                    />
                </el-form-item>
                <el-form-item label="状态" prop="status">
                    <el-select v-model="formData.status" placeholder="请选择状态" style="width: 100%">
                        <el-option label="启用" :value="1"/>
                        <el-option label="停用" :value="0"/>
                    </el-select>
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
import {Delete, Edit, Plus, Search} from '@element-plus/icons-vue';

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
    name: '',
    category: undefined,
    status: '',
    sealType: undefined
});

const formData = reactive({
    id: undefined,
    code: '',
    name: '',
    category: undefined,
    sealType: undefined,
    description: '',
    imageUrl: '',
    status: 1
});

const uploadAction = ref(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:9090/api'}/v1/sealInfo/upload`);
const uploadHeaders = ref({
    'Authorization': `Bearer ${localStorage.getItem('token')}`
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
    category: [
        {required: true, message: '请选择所属分类', trigger: 'change'}
    ],
    sealType: [
        {required: true, message: '请选择印章类型', trigger: 'change'}
    ],
    status: [
        {required: true, message: '请选择状态', trigger: 'change'}
    ]
};

const getStatusTagType = (status) => {
    const map = {0: 'info', 1: 'success'};
    return map[status] || 'info';
};

const getStatusText = (status) => {
    const map = {0: '停用', 1: '启用'};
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
        name: '',
        category: undefined,
        status: '',
        sealType: undefined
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
    formData.category = Number(formData.category);
    formData.sealType = Number(formData.sealType);
    dialogTitle.value = '编辑印章';
    dialogVisible.value = true;
};

const handleDelete = async (id) => {
    try {
        const response = await deleteSeal(id.toString());
        if (response.status === 200) {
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
                if (!formData.id && response.data > 0) {
                    ElMessage.success(`${formData.id ? '更新' : '添加'}成功`);
                    dialogVisible.value = false;
                    getSealList();
                } else if (formData.id) {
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
        category: undefined,
        sealType: undefined,
        description: '',
        imageUrl: '',
        status: 1
    });
};

const beforeUpload = (file) => {
    const isImage = file.type === 'image/jpeg' || file.type === 'image/jpg' || file.type === 'image/png' || file.type === 'image/gif';
    const isLt10M = file.size / 1024 / 1024 < 10;

    if (!isImage) {
        ElMessage.error('只能上传jpg、jpeg、png、gif格式的图片！');
        return false;
    }
    if (!isLt10M) {
        ElMessage.error('上传图片大小不能超过10MB！');
        return false;
    }
    return true;
};

const handleUploadSuccess = (response) => {
    if (response.status === 200 && response.data) {
        formData.imageUrl = response.data;
        ElMessage.success('图片上传成功');
    } else {
        ElMessage.error(response.message || '图片上传失败');
    }
};

const handleUploadError = (error) => {
    console.error('图片上传失败:', error);
    ElMessage.error('图片上传失败');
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
        if (response.status === 200) {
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
.dialog-footer {
    text-align: right;
}

.seal-image-uploader {
    border: 1px dashed #d9d9d9;
    border-radius: 6px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: border-color 0.3s;
    width: 120px;
    height: 120px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.seal-image-uploader:hover {
    border-color: #409eff;
}

.seal-uploader-icon {
    font-size: 28px;
    color: #8c939d;
}

.seal-image {
    width: 120px;
    height: 120px;
    display: block;
    object-fit: cover;
}
</style>
