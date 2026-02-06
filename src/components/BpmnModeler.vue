<template>
    <div class="bpmn-modeler-container">
        <div class="toolbar">
            <el-button-group>
                <el-button :icon="ZoomIn" @click="zoomIn" title="放大" />
                <el-button :icon="ZoomOut" @click="zoomOut" title="缩小" />
                <el-button :icon="Aim" @click="fitViewport" title="适应画布" />
            </el-button-group>
            <el-button-group class="ml-4">
                <el-button :icon="Upload" @click="handleImportBpmn" title="导入 BPMN" />
                <el-button :icon="Download" @click="downloadXml" title="下载 XML" />
                <el-button :icon="Picture" @click="downloadSvg" title="下载 SVG" />
                <el-button :icon="View" @click="handleViewXml" title="查看 XML" />
            </el-button-group>
            <div class="ml-auto flex gap-2">
                <el-button @click="handleCancel">取消</el-button>
                <el-button type="primary" :icon="Check" @click="handleSave">保存</el-button>
            </div>
        </div>
        <div class="content-wrapper">
            <div class="canvas-container">
                <div ref="canvas" class="canvas"></div>
            </div>
            <div class="config-container">
                <el-tabs v-model="activeTab" class="config-tabs">
                    <el-tab-pane label="节点配置" name="node">
                        <div v-if="selectedElement" class="config-content">
                            <div class="config-header">
                                <el-icon class="mr-2"><Setting /></el-icon>
                                <span>{{ selectedElement.name || '未命名节点' }}</span>
                            </div>
                            
                            <el-form :model="nodeConfig" label-position="top" size="default">
                                <el-form-item label="节点 ID">
                                    <el-input v-model="nodeConfig.id" @input="updateNodeId" placeholder="请输入节点 ID" />
                                </el-form-item>
                                <el-form-item label="节点名称">
                                    <el-input v-model="nodeConfig.name" @input="updateNodeName" />
                                </el-form-item>
                                
                                <template v-if="selectedElement.type === 'bpmn:UserTask' || selectedElement.type === 'bpmn:ServiceTask'">
                                    <el-divider border-style="dashed">审批设置</el-divider>
                                    <el-form-item label="审批角色" required>
                                        <el-select
                                            v-model="nodeConfig.roleId"
                                            class="w-full"
                                            placeholder="请选择审批角色"
                                            @change="handleRoleChange"
                                        >
                                            <el-option
                                                v-for="role in groups"
                                                :key="role.id"
                                                :label="role.name"
                                                :value="String(role.id)"
                                            />
                                        </el-select>
                                    </el-form-item>
                                    <el-form-item label="指定用户 (可选)">
                                        <el-select
                                            v-model="nodeConfig.userId"
                                            class="w-full"
                                            clearable
                                            placeholder="留空则该角色成员均可审批"
                                            @change="handleUserChange"
                                        >
                                            <el-option
                                                v-for="user in users"
                                                :key="user.id"
                                                :label="user.realName"
                                                :value="String(user.id)"
                                            />
                                        </el-select>
                                    </el-form-item>
                                </template>
                                
                                <template v-if="selectedElement.type === 'bpmn:ExclusiveGateway'">
                                    <el-divider border-style="dashed">网关配置</el-divider>
                                    <el-form-item label="网关名称">
                                        <el-input v-model="nodeConfig.name" @input="updateNodeName" placeholder="如：审批结果" />
                                    </el-form-item>
                                </template>
                                
                                <template v-if="selectedElement.type === 'bpmn:SequenceFlow'">
                                    <el-divider border-style="dashed">连线配置</el-divider>
                                    <el-form-item label="连线名称">
                                        <el-input v-model="nodeConfig.name" @input="updateNodeName" placeholder="如：同意、拒绝" />
                                    </el-form-item>
                                    <el-form-item label="条件表达式">
                                        <el-input 
                                            v-model="nodeConfig.conditionExpression" 
                                            @input="updateConditionExpression"
                                            placeholder="如：${approved == true}"
                                        />
                                        <template #append>
                                            <el-button @click="insertConditionTemplate('approved', 'true')">同意</el-button>
                                            <el-button @click="insertConditionTemplate('approved', 'false')">拒绝</el-button>
                                        </template>
                                    </el-form-item>
                                </template>
                                
                                <div class="mt-6">
                                    <el-button type="primary" @click="saveNodeConfig" class="w-full">
                                        保存节点配置
                                    </el-button>
                                </div>
                            </el-form>
                        </div>
                        <div v-else class="empty-content">
                            <el-icon class="text-5xl mb-4"><Pointer /></el-icon>
                            <p>点击画布上的"用户任务"、"连线"节点进行配置</p>
                        </div>
                    </el-tab-pane>
                    <el-tab-pane label="流程配置" name="process">
                        <div class="config-content">
                            <div class="config-header">
                                <el-icon class="mr-2"><Setting /></el-icon>
                                <span>流程模板配置</span>
                            </div>
                            <el-form :model="templateConfig" label-position="top" size="default">
                                <el-form-item label="流程名称" required>
                                    <el-input v-model="templateConfig.name" placeholder="请输入流程名称" />
                                </el-form-item>
                                <el-form-item label="流程标识" required>
                                    <el-input v-model="templateConfig.processKey" placeholder="请输入流程标识" />
                                </el-form-item>
                                <el-form-item label="流程描述">
                                    <el-input
                                        v-model="templateConfig.description"
                                        type="textarea"
                                        :rows="4"
                                        placeholder="请输入流程描述"
                                    />
                                </el-form-item>
                                <el-form-item label="允许发起角色">
                                    <el-select
                                        v-model="templateConfig.allowedRoles"
                                        class="w-full"
                                        multiple
                                        placeholder="留空则全员可发起"
                                        clearable
                                    >
                                        <el-option
                                            v-for="group in groups"
                                            :key="group.id"
                                            :label="group.name"
                                            :value="group.id"
                                        />
                                    </el-select>
                                </el-form-item>
                                <el-form-item label="印章分类">
                                    <el-select
                                        v-model="templateConfig.sealCategory"
                                        class="w-full"
                                        placeholder="请选择印章分类"
                                        clearable
                                    >
                                        <el-option label="院章" :value="1" />
                                        <el-option label="党章" :value="2" />
                                    </el-select>
                                </el-form-item>
                            </el-form>
                        </div>
                    </el-tab-pane>
                </el-tabs>
            </div>
        </div>
    </div>

    <el-dialog
        v-model="xmlDialogVisible"
        title="流程 XML"
        width="80%"
        top="5vh"
    >
        <el-input
            v-model="currentXml"
            type="textarea"
            :rows="20"
            readonly
            class="xml-textarea"
        />
        <template #footer>
            <el-button @click="xmlDialogVisible = false">关闭</el-button>
            <el-button type="primary" @click="copyXml">复制</el-button>
        </template>
    </el-dialog>

    <input
        ref="fileInput"
        type="file"
        accept=".bpmn,.xml"
        style="display: none"
        @change="handleFileChange"
    />
