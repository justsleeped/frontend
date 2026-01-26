<template>
    <div class="pdf-stamp-editor">
        <div class="editor-content">
            <div class="pdf-container" ref="pdfContainer">
                <div v-if="loading" class="loading-state">
                    <el-icon class="is-loading"><Loading /></el-icon>
                    <span>加载PDF中...</span>
                </div>
                <div v-else-if="pdfError" class="error-state">
                    <el-empty description="PDF加载失败"></el-empty>
                </div>
                <div v-else-if="!pdfUrl" class="empty-state">
                    <el-empty description="请先上传PDF文件"></el-empty>
                </div>
                <div v-show="pdfUrl && !loading && !pdfError" class="pdf-wrapper">
                    <div
                        v-for="(pageData, pageIndex) in pdfPages"
                        :key="pageIndex"
                        class="pdf-page-wrapper"
                        :ref="el => { if (el) pdfPageRefs[pageIndex] = el }"
                    >
                        <canvas
                            :ref="el => { if (el) pdfCanvasRefs[pageIndex] = el }"
                            class="pdf-canvas"
                            :width="pageData.width"
                            :height="pageData.height"
                        ></canvas>
                        <template v-for="(stamp, index) in stamps" :key="index">
                            <div
                                v-if="stamp && stamp.pageIndex !== undefined && stamp.pageIndex === pageIndex"
                                class="stamp-overlay"
                                :style="getStampStyle(stamp, pageIndex)"
                                @mousedown="handleStampMouseDown($event, index)"
                            >
                                <img :src="sealImageUrl" alt="印章" class="stamp-image" />
                                <div class="stamp-handles">
                                    <div class="resize-handle nw" @mousedown.stop="handleResizeStart('nw', index, $event)"></div>
                                    <div class="resize-handle ne" @mousedown.stop="handleResizeStart('ne', index, $event)"></div>
                                    <div class="resize-handle sw" @mousedown.stop="handleResizeStart('sw', index, $event)"></div>
                                    <div class="resize-handle se" @mousedown.stop="handleResizeStart('se', index, $event)"></div>
                                </div>
                                <div class="stamp-delete" @click.stop="handleDeleteStamp(index)">
                                    <el-icon><Close /></el-icon>
                                </div>
                            </div>
                        </template>
                    </div>
                </div>
            </div>

            <div class="stamp-panel">
                <h4>印章预览</h4>
                <div v-if="sealImageUrl" class="seal-preview">
                    <img :src="sealImageUrl" alt="印章" />
                </div>
                <div v-else class="empty-state">
                    <el-empty description="暂无印章"></el-empty>
                </div>

                <div class="stamp-controls mt-4 gap-3 flex flex-col">
                    <el-button type="primary" @click="handleAddStamp" class="w-full">
                        <el-icon>
                            <Plus/>
                        </el-icon>
                        添加印章
                    </el-button>
                    <el-button type="primary" @click="handleStamp" class="w-full">
                        <el-icon>
                            <Stamp/>
                        </el-icon>
                        确认盖章
                    </el-button>
                    <el-button type="success" @click="handleDownload" :disabled="!stamped" class="w-full">
                        <el-icon>
                            <Download/>
                        </el-icon>
                        下载PDF
                    </el-button>
                    <p class="stamp-count text-center">当前印章数量: {{ stamps.length }}</p>
                </div>

            </div>
        </div>
    </div>
</template>

<script setup>
import { reactive, ref, watch, onMounted, onBeforeUnmount, nextTick } from 'vue';
import { ElMessage } from 'element-plus';
import { Loading, Plus, Close, Stamp, Download } from '@element-plus/icons-vue';
import { stampPdf, downloadStampedPdf } from '@/api/sealApply.js';
import * as pdfjsLib from 'pdfjs-dist';

const props = defineProps({
    pdfUrl: {
        type: String,
        default: ''
    },
    sealImageUrl: {
        type: String,
        default: ''
    },
    applyId: {
        type: [String, Number],
        default: null
    }
});

const emit = defineEmits(['stamp-success']);

const pdfContainer = ref(null);
const pdfPageRefs = ref([]);
const pdfCanvasRefs = ref([]);
const loading = ref(false);
const pdfError = ref(false);
const showStampOverlay = ref(false);
const stamped = ref(false);
const sealImageAspectRatio = ref(1);

const stamps = reactive([]);
const pdfPages = reactive([]);

