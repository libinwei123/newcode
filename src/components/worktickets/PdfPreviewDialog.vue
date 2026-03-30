<!--<template>-->
<!--  <el-dialog-->
<!--      v-model="visible"-->
<!--      :title="title"-->
<!--      width="80%"-->
<!--      top="5vh"-->
<!--      destroy-on-close-->
<!--      @closed="handleClosed"-->
<!--  >-->
<!--    <div v-loading="loading" style="height: 70vh">-->
<!--      <iframe-->
<!--          v-if="pdfUrl"-->
<!--          :src="pdfUrl"-->
<!--          frameborder="0"-->
<!--          style="width: 100%; height: 100%"-->
<!--      ></iframe>-->
<!--      <div v-else class="empty-pdf">-->
<!--        <el-icon :size="50" color="#909399">-->
<!--          <Document/>-->
<!--        </el-icon>-->
<!--        <p>未加载PDF文件</p>-->
<!--      </div>-->
<!--    </div>-->

<!--    <el-divider/>-->

<!--    <div class="flex flex-col items-start gap-4">-->
<!--      <el-segmented v-model="value" :options="options" size="default"/>-->
<!--    </div>-->

<!--    <template #footer>-->
<!--      <el-button @click="visible = false">关闭</el-button>-->
<!--      <el-button type="primary" @click="downloadPdf">下载PDF</el-button>-->
<!--    </template>-->
<!--  </el-dialog>-->
<!--</template>-->

<!--<script setup>-->
<!--import {ref, computed, watch} from 'vue';-->
<!--import {Document} from '@element-plus/icons-vue';-->
<!--import jobticketmanagementapi from '@/api/jobticketmanagementapi.js';-->

<!--const options = ['流转意见', '流程图', '流程状态']-->
<!--const value = ref('流转意见')-->

<!--const props = defineProps({-->
<!--  modelValue: Boolean, // 控制弹窗显示-->
<!--  ticket: Object,      // 当前作业票对象-->
<!--});-->

<!--const emit = defineEmits(['update:modelValue']);-->

<!--const visible = ref(false);-->
<!--const loading = ref(false);-->
<!--const pdfUrl = ref('');-->

<!--// 标题-->
<!--const title = computed(() => {-->
<!--  return props.ticket ? `作业票详情 - ${props.ticket.ticket_number}` : '作业票详情';-->
<!--});-->

<!--// 监听props.modelValue变化-->
<!--watch(() => props.modelValue, (val) => {-->
<!--  visible.value = val;-->
<!--  if (val) {-->
<!--    loadPdf();-->
<!--  }-->
<!--});-->

<!--// 监听visible变化，同步到父组件-->
<!--watch(visible, (val) => {-->
<!--  emit('update:modelValue', val);-->
<!--});-->

<!--// 加载PDF-->
<!--const loadPdf = async () => {-->
<!--  if (!props.ticket) return;-->

<!--  try {-->
<!--    loading.value = true;-->
<!--    const response = await jobticketmanagementapi.getTicketPdf(props.ticket.ticket_number);-->

<!--    if (response) {-->
<!--      const blob = new Blob([response], {type: 'application/pdf'});-->
<!--      const url = URL.createObjectURL(blob);-->
<!--      pdfUrl.value = url;-->
<!--    } else {-->
<!--      pdfUrl.value = '';-->
<!--    }-->
<!--  } catch (error) {-->
<!--    console.error('加载PDF失败:', error);-->
<!--    pdfUrl.value = '';-->
<!--  } finally {-->
<!--    loading.value = false;-->
<!--  }-->
<!--};-->

<!--// 下载PDF-->
<!--const downloadPdf = () => {-->
<!--  if (!pdfUrl.value || !props.ticket) return;-->

<!--  const link = document.createElement('a');-->
<!--  link.href = pdfUrl.value;-->
<!--  link.download = `${props.ticket.ticket_number}.pdf`;-->
<!--  document.body.appendChild(link);-->
<!--  link.click();-->
<!--  document.body.removeChild(link);-->
<!--};-->

<!--// 弹窗关闭时清理URL-->
<!--const handleClosed = () => {-->
<!--  if (pdfUrl.value) {-->
<!--    URL.revokeObjectURL(pdfUrl.value);-->
<!--    pdfUrl.value = '';-->
<!--  }-->
<!--};-->
<!--</script>-->

<!--<style scoped>-->
<!--.empty-pdf {-->
<!--  display: flex;-->
<!--  flex-direction: column;-->
<!--  align-items: center;-->
<!--  justify-content: center;-->
<!--  height: 100%;-->
<!--  color: #909399;-->
<!--  font-size: 16px;-->
<!--}-->

