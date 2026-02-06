<template>
    <div class="bg-white rounded-lg shadow p-6 mb-6">
        <!-- 操作栏 -->
        <div class="mb-4 bg-white p-4">
            <el-form :inline="true" :model="queryParams" class="flex items-center justify-center w-full">
                <div class="flex items-center justify-center space-x-4">
                    <el-form-item label="角色编码" label-width="70px" class="mb-0">
                        <el-input
                            v-model="queryParams.code"
                            placeholder="请输入角色编码"
                            clearable
                            @keyup.enter="handleQuery"
                            style="width: 150px;"
                        />
                    </el-form-item>

                    <el-form-item label="角色名称" label-width="70px" class="mb-0">
                        <el-input
                            v-model="queryParams.name"
                            placeholder="请输入角色名称"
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
                        新增角色
                    </el-button>
                </div>
            </el-form>
        </div>

        <!-- 表格 -->
        <div class="bg-white overflow-hidden">
            <el-table
                :data="roleList"
                v-loading="loading"
                style="width: 100%"
                @selection-change="handleSelectionChange"
                fit
                max-height="360"
                :default-sort="{ prop: 'sort', order: 'ascending' }"
            >
                <el-table-column type="selection" width="55"/>
                <el-table-column type="index" label="序号" width="60" align="center">
                    <template #default="{ $index }">
                        <span class="text-gray-600 font-medium">{{
                                (pagination.pageNum - 1) * pagination.pageSize + $index + 1
                            }}</span>
                    </template>
                </el-table-column>
                <el-table-column prop="code" label="角色编码" min-width="120"/>
                <el-table-column prop="name" label="角色名称" min-width="120"/>
                <el-table-column label="权限" min-width="200">
                    <template #default="{ row }">
                        <el-tag
                            v-for="permission in row.permissions"
                            :key="permission.id"
                            :type="getPermissionType(permission.name)"
                            size="small"
                            class="mr-1 mb-1"
                        >
                            {{ permission.name }}
                        </el-tag>
                        <span v-if="!row.permissions || row.permissions.length === 0" class="text-gray-400 text-sm">
                        无权限
                    </span>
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
                <el-table-column label="操作" min-width="280" fixed="right" align="center">
                    <template #default="{ row }">
                        <div class="flex items-center justify-center space-x-2">
                            <el-button size="small" @click="handleEdit(row)" type="primary" plain>
                                <el-icon>
                                    <Edit/>
                                </el-icon>
                                编辑
                            </el-button>
                            <el-button size="small" @click="handleSetPermissions(row)" type="warning" plain>
                                <el-icon>
                                    <Setting/>
                                </el-icon>
                                分配权限
                            </el-button>
                            <el-popconfirm
                                title="确定要删除此角色吗？"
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

        <!-- 角色表单对话框 -->
        <el-dialog
            :title="dialogTitle"
            v-model="dialogVisible"
            width="500px"
            :close-on-click-modal="false"
        >
            <el-form
                :model="formData"
                :rules="formRules"
                ref="formRef"
                label-width="100px"
            >
                <el-form-item label="角色编码" prop="code">
                    <el-input
                        v-model="formData.code"
                        :disabled="!!formData.id"
                        placeholder="请输入角色编码"
                    />
                </el-form-item>
                <el-form-item label="角色名称" prop="name">
                    <el-input v-model="formData.name" placeholder="请输入角色名称"/>
                </el-form-item>
                <el-form-item label="排序" prop="sort">
                    <el-input-number
                        v-model="formData.sort"
                        :min="0"
                        :max="999"
                        placeholder="请输入排序值"
                    />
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

        <!-- 权限分配对话框 -->
        <el-dialog
            title="分配权限"
            v-model="permissionDialogVisible"
            width="700px"
            :close-on-click-modal="false"
        >
            <div class="transfer-container">
                <el-transfer
                    v-model="assignedPermissionIds"
                    :data="permissionOptions"
                    :titles="['未分配权限', '已分配权限']"
                    :button-texts="['撤销', '分配']"
                    filterable
                    filter-placeholder="请输入权限名称"
                />
            </div>
            <template #footer>
                <div class="dialog-footer">
                    <el-button @click="permissionDialogVisible = false">取 消</el-button>
                    <el-button type="primary" @click="handleSavePermissions">确 定</el-button>
                </div>
            </template>
        </el-dialog>
    </div>
