<template>
    <div class="bg-white rounded-lg shadow p-6 mb-6">
        <!-- 操作栏 -->
        <div class="mb-4 bg-white p-4">
            <el-form :inline="true" :model="queryParams" class="flex items-center justify-center w-full">
                <div class="flex items-center justify-center space-x-4">
                    <el-form-item label="权限编码" label-width="70px" class="mb-0">
                        <el-input
                            v-model="queryParams.code"
                            placeholder="请输入权限编码"
                            clearable
                            @keyup.enter="handleQuery"
                            style="width: 150px;"
                        />
                    </el-form-item>

                    <el-form-item label="权限名称" label-width="70px" class="mb-0">
                        <el-input
                            v-model="queryParams.name"
                            placeholder="请输入权限名称"
                            clearable
                            @keyup.enter="handleQuery"
                            style="width: 150px;"
                        />
                    </el-form-item>

                    <el-form-item label="类型" label-width="50px" class="mb-0">
                        <el-select
                            v-model="queryParams.type"
                            placeholder="选择类型"
                            clearable
                            style="width: 120px;"
                        >
                            <el-option label="API" value="API"/>
                            <el-option label="MENU" value="MENU"/>
                            <el-option label="BUTTON" value="BUTTON"/>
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
                            <el-option label="禁用" :value="0"/>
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
                        新增权限
                    </el-button>
                </div>
            </el-form>
        </div>

        <!-- 表格 -->
        <div class="bg-white overflow-hidden">
            <el-table
                :data="permissionList"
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
                <el-table-column prop="code" label="权限编码" min-width="120"/>
                <el-table-column prop="name" label="权限名称" min-width="120"/>
                <el-table-column prop="resource" label="资源标识" min-width="120"/>
                <el-table-column prop="action" label="操作" min-width="100"/>
                <el-table-column prop="type" label="类型" min-width="100" align="center">
                    <template #default="{ row }">
                        <el-tag :type="getTypeTagType(row.type)">
                            {{ row.type }}
                        </el-tag>
                    </template>
                </el-table-column>
                <el-table-column prop="remark" label="备注" min-width="150"/>
                <el-table-column prop="status" label="状态" min-width="100" align="center">
                    <template #default="{ row }">
                        <el-tag :type="row.status === 1 ? 'success' : 'danger'">
                            {{ row.status === 1 ? '启用' : '禁用' }}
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
                                title="确定要删除此权限吗？"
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

        <!-- 分页 -->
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

        <!-- 权限表单对话框 -->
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
                <el-form-item label="权限编码" prop="code">
                    <el-input
                        v-model="formData.code"
                        :disabled="!!formData.id"
                        placeholder="请输入权限编码"
                    />
                </el-form-item>
                <el-form-item label="权限名称" prop="name">
                    <el-input v-model="formData.name" placeholder="请输入权限名称"/>
                </el-form-item>
                <el-form-item label="资源标识" prop="resource">
                    <el-input v-model="formData.resource" placeholder="请输入资源标识"/>
                </el-form-item>
                <el-form-item label="操作" prop="action">
                    <el-input v-model="formData.action" placeholder="请输入操作"/>
                </el-form-item>
                <el-form-item label="类型" prop="type">
                    <el-select v-model="formData.type" placeholder="请选择类型" style="width: 100%">
                        <el-option label="API" value="API"/>
                        <el-option label="MENU" value="MENU"/>
                        <el-option label="BUTTON" value="BUTTON"/>
                    </el-select>
                </el-form-item>
                <el-form-item label="备注" prop="remark">
                    <el-input
                        v-model="formData.remark"
                        type="textarea"
                        :rows="3"
                        placeholder="请输入备注"
                    />
                </el-form-item>
                <el-form-item label="状态" prop="status">
                    <el-switch
                        v-model="formData.status"
                        :active-value="1"
                        :inactive-value="0"
                        active-text="启用"
                        inactive-text="禁用"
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
import {addPermission, deletePermission, getPermissionPage, updatePermission} from '@/api/permission.js';
import {Delete, Edit, Plus, Search} from '@element-plus/icons-vue';

// 响应式数据
const permissionList = ref([]);
const loading = ref(false);
const dialogVisible = ref(false);
const dialogTitle = ref('');
const formRef = ref();
const selectedRows = ref([]);

// 分页参数
const pagination = reactive({
    pageNum: 1,
    pageSize: 10,
    total: 0
});

// 查询参数
const queryParams = reactive({
    code: '',
    name: '',
    type: '',
    status: ''
});

// 表单数据
const formData = reactive({
    id: undefined,
    code: '',
    name: '',
    resource: '',
    action: '',
    type: 'API',
    remark: '',
    status: 1
});