<!--.empty-pdf p {-->
<!--  margin-top: 10px;-->
<!--}-->
<!--</style>-->
<template>
  <el-dialog
      v-model="visible"
      :title="title"
      width="80%"
      top="5vh"
      destroy-on-close
      @closed="handleClosed"
  >
    <div v-loading="loading" style="height: 70vh">
      <iframe
          v-if="pdfUrl"
          :src="pdfUrl"
          frameborder="0"
          style="width: 100%; height: 100%"
      ></iframe>
      <div v-else class="empty-pdf">
        <el-icon :size="50" color="#909399">
          <Document/>
        </el-icon>
        <p>未加载PDF文件</p>
      </div>
    </div>

    <el-divider/>

    <div class="flex flex-col items-start gap-4">
      <el-segmented v-model="activeView" :options="viewOptions" size="default"/>
    </div>

    <!-- 视图切换区域 -->
    <div class="view-container">
      <FlowCommentsView v-if="activeView === '流转意见'" :ticket="ticket"/>
      <FlowDiagramView v-else-if="activeView === '流程图'" :ticket="ticket"/>
      <FlowStatusView v-else-if="activeView === '流程状态'" :ticket="ticket"/>
    </div>

    <template #footer>
      <el-button @click="visible = false">关闭</el-button>
      <el-button type="primary" @click="downloadPdf">下载PDF</el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import {ref, computed, watch, onMounted} from 'vue';
import {Document} from '@element-plus/icons-vue';
import jobticketmanagementapi from '@/api/jobticketmanagementapi.js';

// 导入视图组件
import FlowCommentsView from '@/components/worktickets/details/FlowComments.vue';
import FlowDiagramView from '@/components/worktickets/details/FlowDiagram.vue'
import FlowStatusView from '@/components/worktickets/details/FlowStatus.vue'
// import FlowDiagramView from '@/components/worktickets/details/FlowDiagram.vue.vue';
// import FlowStatusView from '@/components/worktickets/details/FlowStatusView.vue';

// 使用常量定义选项，避免响应式问题
const viewOptions = ['流转意见', '流程图', '流程状态'];
const activeView = ref(viewOptions[0]); // 默认显示第一个视图

const props = defineProps({
  modelValue: Boolean, // 控制弹窗显示
  ticket: Object,      // 当前作业票对象
});

const emit = defineEmits(['update:modelValue']);

const visible = ref(false);
const loading = ref(false);
const pdfUrl = ref('');

// 确保在组件挂载时初始化值
onMounted(() => {
  if (!activeView.value) {
    activeView.value = viewOptions[0];
  }
});

// 标题
const title = computed(() => {
  return props.ticket ? `作业票详情 - ${props.ticket.ticket_number}` : '作业票详情';
});

// 监听props.modelValue变化
watch(() => props.modelValue, (val) => {
  visible.value = val;
  if (val) {
    loadPdf();
    // 每次打开时重置视图
    activeView.value = viewOptions[0];
  }
});

// 监听visible变化，同步到父组件
watch(visible, (val) => {
  emit('update:modelValue', val);
});

// 加载PDF
const loadPdf = async () => {
  if (!props.ticket) return;

  try {
    loading.value = true;
    const response = await jobticketmanagementapi.getTicketPdf(props.ticket.ticket_number);

    if (response) {
      const blob = new Blob([response], {type: 'application/pdf'});
      const url = URL.createObjectURL(blob);
      pdfUrl.value = url;
    } else {
      pdfUrl.value = '';
    }
  } catch (error) {
    console.error('加载PDF失败:', error);
    pdfUrl.value = '';
  } finally {
    loading.value = false;
  }
};

// 下载PDF
const downloadPdf = () => {
  if (!pdfUrl.value || !props.ticket) return;

  const link = document.createElement('a');
  link.href = pdfUrl.value;
  link.download = `${props.ticket.ticket_number}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// 弹窗关闭时清理URL和重置视图
const handleClosed = () => {
  if (pdfUrl.value) {
    URL.revokeObjectURL(pdfUrl.value);
    pdfUrl.value = '';
  }
  activeView.value = viewOptions[0]; // 重置为默认视图
};
</script>

<style scoped>
.empty-pdf {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #909399;
  font-size: 16px;
}

.empty-pdf p {
  margin-top: 10px;
}

.view-container {
  margin-top: 20px;
  min-height: 300px;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  padding: 15px;
}
</style>