</template>

<script setup>
import {nextTick, onMounted, reactive, ref} from 'vue';
import {ElMessage} from 'element-plus';
import {addRole, deleteRole, getRoleById, getRolePage, updateRole} from '@/api/role.js';
import {getPermissionList} from '@/api/permission.js';
import {Delete, Edit, Plus, Search, Setting} from '@element-plus/icons-vue';

// 响应式数据
const roleList = ref([]);
const loading = ref(false);
const dialogVisible = ref(false);
const permissionDialogVisible = ref(false);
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
    status: ''
});

// 表单数据
const formData = reactive({
    id: undefined,
    code: '',
    name: '',
    sort: 0,
    remark: '',
    status: 1
});

// 权限穿梭框相关数据
const currentRoleId = ref(null);
const permissionOptions = ref([]);
const assignedPermissionIds = ref([]);

// 表单验证规则
const formRules = {
    code: [
        {required: true, message: '请输入角色编码', trigger: 'blur'},
        {min: 2, max: 20, message: '长度在 2 到 20 个字符', trigger: 'blur'}
    ],
    name: [
        {required: true, message: '请输入角色名称', trigger: 'blur'},
        {min: 2, max: 50, message: '长度在 2 到 50 个字符', trigger: 'blur'}
    ],
    sort: [
        {required: true, message: '请输入排序值', trigger: 'blur'},
        {type: 'number', message: '排序必须是数字', trigger: 'blur'}
    ]
};

// 权限颜色映射
const getPermissionType = (permissionName) => {
    const colorTypes = ['primary', 'success', 'warning', 'danger', 'info'];
    // 使用权限名称的哈希值来确定颜色，保证相同权限名称总是显示相同颜色
    let hash = 0;
    for (let i = 0; i < permissionName.length; i++) {
        hash = permissionName.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % colorTypes.length;
    return colorTypes[index];
};

// 获取角色列表
const getRoleList = async () => {
    loading.value = true;
    try {
        const params = {
            ...queryParams,
            pageNum: pagination.pageNum,
            pageSize: pagination.pageSize
        };

        const response = await getRolePage(params);
        if (response.status === 200) {
            roleList.value = response.data.list || [];  // 使用 list 而不是 records
            pagination.total = parseInt(response.data.total) || 0;  // 确保 total 是数字
        } else {
            ElMessage.error(response.statusText || '获取角色列表失败');
        }
    } catch (error) {
        console.error('获取角色列表失败:', error);
        ElMessage.error('获取角色列表失败');
    } finally {
        loading.value = false;
    }
};

// 处理查询
const handleQuery = () => {
    pagination.pageNum = 1;
    getRoleList();
};

// 处理重置查询
const handleResetQuery = () => {
    Object.assign(queryParams, {
        code: '',
        name: '',
        status: ''
    });
    handleQuery();
};

// 处理大小改变
const handleSizeChange = (val) => {
    pagination.pageSize = val;
    getRoleList();
};

// 处理当前页改变
const handleCurrentChange = (val) => {
    pagination.pageNum = val;
    getRoleList();
};

// 处理添加
const handleAdd = () => {
    resetFormData();
    dialogTitle.value = '添加角色';
    dialogVisible.value = true;
};

// 处理编辑
const handleEdit = (row) => {
    resetFormData();
    Object.assign(formData, {...row});
    // 将状态值转换为数字
    formData.status = Number(formData.status);
    formData.sort = Number(formData.sort);
    dialogTitle.value = '编辑角色';
    dialogVisible.value = true;
};

// 处理删除
const handleDelete = async (id) => {
    try {
        const response = await deleteRole(id.toString());
        if (response.status === 200) {
            ElMessage.success('删除成功');
            getRoleList();
        } else {
            ElMessage.error(response.statusText || '删除失败');
        }
    } catch (error) {
        console.error('删除角色失败:', error);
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
                // 更新角色
                response = await updateRole(formData.id, formData);
            } else {
                // 添加角色
                response = await addRole(formData);
            }

            if (response.status === 200) {
                if (!formData.id && response.data > 0) {
                    ElMessage.success(`${formData.id ? '更新' : '添加'}成功`);
                    dialogVisible.value = false;
                    getRoleList();
                } else if (formData.id) {
                    ElMessage.success(`${formData.id ? '更新' : '添加'}成功`);
                    dialogVisible.value = false;
                    getRoleList();
                } else {
                    ElMessage.error(response.statusText || `${formData.id ? '更新' : '添加'}失败`);
                }
            } else {
                ElMessage.error(response.statusText || `${formData.id ? '更新' : '添加'}失败`);
            }
        } catch (error) {
            console.error(`${formData.id ? '更新' : '添加'}角色失败:`, error);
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
        sort: 0,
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
        ElMessage.warning('请至少选择一个角色');
        return;
    }

    try {
        // 获取选中角色的ID
        const ids = selectedRows.value.map(item => item.id);
        const idsStr = ids.join(',');

        const response = await deleteRole(idsStr);
        if (response.status === 200) {
            ElMessage.success('批量删除成功');
            getRoleList(); // 重新获取数据
            selectedRows.value = []; // 清空选中项
        } else {
            ElMessage.error(response.statusText || '批量删除失败');
        }
    } catch (error) {
        console.error('批量删除角色失败:', error);
        ElMessage.error('批量删除失败');
    }
};

