<template>
  <div class="monitor-container">
    <div class="monitor-header">
      <h1 class="text-2xl font-bold text-gray-800">流程监控大屏</h1>
      <div class="refresh-btn">
        <el-button type="primary" @click="loadData" :loading="loading">
          <el-icon><Refresh /></el-icon>
          刷新数据
        </el-button>
      </div>
    </div>

    <div v-if="loading" class="loading-container">
      <el-icon class="is-loading"><Loading /></el-icon>
      <span>加载中...</span>
    </div>

    <div v-else-if="statistics" class="monitor-content">
      <div class="overview-cards">
        <div class="card total-card">
          <div class="card-icon total-icon">
            <el-icon><Document /></el-icon>
          </div>
          <div class="card-content">
            <div class="card-value">{{ statistics.applyOverview.totalCount }}</div>
            <div class="card-label">总申请数</div>
          </div>
        </div>
        <div class="card pending-card">
          <div class="card-icon pending-icon">
            <el-icon><Clock /></el-icon>
          </div>
          <div class="card-content">
            <div class="card-value">{{ statistics.applyOverview.pendingCount }}</div>
            <div class="card-label">待审批</div>
          </div>
        </div>
        <div class="card progress-card">
          <div class="card-icon progress-icon">
            <el-icon><Loading /></el-icon>
          </div>
          <div class="card-content">
            <div class="card-value">{{ statistics.applyOverview.inProgressCount }}</div>
            <div class="card-label">审批中</div>
          </div>
        </div>
        <div class="card approved-card">
          <div class="card-icon approved-icon">
            <el-icon><CircleCheck /></el-icon>
          </div>
          <div class="card-content">
            <div class="card-value">{{ statistics.applyOverview.approvedCount }}</div>
            <div class="card-label">已通过</div>
          </div>
        </div>
        <div class="card rejected-card">
          <div class="card-icon rejected-icon">
            <el-icon><CircleClose /></el-icon>
          </div>
          <div class="card-content">
            <div class="card-value">{{ statistics.applyOverview.rejectedCount }}</div>
            <div class="card-label">已拒绝</div>
          </div>
        </div>
        <div class="card revoked-card">
          <div class="card-icon revoked-icon">
            <el-icon><Remove /></el-icon>
          </div>
          <div class="card-content">
            <div class="card-value">{{ statistics.applyOverview.revokedCount }}</div>
            <div class="card-label">已撤销</div>
          </div>
        </div>
      </div>

      <div class="monitor-row">
        <div class="monitor-col-8">
          <div class="chart-card">
            <div class="chart-header">
              <h3 class="chart-title">申请趋势（最近7天）</h3>
            </div>
            <div ref="applyTrendChartRef" class="chart-container"></div>
          </div>
        </div>
        <div class="monitor-col-4">
          <div class="chart-card">
            <div class="chart-header">
              <h3 class="chart-title">印章分类占比</h3>
            </div>
            <div ref="sealCategoryChartRef" class="chart-container"></div>
          </div>
        </div>
      </div>

      <div class="monitor-row">
        <div class="monitor-col-4">
          <div class="chart-card">
            <div class="chart-header">
              <h3 class="chart-title">印章类型占比</h3>
            </div>
            <div ref="sealTypeChartRef" class="chart-container"></div>
          </div>
        </div>
        <div class="monitor-col-4">
          <div class="chart-card">
            <div class="chart-header">
              <h3 class="chart-title">审批时效分析</h3>
            </div>
            <div ref="efficiencyChartRef" class="chart-container"></div>
          </div>
        </div>
        <div class="monitor-col-4">
          <div class="chart-card">
            <div class="chart-header">
              <h3 class="chart-title">紧急程度分析</h3>
            </div>
            <div ref="urgencyChartRef" class="chart-container"></div>
          </div>
        </div>
      </div>

      <div class="monitor-row">
        <div class="monitor-col-6">
          <div class="chart-card">
            <div class="chart-header">
              <h3 class="chart-title">通过率趋势（最近7天）</h3>
            </div>
            <div ref="approvalRateChartRef" class="chart-container"></div>
          </div>
        </div>
        <div class="monitor-col-6">
          <div class="chart-card">
            <div class="chart-header">
              <h3 class="chart-title">平均审批时长趋势（最近7天）</h3>
            </div>
            <div ref="avgDurationChartRef" class="chart-container"></div>
          </div>
        </div>
      </div>

      <div class="monitor-row">
        <div class="monitor-col-12">
          <div class="chart-card">
            <div class="chart-header">
              <h3 class="chart-title">印章使用排行</h3>
            </div>
            <div ref="sealUsageRankingChartRef" class="chart-container"></div>
          </div>
        </div>
      </div>

      <div class="monitor-row">
        <div class="monitor-col-12">
          <div class="chart-card">
            <div class="chart-header">
              <h3 class="chart-title">各节点平均审批时长</h3>
            </div>
            <div ref="nodeAvgDurationChartRef" class="chart-container"></div>
          </div>
        </div>
      </div>

      <div class="monitor-row">
        <div class="monitor-col-12">
          <div class="chart-card">
            <div class="chart-header">
              <h3 class="chart-title">审批人工作负载</h3>
            </div>
            <div class="table-container">
              <el-table :data="statistics.approverWorkloads" stripe style="width: 100%">
                <el-table-column prop="approverName" label="审批人" />
                <el-table-column prop="todoCount" label="待办数量" align="center">
                  <template #default="scope">
                    <el-tag type="warning">{{ scope.row.todoCount }}</el-tag>
                  </template>
                </el-table-column>
                <el-table-column prop="doneCount" label="已办数量" align="center" />
                <el-table-column prop="avgApprovalDuration" label="平均审批时长" align="center">
                  <template #default="scope">
                    {{ scope.row.avgApprovalDuration ? scope.row.avgApprovalDuration.toFixed(2) : '-' }} 小时
                  </template>
                </el-table-column>
                <el-table-column prop="timeoutCount" label="超时数量" align="center">
                  <template #default="scope">
                    <el-tag :type="scope.row.timeoutCount > 0 ? 'danger' : 'success'">
                      {{ scope.row.timeoutCount }}
                    </el-tag>
                  </template>
                </el-table-column>
                <el-table-column prop="approvalRate" label="通过率" align="center">
                  <template #default="scope">
                    <el-progress :percentage="Number(scope.row.approvalRate ? scope.row.approvalRate.toFixed(1) : 0)" :color="getProgressColor(scope.row.approvalRate)" />
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue';
import * as echarts from 'echarts';
import { getMonitorStatistics } from '@/api/monitor';
import { Refresh, Loading, Document, Clock, CircleCheck, CircleClose, Remove } from '@element-plus/icons-vue';

