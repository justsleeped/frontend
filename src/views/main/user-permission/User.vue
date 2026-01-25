<template>
    <div class="bg-white rounded-lg shadow p-6 mb-6">
        <!-- 操作栏 -->
        <div class="mb-4 bg-white p-4">
            <el-form :inline="true" :model="queryParams" class="flex items-center justify-center w-full">
                <div class="flex items-center justify-center space-x-4">
                    <el-form-item label="用户名" label-width="60px" class="mb-0">
                        <el-input
                            v-model="queryParams.username"
                            placeholder="请输入用户名"
                            clearable
                            @keyup.enter="handleQuery"
                            style="width: 150px;"
                        />
                    </el-form-item>

                    <el-form-item label="真实姓名" label-width="70px" class="mb-0">
                        <el-input
                            v-model="queryParams.realName"
                            placeholder="请输入真实姓名"
                            clearable
                            @keyup.enter="handleQuery"
                            style="width: 150px;"
                        />
                    </el-form-item>

                    <el-form-item label="性别" label-width="50px" class="mb-0">
                        <el-select
                            v-model="queryParams.gender"
                            placeholder="选择性别"
                            clearable
                            style="width: 100px;"
                        >
                            <el-option label="未知" value="0"/>
                            <el-option label="男" value="1"/>
                            <el-option label="女" value="2"/>
                        </el-select>
                    </el-form-item>

                    <el-form-item label="状态" label-width="50px" class="mb-0">
                        <el-select
                            v-model="queryParams.status"
                            placeholder="选择状态"
                            clearable
                            style="width: 100px;"
                        >
                            <el-option label="启用" value="1"/>
                            <el-option label="禁用" value="0"/>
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
                        新增用户
                    </el-button>
                </div>
            </el-form>
        </div>

        <!-- 表格 -->
        <div class="bg-white overflow-hidden">
            <el-table
                :data="userList"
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
                <el-table-column prop="username" label="用户名" min-width="120"/>
                <el-table-column prop="realName" label="真实姓名" min-width="100"/>
                <el-table-column prop="email" label="邮箱" min-width="220"/>
                <el-table-column prop="phone" label="手机号" min-width="130"/>
                <el-table-column prop="gender" label="性别" min-width="80" align="center">
                    <template #default="{ row }">
                        <el-tag :type="getGenderType(row.gender)" size="small">
                            {{ getGenderLabel(row.gender) }}
                        </el-tag>
                    </template>
                </el-table-column>
                <el-table-column label="角色" min-width="120">
                    <template #default="{ row }">
                        <el-tag
                            v-for="role in row.roles"
                            :key="role.id"
                            :type="getRoleType(role.name)"
                            size="small"
                            class="mr-1"
                        >
                            {{ role.name }}
                        </el-tag>
                    </template>
                </el-table-column>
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
                            <el-button size="small" @click="handleResetPassword(row)" type="warning" plain>
                                <el-icon>
                                    <RefreshRight/>
                                </el-icon>
                                修改密码
                            </el-button>
                            <el-popconfirm
                                title="确定要删除此用户吗？"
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

        <!-- 用户表单对话框 -->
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
                <el-form-item label="用户名" prop="username">
                    <el-input
                        v-model="formData.username"
                        :disabled="!!formData.id"
                        placeholder="请输入用户名(学号)"
                    />
                </el-form-item>
                <el-form-item label="真实姓名" prop="realName">
                    <el-input v-model="formData.realName" placeholder="请输入真实姓名"/>
                </el-form-item>
                <el-form-item label="邮箱" prop="email">
                    <el-input v-model="formData.email" placeholder="请输入邮箱"/>
                </el-form-item>
                <el-form-item label="手机号" prop="phone">
                    <el-input v-model="formData.phone" placeholder="请输入手机号"/>
                </el-form-item>
                <el-form-item label="性别" prop="gender">
                    <el-radio-group v-model="formData.gender">
                        <el-radio :label="1">男</el-radio>
                        <el-radio :label="2">女</el-radio>
                        <el-radio :label="0">未知</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="角色" prop="roleIds">
                    <el-select
                        v-model="formData.roleIds"
                        placeholder="请选择角色"
                        multiple
                        filterable
                        clearable
                    >
                        <el-option
                            v-for="role in roleList"
                            :key="role.id"
                            :label="role.name"
                            :value="role.id"
                        />
                    </el-select>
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
                <el-form-item v-if="!formData.id" label="密码" prop="password">
                    <el-input
                        v-model="formData.password"
                        type="password"
                        show-password
                        placeholder="请输入密码"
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

        <!-- 修改密码对话框 -->
        <el-dialog
            title="修改密码"
            v-model="passwordDialogVisible"
            width="400px"
            :close-on-click-modal="false"
        >
            <el-form
                :model="passwordForm"
                :rules="passwordRules"
                ref="passwordFormRef"
                label-width="100px"
            >
                <el-form-item label="用户名">
                    <el-input v-model="passwordForm.username" disabled/>
                </el-form-item>
                <el-form-item label="真实姓名">
                    <el-input v-model="passwordForm.realName" disabled/>
                </el-form-item>
                <el-form-item label="新密码" prop="newPassword">
                    <el-input
                        v-model="passwordForm.newPassword"
                        type="password"
                        show-password
                        placeholder="请输入新密码"
                    />
                </el-form-item>
                <el-form-item label="确认密码" prop="confirmPassword">
                    <el-input
                        v-model="passwordForm.confirmPassword"
                        type="password"
                        show-password
                        placeholder="请再次输入新密码"
                    />
                </el-form-item>
            </el-form>
            <template #footer>
                <div class="dialog-footer">
                    <el-button @click="passwordDialogVisible = false">取 消</el-button>
                    <el-button type="primary" @click="handlePasswordSubmit">确 定</el-button>
                </div>
            </template>
        </el-dialog>
    </div>