</template>

<script setup>
import {ref, reactive, onMounted, onBeforeUnmount, watch} from 'vue';
import {ElMessage} from 'element-plus';
import {Setting, Pointer, ZoomIn, ZoomOut, Aim, Download, Picture, Check, View, Upload} from '@element-plus/icons-vue';
import BpmnModeler from 'bpmn-js/lib/Modeler';
import {getUserList} from '@/api/workflowTemplate.js';

import 'diagram-js/assets/diagram-js.css';
import 'bpmn-js/dist/assets/bpmn-font/css/bpmn.css';

const props = defineProps({
    xml: {
        type: String,
        default: ''
    },
    groups: {
        type: Array,
        default: () => []
    },
    isView: {
        type: Boolean,
        default: false
    },
    template: {
        type: Object,
        default: () => ({})
    }
});

const emit = defineEmits(['save', 'cancel']);

const canvas = ref(null);
const fileInput = ref(null);
let modeler = null;

const selectedElement = ref(null);
const users = ref([]);
const nodeConfig = reactive({
    id: '',
    name: '',
    roleId: null,
    userId: null,
    conditionExpression: ''
});

const xmlDialogVisible = ref(false);
const currentXml = ref('');
const activeTab = ref('node');

const templateConfig = reactive({
    name: '',
    processKey: '',
    description: '',
    allowedRoles: [],
    sealCategory: null
});