// 表单验证规则
const formRules = {
    code: [
        {required: true, message: '请输入权限编码', trigger: 'blur'},
        {min: 2, max: 50, message: '长度在 2 到 50 个字符', trigger: 'blur'}
    ],
    name: [
        {required: true, message: '请输入权限名称', trigger: 'blur'},
        {min: 2, max: 100, message: '长度在 2 到 100 个字符', trigger: 'blur'}
    ],
    resource: [
        {required: true, message: '请输入资源标识', trigger: 'blur'}
    ],
    action: [
        {required: true, message: '请输入操作', trigger: 'blur'}
    ],
    type: [
        {required: true, message: '请选择类型', trigger: 'change'}
    ]
};

// 类型标签颜色映射
const getTypeTagType = (type) => {
    const map = {'API': 'primary', 'MENU': 'success', 'BUTTON': 'warning'};
    return map[type] || 'info';
};

// 获取权限列表
const getPermissionList = async () => {
    loading.value = true;
    try {
        const params = {
            ...queryParams,
            pageNum: pagination.pageNum,
            pageSize: pagination.pageSize
        };

        const response = await getPermissionPage(params);
        if (response.status === 200) {
            permissionList.value = response.data.list || [];  // 使用 list 而不是 records
            pagination.total = parseInt(response.data.total) || 0;  // 确保 total 是数字
        } else {
            ElMessage.error(response.statusText || '获取权限列表失败');
        }
    } catch (error) {
        console.error('获取权限列表失败:', error);
        ElMessage.error('获取权限列表失败');
    } finally {
        loading.value = false;
    }
};

// 处理查询
const handleQuery = () => {
    pagination.pageNum = 1;
    getPermissionList();
};

// 处理重置查询
const handleResetQuery = () => {
    Object.assign(queryParams, {
        code: '',
        name: '',
        type: '',
        status: ''
    });
    handleQuery();
};

// 处理大小改变
const handleSizeChange = (val) => {
    pagination.pageSize = val;
    getPermissionList();
};

// 处理当前页改变
const handleCurrentChange = (val) => {
    pagination.pageNum = val;
    getPermissionList();
};

// 处理添加
const handleAdd = () => {
    resetFormData();
    dialogTitle.value = '添加权限';
    dialogVisible.value = true;
};

// 处理编辑
const handleEdit = (row) => {
    resetFormData();
    Object.assign(formData, {...row});
    // 将状态值转换为数字
    formData.status = Number(formData.status);
    dialogTitle.value = '编辑权限';
    dialogVisible.value = true;
};

// 处理删除
const handleDelete = async (id) => {
    try {
        const response = await deletePermission(id.toString());
        if (response.status === 200 && response.data === true) {
            ElMessage.success('删除成功');
            getPermissionList();
        } else {
            ElMessage.error(response.statusText || '删除失败');
        }
    } catch (error) {
        console.error('删除权限失败:', error);
        ElMessage.error('删除失败');
    }
};

// 提交表单
const handleSubmit = () => {
    formRef.value.validate(async (valid) => {
        if (!valid) return;

        try {
            let response;
            if (formData.id) {
                // 更新权限
                response = await updatePermission(formData.id, formData);
            } else {
                // 添加权限
                response = await addPermission(formData);
            }

            if (response.status === 200) {
                if ((formData.id && response.data === true) || (!formData.id && response.data > 0)) {
                    ElMessage.success(`${formData.id ? '更新' : '添加'}成功`);
                    dialogVisible.value = false;
                    getPermissionList();
                } else {
                    ElMessage.error(response.statusText || `${formData.id ? '更新' : '添加'}失败`);
                }
            } else {
                ElMessage.error(response.statusText || `${formData.id ? '更新' : '添加'}失败`);
            }
        } catch (error) {
            console.error(`${formData.id ? '更新' : '添加'}权限失败:`, error);
            ElMessage.error(`${formData.id ? '更新' : '添加'}失败`);
        }
    });
};

// 重置表单数据
const resetFormData = () => {
    Object.assign(formData, {
        id: undefined,
        code: '',
        name: '',
        resource: '',
        action: '',
        type: 'API',
        remark: '',
        status: 1
    });
};

// 处理多选
const handleSelectionChange = (selection) => {
    selectedRows.value = selection;
};

// 处理批量删除
const handleBatchDelete = async () => {
    if (selectedRows.value.length === 0) {
        ElMessage.warning('请至少选择一个权限');
        return;
    }

    try {
        // 获取选中权限的ID
        const ids = selectedRows.value.map(item => item.id);
        const idsStr = ids.join(',');

        const response = await deletePermission(idsStr);
        if (response.status === 200 && response.data === true) {
            ElMessage.success('批量删除成功');
            getPermissionList(); // 重新获取数据
            selectedRows.value = []; // 清空选中项
        } else {
            ElMessage.error(response.statusText || '批量删除失败');
        }
    } catch (error) {
        console.error('批量删除权限失败:', error);
        ElMessage.error('批量删除失败');
    }
};

// 初始化
onMounted(() => {
    getPermissionList();
});
</script>

<style scoped>
.permission-container {
    background-color: #f5f7fa;
    min-height: calc(100vh - 60px);
    padding: 20px;
}

.dialog-footer {
    text-align: right;
}
</style>
