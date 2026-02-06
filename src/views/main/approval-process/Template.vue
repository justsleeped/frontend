<template>
    <div class="bg-white rounded-lg shadow p-6 mb-6">
        <div class="page-header flex justify-between items-center mb-6">
            <h1 class="text-2xl font-bold text-gray-800">流程模板管理</h1>
            <el-button type="primary" :icon="Plus" @click="handleCreateTemplate">新建模板</el-button>
        </div>

        <div v-loading="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <el-card
                v-for="template in templateList"
                :key="template.id"
                class="template-card hover:shadow-lg transition-all duration-300 border-none rounded-xl overflow-hidden cursor-pointer"
                :body-style="{ padding: '0px' }"
                @click="handleEditTemplate(template)"
            >
                <div class="card-gradient h-2 bg-gradient-to-r from-blue-500 to-indigo-600"></div>
                <div class="p-6">
                    <div class="flex justify-between items-start mb-4">
                        <div class="flex-1">
                            <h3 class="text-lg font-bold text-gray-900 truncate">{{ template.name }}</h3>
                            <div class="flex gap-2 mt-2">
                                <el-tag :type="template.deployed ? 'success' : 'info'" size="small" effect="plain"
                                        class="rounded-full">
                                    {{ template.deployed ? '已部署' : '未部署' }}
                                </el-tag>
                                <el-tag v-if="template.deployed && template.suspended" type="warning" size="small"
                                        effect="plain" class="rounded-full">
                                    已挂起
                                </el-tag>
                            </div>
                        </div>
                        <div class="flex space-x-2">
                            <el-tooltip content="编辑" placement="top">
                                <el-button
                                    type="primary"
                                    :icon="Edit"
                                    circle
                                    plain
                                    size="small"
                                    @click.stop="handleEditTemplate(template)"
                                />
                            </el-tooltip>
                            <el-tooltip v-if="!template.deployed" :content="'部署'" placement="top">
                                <el-button
                                    type="success"
                                    :icon="Upload"
                                    circle
                                    plain
                                    size="small"
                                    @click.stop="handleDeployTemplate(template)"
                                />
                            </el-tooltip>
                            <el-tooltip v-if="template.deployed && !template.suspended" :content="'挂起'"
                                        placement="top">
                                <el-button
                                    type="warning"
                                    :icon="VideoPause"
                                    circle
                                    plain
                                    size="small"
                                    @click.stop="handleSuspendTemplate(template)"
                                />
                            </el-tooltip>
                            <el-tooltip v-if="template.deployed && template.suspended" :content="'激活'"
                                        placement="top">
                                <el-button
                                    type="success"
                                    :icon="VideoPlay"
                                    circle
                                    plain
                                    size="small"
                                    @click.stop="handleActivateTemplate(template)"
                                />
                            </el-tooltip>
                            <el-tooltip v-if="template.deployed" :content="'取消部署'" placement="top">
                                <el-button
                                    type="danger"
                                    :icon="Download"
                                    circle
                                    plain
                                    size="small"
                                    @click.stop="handleUndeployTemplate(template)"
                                />
                            </el-tooltip>
                            <el-tooltip content="删除" placement="top">
                                <el-button
                                    type="danger"
                                    :icon="Delete"
                                    circle
                                    plain
                                    size="small"
                                    @click.stop="handleDeleteTemplate(template)"
                                    :disabled="!!template.deployed"
                                />
                            </el-tooltip>
                        </div>
                    </div>

                    <p class="text-sm text-gray-500 mb-6 line-clamp-2 h-10">{{
                            template.description || '暂无描述信息'
                        }}</p>

                    <div class="flex justify-between items-center text-xs text-gray-400 pt-4 border-t border-gray-100">
                        <span>更新于: {{ formatDate(template.updateTime) }}</span>
                        <span class="flex items-center">
                            <el-icon class="mr-1"><User/></el-icon>
                            <span v-if="!template.allowedRoleNames || template.allowedRoleNames.length === 0">全员可发起</span>
                            <span v-else>{{ template.allowedRoleNames.join('、') }}可发起</span>
                        </span>
                    </div>
                </div>
            </el-card>
        </div>

        <div class="mt-8 flex justify-end">
            <el-pagination
                v-model:current-page="pagination.pageNum"
                v-model:page-size="pagination.pageSize"
                :page-sizes="[9, 18, 36]"
                :total="pagination.total"
                layout="total, sizes, prev, pager, next"
                @size-change="handleQuery"
                @current-change="handleQuery"
                background
                class="premium-pagination"
            />
        </div>

        <el-dialog
            v-model="bpmnEditorVisible"
            fullscreen
            :show-close="false"
            class="designer-dialog"
            destroy-on-close
        >
            <template #header>
                <div
                    class="designer-header flex justify-between items-center px-6 py-3 bg-white border-b border-gray-200">
                    <div class="flex items-center">
                        <h2 class="text-lg font-bold text-gray-800">
                            {{ currentTemplate?.id ? '编辑流程模板' : '创建新流程模板' }}
                            <span v-if="currentTemplate?.name"
                                  class="ml-2 text-gray-400 font-normal">| {{ currentTemplate.name }}</span>
                        </h2>
                    </div>
                    <div class="flex space-x-3">
                        <el-button @click="handleCancelEdit">取消</el-button>
                    </div>
                </div>
            </template>

            <BpmnModeler
                ref="refNode"
                :xml="xml"
                :groups="groups"
                :template="currentTemplate"
                :is-view="false"
                @save="save"
                @cancel="handleCancelEdit"
            />
        </el-dialog>
    </div>