const addStamp = () => {
    if (!pdfContainer.value || pdfPageRefs.value.length === 0) return;

    const container = pdfContainer.value;
    const containerRect = container.getBoundingClientRect();
    const scrollTop = container.scrollTop;
    const scrollLeft = container.scrollLeft;

    const containerCenterX = scrollLeft + containerRect.width / 2;
    const containerCenterY = scrollTop + containerRect.height / 2;

    let targetPageIndex = 0;
    let minDistance = Infinity;

    for (let i = 0; i < pdfPageRefs.value.length; i++) {
        const pageWrapper = pdfPageRefs.value[i];
        if (!pageWrapper) continue;

        const pageRect = pageWrapper.getBoundingClientRect();
        const pageCenterX = pageRect.left + pageRect.width / 2;
        const pageCenterY = pageRect.top + pageRect.height / 2;

        const distance = Math.sqrt(
            Math.pow(pageCenterX - containerCenterX, 2) +
            Math.pow(pageCenterY - containerCenterY, 2)
        );

        if (distance < minDistance) {
            minDistance = distance;
            targetPageIndex = i;
        }
    }

    if (!pdfCanvasRefs.value[targetPageIndex] || !pdfPageRefs.value[targetPageIndex]) return;

    const canvas = pdfCanvasRefs.value[targetPageIndex];
    const pageWrapper = pdfPageRefs.value[targetPageIndex];

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;

    const centerX = scrollLeft + containerRect.width / 2;
    const centerY = scrollTop + containerRect.height / 2;

    const pageRect = pageWrapper.getBoundingClientRect();
    const pageTop = pageRect.top + scrollTop;
    const pageLeft = pageRect.left + scrollLeft;

    const relativeX = centerX - pageLeft;
    const relativeY = centerY - pageTop;

    const xPercent = (relativeX / canvasWidth) * 100;
    const yPercent = (relativeY / canvasHeight) * 100;

    const newStamp = {
        pageIndex: targetPageIndex,
        x: Math.max(5, Math.min(95, xPercent)),
        y: Math.max(5, Math.min(95, yPercent)),
        width: 15,
        height: 15
    };
    stamps.push(newStamp);
    showStampOverlay.value = true;
};

const getStampStyle = (stamp, pageIndex) => {
    const canvas = pdfCanvasRefs.value[pageIndex];
    if (!canvas) return {};

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;

    const x = (stamp.x / 100) * canvasWidth;
    const y = (stamp.y / 100) * canvasHeight;
    const width = (stamp.width / 100) * canvasWidth;
    const height = width / sealImageAspectRatio.value;

    return {
        left: `${x}px`,
        top: `${y}px`,
        width: `${width}px`,
        height: `${height}px`
    };
};

let pdfDoc = null;
let loadingTask = null;
let isDragging = false;
let isResizing = false;
let resizeDirection = '';
let currentStampIndex = -1;
let dragStartX = 0;
let dragStartY = 0;
let initialStampX = 0;
let initialStampY = 0;
let initialStampWidth = 0;
let initialStampHeight = 0;

const loadPdf = async () => {
    if (!props.pdfUrl) return;

    if (loadingTask) {
        try {
            loadingTask.cancel();
        } catch (e) {
            console.log('Cancel previous loading task');
        }
    }

    loading.value = true;
    pdfError.value = false;
    pdfPages.length = 0;
    pdfPageRefs.value = [];
    pdfCanvasRefs.value = [];

    try {
        await nextTick();

        pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
            'pdfjs-dist/build/pdf.worker.min.mjs',
            import.meta.url
        ).toString();

        loadingTask = pdfjsLib.getDocument(props.pdfUrl);
        pdfDoc = await loadingTask.promise;

        const numPages = pdfDoc.numPages;

        for (let i = 1; i <= numPages; i++) {
            const page = await pdfDoc.getPage(i);
            const viewport = page.getViewport({ scale: 1.5 });

            pdfPages.push({
                pageNum: i,
                width: viewport.width,
                height: viewport.height
            });
        }

        await nextTick();

        for (let i = 0; i < numPages; i++) {
            const canvas = pdfCanvasRefs.value[i];
            if (!canvas) continue;

            const page = await pdfDoc.getPage(i + 1);
            const viewport = page.getViewport({ scale: 1.5 });

            const context = canvas.getContext('2d');

            canvas.height = viewport.height;
            canvas.width = viewport.width;

            const renderContext = {
                canvasContext: context,
                viewport: viewport
            };

            await page.render(renderContext).promise;
        }

        await nextTick();

        if (props.sealImageUrl) {
            const img = new Image();
            img.onload = () => {
                sealImageAspectRatio.value = img.width / img.height;
            };
            img.src = props.sealImageUrl;
        }

        showStampOverlay.value = true;

        stamps.forEach((stamp, index) => {
            if (stamp.pageIndex === undefined || stamp.pageIndex === null) {
                stamps[index].pageIndex = 0;
            }
        });
    } catch (error) {
        console.error('PDF加载失败:', error);
        pdfError.value = true;
        ElMessage.error('PDF加载失败');
    } finally {
        loading.value = false;
    }
};

const handleAddStamp = () => {
    addStamp();
};