watch(() => props.template, (newTemplate) => {
    if (newTemplate) {
        templateConfig.name = newTemplate.name || '';
        templateConfig.processKey = newTemplate.processKey || '';
        templateConfig.description = newTemplate.description || '';
        templateConfig.allowedRoles = newTemplate.allowedRoles || [];
        templateConfig.sealCategory = newTemplate.sealCategory || null;
    }
}, {immediate: true});

const initModeler = async () => {
    if (!canvas.value) return;

    modeler = new BpmnModeler({
        container: canvas.value,
        keyboard: {
            bindTo: window
        }
    });

    const eventBus = modeler.get('eventBus');
    eventBus.on('element.click', (event) => {
        handleElementClick(event.element);
    });

    eventBus.on('selection.changed', (event) => {
        if (event.newSelection && event.newSelection.length > 0) {
            handleElementClick(event.newSelection[0]);
        } else {
            selectedElement.value = null;
        }
    });

    const keyboard = modeler.get('keyboard');
    keyboard.addListener((context) => {
        const event = context.keyEvent;
        if (event.ctrlKey && event.key === 'c') {
            event.preventDefault();
            ElMessage.success('已复制选中的元素');
        }
        if (event.ctrlKey && event.key === 'v') {
            event.preventDefault();
            ElMessage.success('已粘贴元素');
        }
    });

    try {
        const xml = props.xml || getDefaultXml();
        await modeler.importXML(xml);
        modeler.get('canvas').zoom('fit-viewport');
    } catch (err) {
        console.error('Failed to import BPMN:', err);
        ElMessage.error('加载流程图失败');
    }
};

const handleElementClick = async (element) => {
    if (element.type === 'bpmn:UserTask' || element.type === 'bpmn:ServiceTask') {
        const businessObject = element.businessObject;
        
        selectedElement.value = {
            id: element.id,
            name: businessObject.name || element.id,
            type: element.type,
            businessObject
        };

        nodeConfig.id = element.id;
        nodeConfig.name = businessObject.name || '';
        nodeConfig.roleId = businessObject.candidateGroups ? String(businessObject.candidateGroups) : null;
        nodeConfig.userId = businessObject.assignee ? String(businessObject.assignee) : null;
        nodeConfig.conditionExpression = '';
        
        if (nodeConfig.roleId) {
            try {
                const res = await getUserList(nodeConfig.roleId);
                if (res.status === 200) {
                    users.value = res.data || [];
                }
            } catch (err) {
                console.error('获取用户列表失败', err);
                users.value = [];
            }
        } else {
            users.value = [];
        }
    } else if (element.type === 'bpmn:SequenceFlow') {
        const businessObject = element.businessObject;
        
        selectedElement.value = {
            id: element.id,
            name: businessObject.name || element.id,
            type: element.type,
            businessObject
        };

        nodeConfig.id = element.id;
        nodeConfig.name = businessObject.name || '';
        nodeConfig.conditionExpression = businessObject.conditionExpression?.body || '';
        nodeConfig.roleId = null;
        nodeConfig.userId = null;
    } else if (element.type === 'bpmn:ExclusiveGateway') {
        const businessObject = element.businessObject;
        
        selectedElement.value = {
            id: element.id,
            name: businessObject.name || element.id,
            type: element.type,
            businessObject
        };

        nodeConfig.id = element.id;
        nodeConfig.name = businessObject.name || '';
        nodeConfig.roleId = null;
        nodeConfig.userId = null;
        nodeConfig.conditionExpression = '';
    } else {
        selectedElement.value = null;
    }
};

const updateNodeName = () => {
    if (!selectedElement.value || !modeler) return;
    const modeling = modeler.get('modeling');
    const elementRegistry = modeler.get('elementRegistry');
    const element = elementRegistry.get(selectedElement.value.id);
    if (element) {
        modeling.updateProperties(element, {name: nodeConfig.name});
        selectedElement.value.name = nodeConfig.name;
    }
};