</template>

<script setup>
import {onMounted, reactive, ref} from 'vue';
import {ElMessage, ElMessageBox} from 'element-plus';
import {Delete, Download, Edit, Plus, Upload, User, VideoPause, VideoPlay} from '@element-plus/icons-vue';
import BpmnModeler from "@/components/BpmnModeler.vue";

import {
    activateWorkflowTemplate,
    addWorkflowTemplate,
    deleteWorkflowTemplate,
    deployWorkflowTemplate,
    getWorkflowTemplateById,
    getWorkflowTemplatePage,
    suspendWorkflowTemplate,
    undeployWorkflowTemplate,
    updateWorkflowTemplate
} from '@/api/workflowTemplate.js';
import {getRoleList} from '@/api/role.js';

const loading = ref(false);
const templateList = ref([]);
const pagination = reactive({pageNum: 1, pageSize: 9, total: 0});
const queryParams = reactive({name: ''});

const bpmnEditorVisible = ref(false);
const currentTemplate = ref(null);
const xml = ref('');
const groups = ref([]);

onMounted(() => {
    fetchData();
    fetchBaseData();
});

const fetchData = async () => {
    loading.value = true;
    try {
        const res = await getWorkflowTemplatePage({
            ...queryParams,
            pageNum: pagination.pageNum,
            pageSize: pagination.pageSize
        });
        if (res.status === 200) {
            templateList.value = res.data.list || [];
            pagination.total = parseInt(res.data.total) || 0;
        } else if (res.status === 403) {
            ElMessage.error(res.statusText || '权限不足，无法访问该资源');
        } else {
            ElMessage.error(res.statusText || '加载模板列表失败');
        }
    } catch (err) {
        ElMessage.error('加载模板列表失败');
    } finally {
        loading.value = false;
    }
};

const fetchBaseData = async () => {
    try {
        const rolesRes = await getRoleList();

        if (rolesRes.status === 200) {
            groups.value = (rolesRes.data || []).map(role => ({
                name: role.name,
                id: String(role.id)
            }));
        } else if (rolesRes.status === 403) {
            ElMessage.error(rolesRes.statusText || '权限不足，无法访问该资源');
        }
    } catch (err) {
        console.error('获取基础数据失败', err);
    }
};

const handleQuery = () => {
    pagination.pageNum = 1;
    fetchData();
};

const handleCreateTemplate = () => {
    currentTemplate.value = {
        name: '新建流程',
        processKey: 'process_' + Date.now(),
        description: '',
        bpmnXml: '',
        allowedRoles: []
    };
    xml.value = '';
    bpmnEditorVisible.value = true;
};

const handleEditTemplate = async (template) => {
    try {
        const res = await getWorkflowTemplateById(template.id);
        if (res.status === 200) {
            currentTemplate.value = res.data;
            xml.value = res.data.bpmnXml || '';
            bpmnEditorVisible.value = true;
        } else if (res.status === 403) {
            ElMessage.error(res.statusText || '权限不足，无法访问该资源');
        } else {
            ElMessage.error(res.statusText || '加载模板详情失败');
        }
    } catch (err) {
        ElMessage.error('加载模板详情失败');
    }
};

const save = async (data) => {
    try {
        const {process, xml: savedXml, svg, template} = data;

        currentTemplate.value.bpmnXml = savedXml;

        if (template.processKey) {
            currentTemplate.value.processKey = template.processKey;
        } else if (!currentTemplate.value.processKey) {
            currentTemplate.value.processKey = process.id;
        }

        currentTemplate.value.name = template.name || process.name || currentTemplate.value.name;
        currentTemplate.value.description = template.description || currentTemplate.value.description;
        currentTemplate.value.allowedRoles = template.allowedRoles || currentTemplate.value.allowedRoles;
        currentTemplate.value.sealCategory = template.sealCategory || currentTemplate.value.sealCategory;

        let res;
        if (currentTemplate.value.id) {
            res = await updateWorkflowTemplate(currentTemplate.value.id, currentTemplate.value);
        } else {
            res = await addWorkflowTemplate(currentTemplate.value);
        }

        if (res.status === 200) {
            ElMessage.success('保存成功');
            bpmnEditorVisible.value = false;
            fetchData();
        } else if (res.status === 403) {
            ElMessage.error(res.statusText || '权限不足，无法访问该资源');
        } else {
            ElMessage.error(res.statusText || '保存失败');
        }
    } catch (err) {
        ElMessage.error(err.response?.data?.message || '保存失败');
    }
};