const handleDeleteStamp = (index) => {
    stamps.splice(index, 1);
};

const handleStampMouseDown = (e, index) => {
    isDragging = true;
    currentStampIndex = index;
    dragStartX = e.clientX;
    dragStartY = e.clientY;

    const stamp = stamps[index];
    const canvas = pdfCanvasRefs.value[stamp.pageIndex];
    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;

    initialStampX = (stamp.x / 100) * canvasWidth;
    initialStampY = (stamp.y / 100) * canvasHeight;

    document.addEventListener('mousemove', handleDrag);
    document.addEventListener('mouseup', handleDragEnd);
};

const handleDrag = (e) => {
    if (!isDragging || currentStampIndex === -1) return;

    const stamp = stamps[currentStampIndex];
    const canvas = pdfCanvasRefs.value[stamp.pageIndex];
    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;

    const deltaX = e.clientX - dragStartX;
    const deltaY = e.clientY - dragStartY;

    const newX = initialStampX + deltaX;
    const newY = initialStampY + deltaY;

    stamps[currentStampIndex].x = Math.max(0, Math.min(100, (newX / canvasWidth) * 100));
    stamps[currentStampIndex].y = Math.max(0, Math.min(100, (newY / canvasHeight) * 100));
};

const handleDragEnd = () => {
    isDragging = false;
    currentStampIndex = -1;
    document.removeEventListener('mousemove', handleDrag);
    document.removeEventListener('mouseup', handleDragEnd);
};

const handleResizeStart = (direction, index, e) => {
    isResizing = true;
    resizeDirection = direction;
    currentStampIndex = index;
    dragStartX = e.clientX;
    dragStartY = e.clientY;

    const stamp = stamps[index];
    const canvas = pdfCanvasRefs.value[stamp.pageIndex];
    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;

    initialStampX = (stamp.x / 100) * canvasWidth;
    initialStampY = (stamp.y / 100) * canvasHeight;
    initialStampWidth = (stamp.width / 100) * canvasWidth;
    initialStampHeight = (stamp.height / 100) * canvasHeight;

    document.addEventListener('mousemove', handleResize);
    document.addEventListener('mouseup', handleResizeEnd);
};

const handleResize = (e) => {
    if (!isResizing || currentStampIndex === -1) return;

    const stamp = stamps[currentStampIndex];
    const canvas = pdfCanvasRefs.value[stamp.pageIndex];
    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;

    const deltaX = e.clientX - dragStartX;
    const deltaY = e.clientY - dragStartY;

    let newX = initialStampX;
    let newY = initialStampY;
    let newWidth = initialStampWidth;
    let newHeight = initialStampHeight;

    if (resizeDirection === 'e') {
        newWidth = Math.max(50, initialStampWidth + deltaX);
        newHeight = newWidth / sealImageAspectRatio.value;
    } else if (resizeDirection === 'w') {
        newWidth = Math.max(50, initialStampWidth - deltaX);
        newHeight = newWidth / sealImageAspectRatio.value;
        newX = initialStampX + initialStampWidth - newWidth;
    } else if (resizeDirection === 's') {
        newHeight = Math.max(50, initialStampHeight + deltaY);
        newWidth = newHeight * sealImageAspectRatio.value;
    } else if (resizeDirection === 'n') {
        newHeight = Math.max(50, initialStampHeight - deltaY);
        newWidth = newHeight * sealImageAspectRatio.value;
        newY = initialStampY + initialStampHeight - newHeight;
    } else if (resizeDirection === 'nw') {
        newWidth = Math.max(50, initialStampWidth - deltaX);
        newHeight = newWidth / sealImageAspectRatio.value;
        newX = initialStampX + initialStampWidth - newWidth;
        newY = initialStampY + initialStampHeight - newHeight;
    } else if (resizeDirection === 'ne') {
        newWidth = Math.max(50, initialStampWidth + deltaX);
        newHeight = newWidth / sealImageAspectRatio.value;
        newY = initialStampY + initialStampHeight - newHeight;
    } else if (resizeDirection === 'sw') {
        newWidth = Math.max(50, initialStampWidth - deltaX);
        newHeight = newWidth / sealImageAspectRatio.value;
        newX = initialStampX + initialStampWidth - newWidth;
    } else if (resizeDirection === 'se') {
        newWidth = Math.max(50, initialStampWidth + deltaX);
        newHeight = newWidth / sealImageAspectRatio.value;
    }

    stamps[currentStampIndex].x = Math.max(0, Math.min(100, (newX / canvasWidth) * 100));
    stamps[currentStampIndex].y = Math.max(0, Math.min(100, (newY / canvasHeight) * 100));
    stamps[currentStampIndex].width = Math.max(5, Math.min(50, (newWidth / canvasWidth) * 100));
    stamps[currentStampIndex].height = stamps[currentStampIndex].width / sealImageAspectRatio.value;
};