// 处理分配权限
const handleSetPermissions = async (row) => {
    currentRoleId.value = row.id;

    try {
        // 获取权限列表作为穿梭框数据
        const permissionResponse = await getPermissionList();
        if (permissionResponse.status === 200) {
            const permissions = permissionResponse.data || [];
            // 将权限列表转换为穿梭框选项格式，保持ID为字符串类型以避免精度丢失
            permissionOptions.value = permissions.map(permission => ({
                key: String(permission.id),
                label: permission.name,
                disabled: false
            }));

            // 获取当前角色的权限ID列表
            const roleDetailResponse = await getRoleById(row.id);
            if (roleDetailResponse.status === 200) {
                const roleData = roleDetailResponse.data;
                // 优先使用permissionIds字段，如果没有则从permissions数组提取ID
                const rolePermissions = roleData.permissionIds ||
                    (roleData.permissions && Array.isArray(roleData.permissions)
                        ? roleData.permissions.map(p => p.id).filter(id => id)
                        : []);

                // 确保权限ID为字符串类型以与穿梭框选项key类型一致
                assignedPermissionIds.value = rolePermissions.map(id => String(id));

                await nextTick();
                permissionDialogVisible.value = true;
            } else {
                ElMessage.error(roleDetailResponse.statusText || '获取角色详情失败');
            }
        } else {
            ElMessage.error(permissionResponse.statusText || '获取权限数据失败');
        }
    } catch (error) {
        console.error('获取权限数据失败:', error);
        ElMessage.error('获取权限数据失败');
    }
};

// 保存权限分配
const handleSavePermissions = async () => {
    try {
        // 获取角色详情并更新权限
        const roleDetailResponse = await getRoleById(currentRoleId.value);
        if (roleDetailResponse.status === 200) {
            const roleData = {...roleDetailResponse.data};
            // 更新权限ID列表
            roleData.permissionIds = assignedPermissionIds.value;

            // 更新角色
            const response = await updateRole(currentRoleId.value, roleData);
            if (response.status === 200) {
                ElMessage.success('权限分配成功');
                permissionDialogVisible.value = false;
                getRoleList(); // 重新获取角色列表
            } else {
                ElMessage.error(response.statusText || '权限分配失败');
            }
        } else {
            ElMessage.error('获取角色详情失败');
        }
    } catch (error) {
        console.error('分配权限失败:', error);
        ElMessage.error('分配权限失败');
    }
};

// 初始化
onMounted(() => {
    getRoleList();
});
</script>

<style scoped>
.dialog-footer {
    text-align: right;
}
</style>