const updateNodeId = () => {
    if (!selectedElement.value || !modeler || !nodeConfig.id) return;
    const modeling = modeler.get('modeling');
    const elementRegistry = modeler.get('elementRegistry');
    const element = elementRegistry.get(selectedElement.value.id);
    if (element) {
        modeling.updateProperties(element, {id: nodeConfig.id});
        selectedElement.value.id = nodeConfig.id;
    }
};

const handleRoleChange = async (roleId) => {
    if (!selectedElement.value || !modeler) return;
    const modeling = modeler.get('modeling');
    const elementRegistry = modeler.get('elementRegistry');
    const element = elementRegistry.get(selectedElement.value.id);
    if (element) {
        modeling.updateProperties(element, {candidateGroups: roleId});
    }
    
    if (roleId) {
        try {
            const res = await getUserList(roleId);
            if (res.status === 200) {
                users.value = res.data || [];
            }
        } catch (err) {
            console.error('获取用户列表失败', err);
            users.value = [];
        }
    } else {
        users.value = [];
    }
};

const handleUserChange = (userId) => {
    if (!selectedElement.value || !modeler) return;
    const modeling = modeler.get('modeling');
    const elementRegistry = modeler.get('elementRegistry');
    const element = elementRegistry.get(selectedElement.value.id);
    if (element) {
        modeling.updateProperties(element, {assignee: userId});
    }
};

const saveNodeConfig = () => {
    if (selectedElement.value.type === 'bpmn:UserTask' || selectedElement.value.type === 'bpmn:ServiceTask') {
        if (!nodeConfig.roleId) {
            ElMessage.warning('请配置审批角色');
            return;
        }
        ElMessage.success('节点配置已保存');
    } else if (selectedElement.value.type === 'bpmn:SequenceFlow') {
        if (!nodeConfig.name) {
            ElMessage.warning('请配置连线名称');
            return;
        }
        ElMessage.success('连线配置已保存');
    }
};

const updateConditionExpression = () => {
    if (!selectedElement.value || !modeler) return;
    const modeling = modeler.get('modeling');
    const moddle = modeler.get('moddle');
    const elementRegistry = modeler.get('elementRegistry');
    const element = elementRegistry.get(selectedElement.value.id);
    if (element) {
        const conditionExpression = moddle.create('bpmn:FormalExpression', {
            body: nodeConfig.conditionExpression
        });
        modeling.updateProperties(element, {
            conditionExpression: conditionExpression
        });
    }
};

const insertConditionTemplate = (variable, value) => {
    nodeConfig.conditionExpression = `\${${variable} == ${value}}`;
    updateConditionExpression();
};

const getDefaultXml = () => {
    return `<?xml version="1.0" encoding="UTF-8"?>
<definitions xmlns="http://www.omg.org/spec/BPMN/20100524/MODEL"
             xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
             xmlns:flowable="http://flowable.org/bpmn"
             xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI"
             xmlns:omgdc="http://www.omg.org/spec/DD/20100524/DC"
             xmlns:omgdi="http://www.omg.org/spec/DD/20100524/DI"
             typeLanguage="http://www.w3.org/2001/XMLSchema"
             expressionLanguage="http://www.w3.org/1999/XPath"
             targetNamespace="http://www.flowable.org/processdef">
  <process id="Process_Default" name="默认流程" isExecutable="true">
    <startEvent id="StartEvent_1" name="开始" />
    <userTask id="UserTask_1" name="部门审批" />
    <sequenceFlow id="Flow_1" sourceRef="StartEvent_1" targetRef="UserTask_1" />
    <userTask id="UserTask_2" name="总经理审批" />
    <sequenceFlow id="Flow_2" sourceRef="UserTask_1" targetRef="UserTask_2" />
    <endEvent id="EndEvent_1" name="结束" />
    <sequenceFlow id="Flow_3" sourceRef="UserTask_2" targetRef="EndEvent_1" />
  </process>
  <bpmndi:BPMNDiagram id="BPMNDiagram_1">
    <bpmndi:BPMNPlane id="BPMNPlane_1" bpmnElement="Process_Default">
      <bpmndi:BPMNShape id="_BPMNShape_StartEvent_2" bpmnElement="StartEvent_1">
        <omgdc:Bounds x="180" y="160" width="36" height="36" />
        <bpmndi:BPMNLabel>
          <omgdc:Bounds x="189" y="203" width="22" height="14" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="_BPMNShape_UserTask_1" bpmnElement="UserTask_1">
        <omgdc:Bounds x="280" y="138" width="100" height="80" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="_BPMNShape_UserTask_2" bpmnElement="UserTask_2">
        <omgdc:Bounds x="440" y="138" width="100" height="80" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="_BPMNShape_EndEvent_1" bpmnElement="EndEvent_1">
        <omgdc:Bounds x="600" y="160" width="36" height="36" />
        <bpmndi:BPMNLabel>
          <omgdc:Bounds x="609" y="203" width="22" height="14" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="BPMNEdge_Flow_1" bpmnElement="Flow_1">
        <omgdi:waypoint x="216" y="178" />
        <omgdi:waypoint x="280" y="178" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="BPMNEdge_Flow_2" bpmnElement="Flow_2">
        <omgdi:waypoint x="380" y="178" />
        <omgdi:waypoint x="440" y="178" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="BPMNEdge_Flow_3" bpmnElement="Flow_3">
        <omgdi:waypoint x="540" y="178" />
        <omgdi:waypoint x="600" y="178" />
      </bpmndi:BPMNEdge>
    </bpmndi:BPMNPlane>
  </bpmndi:BPMNDiagram>
</definitions>`;
};