const handleResizeEnd = () => {
    isResizing = false;
    currentStampIndex = -1;
    document.removeEventListener('mousemove', handleResize);
    document.removeEventListener('mouseup', handleResizeEnd);
};

const handleStamp = async () => {
    if (stamps.length === 0) {
        ElMessage.warning('请先添加印章');
        return;
    }

    try {
        const formData = {
            applyId: props.applyId,
            pdfUrl: props.pdfUrl,
            sealImageUrl: props.sealImageUrl,
            stamps: stamps
        };

        const response = await stampPdf(formData);
        if (response.status === 200) {
            ElMessage.success('盖章成功，现在可以下载PDF了');
            stamped.value = true;
            emit('stamp-success', formData);
        } else {
            ElMessage.error(response.statusText || '盖章失败');
        }
    } catch (error) {
        console.error('盖章失败:', error);
        ElMessage.error('盖章失败');
    }
};

const handleDownload = async () => {
    if (stamps.length === 0) {
        ElMessage.warning('请先添加印章');
        return;
    }

    try {
        const formData = {
            applyId: props.applyId,
            pdfUrl: props.pdfUrl,
            sealImageUrl: props.sealImageUrl,
            stamps: stamps
        };

        const response = await downloadStampedPdf(formData);
        const blob = new Blob([response], { type: 'application/pdf' });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `盖章文件_${new Date().getTime()}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
    } catch (error) {
        console.error('下载失败:', error);
        ElMessage.error('下载失败');
    }
};

watch(() => props.pdfUrl, () => {
    if (props.pdfUrl) {
        loadPdf();
    }
}, { immediate: true });

onMounted(() => {
    // loadPdf is called by watch with immediate: true
});

onBeforeUnmount(() => {
    if (loadingTask) {
        try {
            loadingTask.cancel();
        } catch (e) {
            console.log('Cancel loading task on unmount');
        }
    }
    if (pdfDoc) {
        pdfDoc.destroy();
    }
});
</script>

<style scoped>
.pdf-stamp-editor {
    display: flex;
    flex-direction: column;
    height: 80vh;
    overflow: hidden;
}

.editor-content {
    display: flex;
    flex: 1;
    overflow: hidden;
}

.pdf-container {
    flex: 1;
    position: relative;
    background: #f5f7fa;
    overflow: auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 20px;
}

.pdf-wrapper {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
}

.pdf-page-wrapper {
    position: relative;
    display: inline-block;
}

.pdf-canvas {
    display: block;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.loading-state,
.error-state,
.empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
    min-height: 600px;
    gap: 12px;
}

.stamp-overlay {
    position: absolute;
    border: 2px dashed #409eff;
    cursor: move;
    user-select: none;
}

.stamp-image {
    width: 100%;
    height: 100%;
    object-fit: contain;
    pointer-events: none;
}

.stamp-handles {
    position: absolute;
    top: -6px;
    left: -6px;
    right: -6px;
    bottom: -6px;
}

.resize-handle {
    position: absolute;
    width: 12px;
    height: 12px;
    background: #409eff;
    border: 2px solid #fff;
    border-radius: 50%;
}

.resize-handle.nw {
    top: 0;
    left: 0;
    cursor: nw-resize;
}

.resize-handle.ne {
    top: 0;
    right: 0;
    cursor: ne-resize;
}

.resize-handle.sw {
    bottom: 0;
    left: 0;
    cursor: sw-resize;
}

.resize-handle.se {
    bottom: 0;
    right: 0;
    cursor: se-resize;
}

.stamp-delete {
    position: absolute;
    top: -12px;
    right: -12px;
    width: 24px;
    height: 24px;
    background: #f56c6c;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    color: #fff;
    font-size: 14px;
}

.stamp-delete:hover {
    background: #e81123;
}

.stamp-panel {
    width: 320px;
    padding: 16px;
    border-left: 1px solid #e4e7ed;
    background: #fff;
    overflow-y: auto;
}

.stamp-panel h4 {
    margin: 0 0 16px 0;
    font-size: 16px;
    font-weight: 600;

}

.stamp-panel h5 {
    margin: 16px 0 8px 0;
    font-size: 14px;
    font-weight: 600;
}

.seal-preview {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
    border: 1px dashed #dcdfe6;
    border-radius: 4px;
    margin-bottom: 16px;
}

.seal-preview img {
    max-width: 100%;
    max-height: 150px;
    object-fit: contain;
}

.stamp-controls {
    margin-top: 16px;
}

.stamp-controls .el-button {
  margin-left: 0 !important; /* 强制清除 */
}

.stamp-count {
    text-align: center;
    margin-top: 12px;
    color: #909399;
    font-size: 14px;
}
</style>