const handleCancelEdit = () => {
    ElMessageBox.confirm('未保存的更改将丢失，确定退出编辑吗？', '提示', {
        type: 'warning'
    }).then(() => {
        bpmnEditorVisible.value = false;
    }).catch(() => {
    });
};

const handleDeployTemplate = async (template) => {
    try {
        await ElMessageBox.confirm('部署后此版本将作为对应业务流程的执行标准，确定部署吗？', '流程部署', {
            type: 'info',
            confirmButtonText: '立即部署'
        });
        const res = await deployWorkflowTemplate(template.id);
        if (res.status === 200) {
            ElMessage.success('流程部署成功');
            fetchData();
        } else if (res.status === 403) {
            ElMessage.error(res.statusText || '权限不足，无法访问该资源');
        } else {
            ElMessage.error(res.statusText || '部署失败');
        }
    } catch (err) {
        if (err !== 'cancel') {
            ElMessage.error('部署失败');
        }
    }
};

const handleUndeployTemplate = async (template) => {
    try {
        await ElMessageBox.confirm('取消部署后，该流程将无法再被使用，确定取消部署吗？', '取消部署', {
            type: 'warning',
            confirmButtonText: '确定取消部署'
        });
        const res = await undeployWorkflowTemplate(template.id);
        if (res.status === 200) {
            ElMessage.success('取消部署成功');
            fetchData();
        } else if (res.status === 403) {
            ElMessage.error(res.statusText || '权限不足，无法访问该资源');
        } else {
            ElMessage.error(res.statusText || '取消部署失败');
        }
    } catch (err) {
        if (err !== 'cancel') {
            ElMessage.error('取消部署失败');
        }
    }
};

const handleSuspendTemplate = async (template) => {
    try {
        await ElMessageBox.confirm('挂起后，该流程将无法创建新的流程实例，但不影响已启动的实例。确定挂起吗？', '挂起流程', {
            type: 'warning',
            confirmButtonText: '确定挂起'
        });
        const res = await suspendWorkflowTemplate(template.id);
        if (res.status === 200) {
            fetchData();
            ElMessage.success('挂起成功');
        } else if (res.status === 403) {
            ElMessage.error(res.statusText || '权限不足，无法访问该资源');
        } else {
            ElMessage.error(res.statusText || '挂起失败');
        }
    } catch (err) {
        if (err !== 'cancel') {
            ElMessage.error(err.message || '挂起失败');
        }
    }
};

const handleActivateTemplate = async (template) => {
    try {
        await ElMessageBox.confirm('激活后，该流程可以创建新的流程实例。确定激活吗？', '激活流程', {
            type: 'success',
            confirmButtonText: '确定激活'
        });
        const res = await activateWorkflowTemplate(template.id);
        if (res.status === 200) {
            fetchData();
            ElMessage.success('激活成功');
        } else if (res.status === 403) {
            ElMessage.error(res.statusText || '权限不足，无法访问该资源');
        } else {
            ElMessage.error(res.statusText || '激活失败');
        }
    } catch (err) {
        if (err !== 'cancel') {
            ElMessage.error(err.message || '激活失败');
        }
    }
};

const handleDeleteTemplate = async (template) => {
    try {
        await ElMessageBox.confirm('删除后不可恢复，确定删除吗？', '警告', {type: 'error'});
        const res = await deleteWorkflowTemplate(template.id);
        if (res.status === 200) {
            ElMessage.success('删除成功');
            fetchData();
        } else if (res.status === 403) {
            ElMessage.error(res.statusText || '权限不足，无法访问该资源');
        }
    } catch (err) {
    }
};

const formatDate = (date) => {
    if (!date) return '-';
    return new Date(date).toLocaleString();
};
</script>

<style scoped>

.template-card {
    transition: transform 0.2s cubic-bezier(0.17, 0.67, 0.83, 0.67);
}

.template-card:hover {
    transform: translateY(-4px);
}

.designer-dialog :deep(.el-dialog__header) {
    padding: 0;
    margin: 0;
    flex-shrink: 0;
}

.designer-dialog :deep(.el-dialog__body) {
    padding: 0;
    overflow: hidden;
    height: 100%;
    display: flex;
    flex-direction: column;
}

.premium-pagination :deep(.el-pagination.is-background .el-pager li:not(.is-disabled).is-active) {
    background-color: #6366f1;
}
</style>