const zoomIn = () => {
    if (modeler) {
        modeler.get('canvas').zoom(modeler.get('canvas').zoom() + 0.1);
    }
};

const zoomOut = () => {
    if (modeler) {
        modeler.get('canvas').zoom(modeler.get('canvas').zoom() - 0.1);
    }
};

const fitViewport = () => {
    if (modeler) {
        modeler.get('canvas').zoom('fit-viewport');
    }
};

const downloadXml = async () => {
    if (!modeler) return;
    try {
        const {xml} = await modeler.saveXML({format: true});
        const blob = new Blob([xml], {type: 'application/bpmn20-xml;charset=utf-8'});
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'diagram.bpmn';
        link.click();
        URL.revokeObjectURL(url);
    } catch (err) {
        ElMessage.error('导出 XML 失败');
    }
};

const downloadSvg = async () => {
    if (!modeler) return;
    try {
        const {svg} = await modeler.saveSVG();
        const blob = new Blob([svg], {type: 'image/svg+xml;charset=utf-8'});
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'diagram.svg';
        link.click();
        URL.revokeObjectURL(url);
    } catch (err) {
        ElMessage.error('导出 SVG 失败');
    }
};

const handleSave = async () => {
    if (!modeler) return;
    try {
        let {xml} = await modeler.saveXML({format: true});
        const {svg} = await modeler.saveSVG();
        const elementRegistry = modeler.get('elementRegistry');
        const rootElements = elementRegistry.filter(element => element.type === 'bpmn:Process');
        const rootElement = rootElements[0];
        
        const process = {
            id: rootElement?.id || 'Process_Default',
            name: rootElement?.businessObject?.name || rootElement?.id || '默认流程'
        };

        xml = xml.replace(/\scandidateGroups="/g, ' flowable:candidateGroups="');
        xml = xml.replace(/\sassignee="/g, ' flowable:assignee="');

        if (templateConfig.processKey) {
            const processIdRegex = /<process[^>]*\sid="([^"]+)"/;
            xml = xml.replace(processIdRegex, (match, currentId) => {
                return match.replace(currentId, templateConfig.processKey);
            });
        }

        if (templateConfig.name) {
            const processNameRegex = /<process[^>]*\sname="([^"]+)"/;
            xml = xml.replace(processNameRegex, (match, currentName) => {
                return match.replace(currentName, templateConfig.name);
            });
        }

        emit('save', {
            process,
            xml,
            svg,
            template: {...templateConfig}
        });
    } catch (err) {
        ElMessage.error('保存失败');
    }
};

const handleCancel = () => {
    emit('cancel');
};