</template>

<script setup>
import {onMounted, reactive, ref} from 'vue';
import {ElMessage, ElMessageBox} from 'element-plus';
import {addUser, deleteUser, getUserPage, updateUser} from '@/api/user.js';
import {getRoleList} from '@/api/role.js';
import {Delete, Edit, Plus, RefreshRight, Search} from '@element-plus/icons-vue';

// 响应式数据
const userList = ref([]);
const roleList = ref([]);
const loading = ref(false);
const dialogVisible = ref(false);
const dialogTitle = ref('');
const formRef = ref();
const selectedRows = ref([]);
const passwordDialogVisible = ref(false);
const passwordFormRef = ref();

// 分页参数
const pagination = reactive({
    pageNum: 1,
    pageSize: 10,
    total: 0
});

// 查询参数
const queryParams = reactive({
    username: '',
    realName: '',
    gender: '',
    status: ''
});

// 表单数据
const formData = reactive({
    id: undefined,
    username: '',
    realName: '',
    email: '',
    phone: '',
    gender: 1,
    status: 1,
    password: '',
    roleIds: []
});

// 修改密码表单数据
const passwordForm = reactive({
    id: undefined,
    username: '',
    realName: '',
    newPassword: '',
    confirmPassword: ''
});

// 表单验证规则
const formRules = {
    username: [
        {required: true, message: '请输入用户名', trigger: 'blur'},
        {min: 3, max: 20, message: '长度在 3 到 20 个字符', trigger: 'blur'}
    ],
    realName: [
        {required: true, message: '请输入真实姓名', trigger: 'blur'}
    ],
    email: [
        {required: true, message: '请输入邮箱地址', trigger: 'blur'},
        {type: 'email', message: '请输入正确的邮箱地址', trigger: ['blur', 'change']}
    ],
    phone: [
        {pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号码', trigger: 'blur'}
    ],
    roleIds: [
        {required: true, message: '请选择角色', trigger: 'change'},
        {type: 'array', min: 1, message: '至少选择一个角色', trigger: 'change'}
    ],
    password: [
        {required: true, message: '请输入密码', trigger: 'blur'},
        {min: 6, max: 20, message: '长度在 6 到 20 个字符', trigger: 'blur'}
    ]
};

// 修改密码表单验证规则
const validateConfirmPassword = (rule, value, callback) => {
    if (value === '') {
        callback(new Error('请再次输入新密码'));
    } else if (value !== passwordForm.newPassword) {
        callback(new Error('两次输入的密码不一致'));
    } else {
        callback();
    }
};

const passwordRules = {
    newPassword: [
        {required: true, message: '请输入新密码', trigger: 'blur'},
        {min: 6, max: 20, message: '长度在 6 到 20 个字符', trigger: 'blur'}
    ],
    confirmPassword: [
        {required: true, message: '请再次输入新密码', trigger: 'blur'},
        {validator: validateConfirmPassword, trigger: 'blur'}
    ]
};

// 获取角色列表
const getRoleListData = async () => {
    try {
        const response = await getRoleList();
        if (response.status === 200) {
            roleList.value = response.data || [];
        } else {
            ElMessage.error(response.statusText || '获取角色列表失败');
        }
    } catch (error) {
        console.error('获取角色列表失败:', error);
        ElMessage.error('获取角色列表失败');
    }
};

// 性别标签映射
const getGenderLabel = (gender) => {
    const map = {0: '未知', 1: '男', 2: '女'};
    return map[gender];
};

// 性别颜色映射
const getGenderType = (gender) => {
    const map = {0: 'info', 1: 'primary', 2: 'danger'};
    return map[gender];
};

// 角色颜色映射
const getRoleType = (roleName) => {
    const roleColorMap = {
        '管理员': 'danger',
        '党委书记': 'danger',
        '学院院长': 'warning',
        '辅导员': 'warning',
        '班主任': 'primary',
        '学生': 'success'
    };
    return roleColorMap[roleName] || 'info';
};

// 获取用户列表
const getUserList = async () => {
    loading.value = true;
    try {
        const params = {
            ...queryParams,
            pageNum: pagination.pageNum,
            pageSize: pagination.pageSize
        };

        const response = await getUserPage(params);

        if (response.status === 200) {
            userList.value = response.data?.list || [];
            pagination.total = parseInt(response.data?.total) || 0; // 确保total是数字
        } else {
            ElMessage.error(response.statusText || '获取用户列表失败');
        }
    } catch (error) {
        console.error('获取用户列表失败:', error);
        ElMessage.error('获取用户列表失败');
        userList.value = [];
        pagination.total = 0;
    } finally {
        loading.value = false;
    }
};

// 处理查询
const handleQuery = () => {
    pagination.pageNum = 1;
    getUserList();
};

// 处理大小改变
const handleSizeChange = (val) => {
    pagination.pageSize = val;
    getUserList();
};

// 处理当前页改变
const handleCurrentChange = (val) => {
    pagination.pageNum = val;
    getUserList();
};

// 处理添加
const handleAdd = () => {
    resetFormData();
    dialogTitle.value = '添加用户';
    dialogVisible.value = true;
};

// 处理编辑
const handleEdit = (row) => {
    resetFormData();
    Object.assign(formData, {...row});
    // 将状态值转换为数字
    formData.status = Number(formData.status);
    formData.gender = Number(formData.gender);
    // 将角色列表转换为角色ID数组
    if (row.roles && row.roles.length > 0) {
        formData.roleIds = row.roles.map(role => role.id);
    }
    dialogTitle.value = '编辑用户';
    dialogVisible.value = true;
};

// 处理删除
const handleDelete = async (id) => {
    try {
        const response = await deleteUser(id.toString());
        if (response.status === 200 && response.data === true) {
            ElMessage.success('删除成功');
            getUserList();
        } else {
            ElMessage.error(response.statusText || '删除失败');
        }
    } catch (error) {
        console.error('删除用户失败:', error);
        ElMessage.error('删除失败');
    }
};

// 修改密码
const handleResetPassword = (row) => {
    Object.assign(passwordForm, {
        id: row.id,
        username: row.username,
        realName: row.realName,
        newPassword: '',
        confirmPassword: ''
    });
    passwordDialogVisible.value = true;
};

// 提交修改密码
const handlePasswordSubmit = () => {
    passwordFormRef.value.validate(async (valid) => {
        if (!valid) return;

        try {
            const response = await updateUser(passwordForm.id, {
                password: passwordForm.newPassword
            });

            if (response.status === 200) {
                ElMessage.success('密码修改成功');
                passwordDialogVisible.value = false;
            } else {
                ElMessage.error(response.statusText || '密码修改失败');
            }
        } catch (error) {
            console.error('修改密码失败:', error);
            ElMessage.error('密码修改失败');
        }
    });
};

// 提交表单
const handleSubmit = () => {
    formRef.value.validate(async (valid) => {
        if (!valid) return;

        try {
            let response;
            if (formData.id) {
                // 更新用户
                response = await updateUser(formData.id, formData);
            } else {
                // 添加用户
                response = await addUser(formData);
            }

            if (response.status === 200) {
                ElMessage.success(`${formData.id ? '更新' : '添加'}成功`);
                dialogVisible.value = false;
                getUserList();
            } else {
                ElMessage.error(response.statusText || `${formData.id ? '更新' : '添加'}失败`);
            }
        } catch (error) {
            console.error(`${formData.id ? '更新' : '添加'}用户失败:`, error);
            ElMessage.error(`${formData.id ? '更新' : '添加'}失败`);
        }
    });
};

// 重置表单数据
const resetFormData = () => {
    Object.assign(formData, {
        id: undefined,
        username: '',
        realName: '',
        email: '',
        phone: '',
        gender: 1,
        status: 1,
        password: '',
        roleIds: []
    });
};

// 处理多选
const handleSelectionChange = (selection) => {
    selectedRows.value = selection;
};

// 处理重置查询
const handleResetQuery = () => {
    Object.assign(queryParams, {
        username: '',
        realName: '',
        gender: '',
        status: ''
    });
    handleQuery();
};

// 处理批量删除
const handleBatchDelete = async () => {
    if (selectedRows.value.length === 0) {
        ElMessage.warning('请选择要删除的用户');
        return;
    }

    try {
        await ElMessageBox.confirm(
            `确定要删除选中的 ${selectedRows.value.length} 个用户吗？`,
            '警告',
            {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }
        );

        const ids = selectedRows.value.map(row => row.id).join(',');
        const response = await deleteUser(ids);

        if (response.status === 200 && response.data === true) {
            ElMessage.success('批量删除成功');
            getUserList();
            selectedRows.value = [];
        } else {
            ElMessage.error(response.statusText || '批量删除失败');
        }
    } catch (error) {
        if (error === 'cancel') {
            return;
        }
        console.error('批量删除用户失败:', error);
        ElMessage.error('批量删除失败');
    }
};

// 初始化
onMounted(async () => {
    await getRoleListData();
    getUserList();
});
</script>

<style scoped>
.dialog-footer {
    text-align: right;
}
</style>
