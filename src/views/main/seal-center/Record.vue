<template>
    <div class="bg-white rounded-lg shadow p-6 mb-6">
        <div class="flex justify-between items-center mb-4">
            <h2 class="text-lg font-semibold">用章记录</h2>
            <el-button type="success" @click="handleExport" :loading="exporting">
                <el-icon>
                    <Download/>
                </el-icon>
                批量导出
            </el-button>
        </div>

        <el-form :model="queryParams" inline class="mb-4 flex items-center justify-center">
            <el-form-item label="申请人">
                <el-input v-model="queryParams.applicantName" placeholder="请输入申请人姓名" clearable style="width: 150px"/>
            </el-form-item>
            <el-form-item label="印章名称">
                <el-input v-model="queryParams.sealName" placeholder="请输入印章名称" clearable style="width: 150px"/>
            </el-form-item>
            <el-form-item label="紧急程度">
                <el-select v-model="queryParams.urgencyLevel" placeholder="请选择" clearable style="width: 120px">
                    <el-option label="普通" :value="1"/>
                    <el-option label="紧急" :value="2"/>
                    <el-option label="特急" :value="3"/>
                </el-select>
            </el-form-item>
            <el-form-item label="状态">
                <el-select v-model="queryParams.status" placeholder="请选择" clearable style="width: 120px">
                    <el-option label="待审批" :value="0"/>
                    <el-option label="审批中" :value="1"/>
                    <el-option label="已通过" :value="2"/>
                    <el-option label="已拒绝" :value="3"/>
                    <el-option label="已撤销" :value="4"/>
                </el-select>
            </el-form-item>
            <el-form-item>
                <el-button type="primary" @click="handleSearch">
                    <el-icon>
                        <Search/>
                    </el-icon>
                    搜索
                </el-button>
                <el-button @click="handleReset">
                    <el-icon>
                        <Refresh/>
                    </el-icon>
                    重置
                </el-button>
            </el-form-item>
        </el-form>

        <el-table :data="recordList" v-loading="loading" stripe style="width: 100%" max-height="360" @selection-change="handleSelectionChange">
            <el-table-column type="selection" width="55"/>
            <el-table-column prop="applyNo" label="申请单号" min-width="150"/>
            <el-table-column prop="processName" label="流程模板" min-width="150"/>
            <el-table-column prop="applicantName" label="申请人" min-width="100"/>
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
            <el-table-column prop="applyTime" label="申请时间" min-width="160"/>
            <el-table-column prop="expectedUseDate" label="预计使用时间" min-width="160"/>
            <el-table-column label="操作" min-width="100" fixed="right" align="center">
                <template #default="{ row }">
                    <el-button size="small" @click="handleViewDetail(row)" type="primary" plain>
                        查看详情
                    </el-button>
                </template>
            </el-table-column>
        </el-table>

        <div class="mt-4 flex justify-between items-center">
            <div class="text-sm text-gray-500">
                已选择 <span class="font-semibold text-blue-600">{{ selectedCount }}</span> 条记录
            </div>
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
        title="申请详情"
        v-model="detailVisible"
        width="1200px"
        top="5vh"
    >
        <ApplicationDetail :data="currentRecord" :loading="detailLoading"/>
    </el-dialog>
</template>

<script setup>
import {computed, onMounted, reactive, ref} from 'vue';
import {ElMessage} from 'element-plus';
import {Download, Refresh, Search} from '@element-plus/icons-vue';
import {getSealApplyPage} from '@/api/sealApply.js';
import ApplicationDetail from '@/components/ApplicationDetail.vue';

const recordList = ref([]);
const loading = ref(false);
const detailVisible = ref(false);
const detailLoading = ref(false);
const exporting = ref(false);
const currentRecord = ref(null);
const selectedRows = ref([]);

const pagination = reactive({
    pageNum: 1,
    pageSize: 10,
    total: 0
});

const queryParams = reactive({
    applicantName: '',
    sealName: '',
    urgencyLevel: null,
    status: null,
    queryType: 3
});

const selectedCount = computed(() => selectedRows.value.length);

const getStatusTagType = (status) => {
    const map = {0: 'info', 1: 'warning', 2: 'success', 3: 'danger', 4: 'info'};
    return map[status] || 'info';
};

const getRecordList = async () => {
    loading.value = true;
    try {
        const params = {
            pageNum: pagination.pageNum,
            pageSize: pagination.pageSize,
            applicantName: queryParams.applicantName || undefined,
            sealName: queryParams.sealName || undefined,
            urgencyLevel: queryParams.urgencyLevel || undefined,
            status: queryParams.status || undefined,
            queryType: queryParams.queryType
        };

        const response = await getSealApplyPage(params);
        if (response.status === 200) {
            recordList.value = response.data.list || [];
            pagination.total = parseInt(response.data.total) || 0;
        } else {
            ElMessage.error(response.statusText || '获取用章记录失败');
        }
    } catch (error) {
        console.error('获取用章记录失败:', error);
        ElMessage.error('获取用章记录失败');
    } finally {
        loading.value = false;
    }
};

const handleSearch = () => {
    pagination.pageNum = 1;
    getRecordList();
};

const handleReset = () => {
    Object.assign(queryParams, {
        applicantName: '',
        sealName: '',
        urgencyLevel: null,
        status: null,
        queryType: 3
    });
    pagination.pageNum = 1;
    getRecordList();
};

const handleViewDetail = (row) => {
    currentRecord.value = row;
    detailVisible.value = true;
};

const handleSelectionChange = (selection) => {
    selectedRows.value = selection;
};

const handleSizeChange = (val) => {
    pagination.pageSize = val;
    getRecordList();
};

const handleCurrentChange = (val) => {
    pagination.pageNum = val;
    getRecordList();
};

const handleExport = () => {
    if (selectedRows.value.length === 0) {
        ElMessage.warning('请先选择要导出的记录');
        return;
    }

    exporting.value = true;
    try {
        const headers = ['申请单号', '流程模板', '申请人', '印章名称', '印章分类', '印章类型', '紧急程度', '状态', '申请时间', '预计使用时间', '申请事由', '具体用途'];
        const rows = selectedRows.value.map(row => [
            row.applyNo,
            row.processName,
            row.applicantName,
            row.sealName,
            row.sealCategoryName,
            row.sealTypeName,
            row.urgencyLevelName,
            row.statusName,
            row.applyTime,
            row.expectedUseDate,
            row.applyReason,
            row.usageDetails
        ]);

        let csvContent = '\uFEFF';
        csvContent += headers.join(',') + '\n';
        rows.forEach(row => {
            csvContent += row.map(cell => `"${String(cell || '').replace(/"/g, '""')}"`).join(',') + '\n';
        });

        const blob = new Blob([csvContent], {type: 'text/csv;charset=utf-8;'});
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `用章记录_${new Date().getTime()}.csv`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);

        ElMessage.success('导出成功');
    } catch (error) {
        console.error('导出失败:', error);
        ElMessage.error('导出失败');
    } finally {
        exporting.value = false;
    }
};

onMounted(() => {
    getRecordList();
});
</script>