const loading = ref(false);
const statistics = ref(null);

const applyTrendChartRef = ref(null);
const sealCategoryChartRef = ref(null);
const sealTypeChartRef = ref(null);
const efficiencyChartRef = ref(null);
const urgencyChartRef = ref(null);
const approvalRateChartRef = ref(null);
const avgDurationChartRef = ref(null);
const sealUsageRankingChartRef = ref(null);
const nodeAvgDurationChartRef = ref(null);

let charts = [];

const loadData = async () => {
  loading.value = true;
  try {
    const response = await getMonitorStatistics();
    statistics.value = response.data;
    console.log('监控统计数据:', statistics.value);
    await nextTick();
    setTimeout(() => {
      initCharts();
    }, 100);
  } catch (error) {
    console.error('加载监控数据失败:', error);
  } finally {
    loading.value = false;
  }
};

const initCharts = () => {
  destroyCharts();

  console.log('开始初始化图表，统计数据:', statistics.value);

  try {
    if (applyTrendChartRef.value) {
      const chart = echarts.init(applyTrendChartRef.value);
      const dates = statistics.value.timeTrendAnalysis.last7DaysApplyTrend.map(item => item.date);
      const counts = statistics.value.timeTrendAnalysis.last7DaysApplyTrend.map(item => item.count);
      console.log('申请趋势数据:', { dates, counts });
      chart.setOption({
        tooltip: { trigger: 'axis' },
        grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
        xAxis: { type: 'category', data: dates, boundaryGap: false },
        yAxis: { type: 'value' },
        series: [{
          name: '申请数',
          type: 'line',
          smooth: true,
          data: counts,
          itemStyle: { color: '#409EFF' },
          areaStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: 'rgba(64, 158, 255, 0.3)' }, { offset: 1, color: 'rgba(64, 158, 255, 0.05)' }]) }
        }]
      });
      charts.push(chart);
    } else {
      console.warn('applyTrendChartRef 不存在');
    }

    if (sealCategoryChartRef.value) {
      const chart = echarts.init(sealCategoryChartRef.value);
      chart.setOption({
        tooltip: { trigger: 'item' },
        legend: { orient: 'vertical', left: 'left' },
        series: [{
          name: '印章分类',
          type: 'pie',
          radius: '60%',
          data: [
            { value: statistics.value.sealUsageAnalysis.collegeSealCount, name: '院章', itemStyle: { color: '#409EFF' } },
            { value: statistics.value.sealUsageAnalysis.partySealCount, name: '党章', itemStyle: { color: '#67C23A' } }
          ],
          emphasis: { itemStyle: { shadowBlur: 10, shadowOffsetX: 0, shadowColor: 'rgba(0, 0, 0, 0.5)' } }
        }]
      });
      charts.push(chart);
    } else {
      console.warn('sealCategoryChartRef 不存在');
    }

    if (sealTypeChartRef.value) {
      const chart = echarts.init(sealTypeChartRef.value);
      chart.setOption({
        tooltip: { trigger: 'item' },
        legend: { orient: 'vertical', left: 'left' },
        series: [{
          name: '印章类型',
          type: 'pie',
          radius: '60%',
          data: [
            { value: statistics.value.sealUsageAnalysis.physicalSealCount, name: '物理章', itemStyle: { color: '#E6A23C' } },
            { value: statistics.value.sealUsageAnalysis.electronicSealCount, name: '电子章', itemStyle: { color: '#F56C6C' } }
          ],
          emphasis: { itemStyle: { shadowBlur: 10, shadowOffsetX: 0, shadowColor: 'rgba(0, 0, 0, 0.5)' } }
        }]
      });
      charts.push(chart);
    } else {
      console.warn('sealTypeChartRef 不存在');
    }

    if (efficiencyChartRef.value) {
      const chart = echarts.init(efficiencyChartRef.value);
      chart.setOption({
        tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
        grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
        xAxis: { type: 'category', data: ['1小时内', '1-4小时', '超过4小时'] },
        yAxis: { type: 'value' },
        series: [{
          name: '完成数量',
          type: 'bar',
          data: [
            { value: statistics.value.approvalEfficiency.withinOneHourCount, itemStyle: { color: '#67C23A' } },
            { value: statistics.value.approvalEfficiency.oneToFourHoursCount, itemStyle: { color: '#E6A23C' } },
            { value: statistics.value.approvalEfficiency.overFourHoursCount, itemStyle: { color: '#F56C6C' } }
          ]
        }]
      });
      charts.push(chart);
    } else {
      console.warn('efficiencyChartRef 不存在');
    }

    if (urgencyChartRef.value) {
      const chart = echarts.init(urgencyChartRef.value);
      chart.setOption({
        tooltip: { trigger: 'item' },
        legend: { orient: 'vertical', left: 'left' },
        series: [{
          name: '紧急程度',
          type: 'pie',
          radius: '60%',
          data: [
            { value: statistics.value.urgencyAnalysis.normalCount, name: '普通', itemStyle: { color: '#909399' } },
            { value: statistics.value.urgencyAnalysis.urgentCount, name: '紧急', itemStyle: { color: '#E6A23C' } },
            { value: statistics.value.urgencyAnalysis.veryUrgentCount, name: '特急', itemStyle: { color: '#F56C6C' } }
          ],
          emphasis: { itemStyle: { shadowBlur: 10, shadowOffsetX: 0, shadowColor: 'rgba(0, 0, 0, 0.5)' } }
        }]
      });
      charts.push(chart);
    } else {
      console.warn('urgencyChartRef 不存在');
    }

    if (approvalRateChartRef.value) {
      const chart = echarts.init(approvalRateChartRef.value);
      const dates = statistics.value.timeTrendAnalysis.last7DaysApprovalRateTrend.map(item => item.date);
      const rates = statistics.value.timeTrendAnalysis.last7DaysApprovalRateTrend.map(item => item.approvalRate);
      chart.setOption({
        tooltip: { trigger: 'axis', formatter: '{b}<br/>通过率: {c}%' },
        grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
        xAxis: { type: 'category', data: dates, boundaryGap: false },
        yAxis: { type: 'value', max: 100, axisLabel: { formatter: '{value}%' } },
        series: [{
          name: '通过率',
          type: 'line',
          smooth: true,
          data: rates,
          itemStyle: { color: '#67C23A' },
          areaStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: 'rgba(103, 194, 58, 0.3)' }, { offset: 1, color: 'rgba(103, 194, 58, 0.05)' }]) }
        }]
      });
      charts.push(chart);
    } else {
      console.warn('approvalRateChartRef 不存在');
    }

    if (avgDurationChartRef.value) {
      const chart = echarts.init(avgDurationChartRef.value);
      const dates = statistics.value.timeTrendAnalysis.last7DaysAvgDurationTrend.map(item => item.date);
      const durations = statistics.value.timeTrendAnalysis.last7DaysAvgDurationTrend.map(item => item.avgDuration);
      chart.setOption({
        tooltip: { trigger: 'axis', formatter: '{b}<br/>平均时长: {c} 小时' },
        grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
        xAxis: { type: 'category', data: dates, boundaryGap: false },
        yAxis: { type: 'value', axisLabel: { formatter: '{value} 小时' } },
        series: [{
          name: '平均时长',
          type: 'line',
          smooth: true,
          data: durations,
          itemStyle: { color: '#E6A23C' },
          areaStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: 'rgba(230, 162, 60, 0.3)' }, { offset: 1, color: 'rgba(230, 162, 60, 0.05)' }]) }
        }]
      });
      charts.push(chart);
    } else {
      console.warn('avgDurationChartRef 不存在');
    }

    if (sealUsageRankingChartRef.value) {
      const chart = echarts.init(sealUsageRankingChartRef.value);
      const sealNames = statistics.value.sealUsageAnalysis.sealUsageRanking.map(item => item.sealName);
      const counts = statistics.value.sealUsageAnalysis.sealUsageRanking.map(item => item.count);
      chart.setOption({
        tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
        grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
        xAxis: { type: 'value' },
        yAxis: { type: 'category', data: sealNames },
        series: [{
          name: '使用次数',
          type: 'bar',
          data: counts,
          itemStyle: { color: '#409EFF' }
        }]
      });
      charts.push(chart);
    } else {
      console.warn('sealUsageRankingChartRef 不存在');
    }

    if (nodeAvgDurationChartRef.value) {
      const chart = echarts.init(nodeAvgDurationChartRef.value);
      const nodeNames = statistics.value.approvalEfficiency.nodeAvgDuration.map(item => item.nodeName);
      const durations = statistics.value.approvalEfficiency.nodeAvgDuration.map(item => item.avgDuration);
      const counts = statistics.value.approvalEfficiency.nodeAvgDuration.map(item => item.count);
      chart.setOption({
        tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' }, formatter: (params) => {
          const item = statistics.value.approvalEfficiency.nodeAvgDuration[params[0].dataIndex];
          return `${item.nodeName}<br/>平均时长: ${item.avgDuration.toFixed(2)} 小时<br/>审批数量: ${item.count}`;
        }},
        grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
        xAxis: { type: 'value', axisLabel: { formatter: '{value} 小时' } },
        yAxis: { type: 'category', data: nodeNames },
        series: [{
          name: '平均时长',
          type: 'bar',
          data: durations,
          itemStyle: { color: '#67C23A' }
        }]
      });
      charts.push(chart);
    } else {
      console.warn('nodeAvgDurationChartRef 不存在');
    }

    console.log('图表初始化完成，共初始化', charts.length, '个图表');
  } catch (error) {
    console.error('图表初始化失败:', error);
  }
};