const handleViewXml = async () => {
    if (!modeler) return;
    try {
        const {xml} = await modeler.saveXML({format: true});
        let formattedXml = xml;
        formattedXml = formattedXml.replace(/\scandidateGroups="/g, ' flowable:candidateGroups="');
        formattedXml = formattedXml.replace(/\sassignee="/g, ' flowable:assignee="');
        currentXml.value = formattedXml;
        xmlDialogVisible.value = true;
    } catch (err) {
        ElMessage.error('获取 XML 失败');
    }
};

const copyXml = () => {
    navigator.clipboard.writeText(currentXml.value).then(() => {
        ElMessage.success('已复制到剪贴板');
    }).catch(() => {
        ElMessage.error('复制失败');
    });
};

const handleImportBpmn = () => {
    fileInput.value.click();
};

const handleFileChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (e) => {
        const xml = e.target.result;
        try {
            await modeler.importXML(xml);
            modeler.get('canvas').zoom('fit-viewport');
            ElMessage.success('导入成功');
        } catch (err) {
            console.error('Failed to import BPMN:', err);
            ElMessage.error('导入失败，请检查文件格式');
        }
    };
    reader.onerror = () => {
        ElMessage.error('读取文件失败');
    };
    reader.readAsText(file);

    event.target.value = '';
};

watch(() => props.xml, (newXml) => {
    if (modeler && newXml) {
        modeler.importXML(newXml).catch(err => {
            console.error('Failed to import BPMN:', err);
        });
    }
});

onMounted(() => {
    initModeler();
});


onBeforeUnmount(() => {
    if (modeler) {
        modeler.destroy();
        modeler = null;
    }
});
</script>

<style scoped>
.bpmn-modeler-container {
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100%;
    overflow: hidden;
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
}

.toolbar {
    display: flex;
    align-items: center;
    padding: 12px 16px;
    background: #fff;
    border-bottom: 1px solid #e5e7eb;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
    flex-shrink: 0;
    height: 56px;
}

.toolbar :deep(.el-button) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
}

.toolbar :deep(.el-button .el-icon) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
}

.content-wrapper {
    display: flex;
    flex: 1;
    overflow: hidden;
    width: 100%;
}

.canvas-container {
    flex: 1;
    overflow: hidden;
    position: relative;
    background: #f9fafb;
}

.canvas {
    width: 100%;
    height: 100%;
}

.canvas :deep(.bjs-powered-by) {
    display: none !important;
}

.canvas :deep(.djs-palette) {
    display: block !important;
    position: absolute;
    left: 20px;
    top: 20px;
    z-index: 10;
    width: 50px;
}

.canvas :deep(.djs-palette .entry) {
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    border-radius: 4px;
    transition: all 0.2s;
}

.canvas :deep(.djs-palette .entry:hover) {
    background-color: #e0e7ff;
}

.canvas :deep(.djs-palette .entry svg) {
    width: 32px;
    height: 32px;
}

.config-container {
    width: 320px;
    background: #fff;
    border-left: 1px solid #e5e7eb;
    overflow-y: auto;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
}

.config-tabs {
    display: flex;
    flex-direction: column;
    height: 100%;
}

.config-tabs :deep(.el-tabs__header) {
    flex-shrink: 0;
    margin: 0;
    padding: 0 16px;
    background: #f9fafb;
    border-bottom: 1px solid #e5e7eb;
}

.config-tabs :deep(.el-tabs__nav-wrap::after) {
    display: none;
}

.config-tabs :deep(.el-tabs__content) {
    flex: 1;
    overflow-y: auto;
    padding: 0;
}

.config-tabs :deep(.el-tab-pane) {
    height: 100%;
}

.config-content {
    padding: 16px;
}

.config-header {
    display: flex;
    align-items: center;
    font-size: 16px;
    font-weight: bold;
    color: #6366f1;
    padding: 12px;
    background: linear-gradient(90deg, #f5f3ff 0%, transparent 100%);
    border-left: 4px solid #6366f1;
    margin-bottom: 20px;
}

.empty-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
    color: #9ca3af;
    text-align: center;
    padding: 40px 20px;
}

.empty-content .el-icon {
    color: #d1d5db;
}

.xml-textarea :deep(.el-textarea__inner) {
    font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
    font-size: 12px;
    line-height: 1.5;
    color: #1f2937;
    background-color: #f9fafb;
}
</style>