const destroyCharts = () => {
  charts.forEach(chart => {
    if (chart) {
      chart.dispose();
    }
  });
  charts = [];
};

const getProgressColor = (rate) => {
  if (rate >= 90) return '#67C23A';
  if (rate >= 70) return '#E6A23C';
  return '#F56C6C';
};

const handleResize = () => {
  charts.forEach(chart => {
    if (chart) {
      chart.resize();
    }
  });
};

onMounted(() => {
  loadData();
  window.addEventListener('resize', handleResize);
});

onUnmounted(() => {
  destroyCharts();
  window.removeEventListener('resize', handleResize);
});
</script>

<style scoped>
.monitor-container {
  padding: 20px;
  background: #ffffff;
  min-height: calc(100vh - 120px);
}

.monitor-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.monitor-header h1 {
  color: #303133;
}

.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  color: #606266;
  font-size: 18px;
}

.loading-container .el-icon {
  font-size: 48px;
  margin-bottom: 16px;
  color: #409EFF;
}

.monitor-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.overview-cards {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 16px;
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

.total-icon {
  color: #1e3a8a;
}

.pending-icon {
  color: #f56c6c;
}

.progress-icon {
  color: #409eff;
}

.approved-icon {
  color: #67c23a;
}

.rejected-icon {
  color: #e6a23c;
}

.revoked-icon {
  color: #909399;
}

.card-content {
  flex: 1;
}

.card-value {
  font-size: 32px;
  font-weight: bold;
  color: #303133;
  line-height: 1;
  margin-bottom: 8px;
}

.card-label {
  font-size: 14px;
  color: #909399;
}

.monitor-row {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.monitor-col-4 {
  flex: 1;
  min-width: 300px;
}

.monitor-col-6 {
  flex: 1;
  min-width: 450px;
}

.monitor-col-8 {
  flex: 2;
  min-width: 600px;
}

.monitor-col-12 {
  flex: 1;
  min-width: 100%;
}

.chart-card {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.chart-header {
  margin-bottom: 16px;
  border-bottom: 1px solid #EBEEF5;
  padding-bottom: 12px;
}

.chart-title {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
  margin: 0;
}

.chart-container {
  width: 100%;
  height: 300px;
}

.table-container {
  overflow-x: auto;
}

@media (max-width: 768px) {
  .overview-cards {
    grid-template-columns: repeat(2, 1fr);
  }

  .monitor-col-4,
  .monitor-col-6,
  .monitor-col-8 {
    min-width: 100%;
  }
}
</style>
