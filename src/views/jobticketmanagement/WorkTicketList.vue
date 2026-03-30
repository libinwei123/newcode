<template>
  <el-card class="main-container">
    <div class="action-bar">
      <el-button type="primary" @click="openCreateDialog">
        <el-icon>
          <Plus/>
        </el-icon>
        新建作业票
      </el-button>
      <div class="filter-group">
        <el-select v-model="filterType" placeholder="筛选作业类型" clearable style="width: 150px">
          <el-option
              v-for="type in workTypes"
              :key="type.value"
              :label="type.label"
              :value="type.value"
          />
        </el-select>
        <el-select v-model="filterStatus" placeholder="筛选状态" clearable style="width: 150px">
          <el-option
              v-for="status in statusOptions"
              :key="status.value"
              :label="status.label"
              :value="status.value"
          />
        </el-select>
      </div>
    </div>
  </el-card>

  <el-card class="table-container">
    <el-table
        :data="filteredTickets"
        style="width: 100%;text-align: center"
        v-loading="isLoading"
        stripe
        border
        height="calc(100vh - 300px)"
    >
      <!-- 表格列定义 -->
      <el-table-column label="序号" width="60" align="center">
        <template #default="{ $index }">{{ $index + 1 }}</template>
      </el-table-column>
      <el-table-column prop="ticket_number" label="票号" min-width="150"/>
      <el-table-column prop="project_name" label="单位工程" min-width="120"/>
      <el-table-column label="作业票类型" min-width="120">
        <template #default="scope">
          <el-tag :type="getTagType(scope.row.work_type.code)" effect="light">
            {{ getWorkTypeLabel(scope.row.work_type.code) }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="created_by.realname" label="创建人" width="100"/>
      <el-table-column prop="work_location.name" label="区域" width="100"/>
      <el-table-column label="创建时间" width="180">
        <template #default="scope">
          {{ formatDate(scope.row.created_at) }}
        </template>
      </el-table-column>
      <el-table-column label="计划时间" width="220">
        <template #default="{ row }">
          <div class="time-range">
            <el-icon>
              <Calendar/>
            </el-icon>
            <span>{{ formatDate(row.valid_from, 'MM-DD HH:mm') }}</span>
            <span>至</span>
            <span>{{ formatDate(row.valid_to, 'MM-DD HH:mm') }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="状态" width="120" align="center">
        <template #default="{ row }">
          <el-tag
              :type="getStatusTagType(row.status)"
              effect="dark"
              class="status-tag"
              round
          >
            {{ getStatusLabel(row.status) }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="200" fixed="right" align="center">
        <template #default="{ row }">
          <el-button size="small" type="success" v-if="row.status === 'draft'" @click="SubmitTicketApproval(row.id)">
            提交
          </el-button>
          <el-button size="small" @click="editTicket(row)" v-if="row.status === 'draft'">编辑</el-button>
          <el-button size="small" type="primary" @click="viewTicket(row)" v-else>详情</el-button>
          <el-button size="small" v-if="row.status === 'approved'">关闭作业票</el-button>
          <el-button
              size="small"
              type="danger"
              v-if="row.status === 'draft'"
              @click="deleteTicket(row)"
          >删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :total="totalTickets"
        layout="total, sizes, prev, pager, next, jumper"
        class="pagination"
    />
  </el-card>

  <!-- 新建对话框 -->
  <GenericWorkTicketDialog
      v-model="createDialogVisible"
      :initial-work-type="''"
      ref="createDialog"
      @success="handleTicketSuccess"
  />

  <!-- 编辑对话框 -->
  <GenericWorkTicketDialog
      v-model="editDialogVisible"
      :ticket-data="currentTicket"
      :work-type-code="selectedWorkTypeCode"
      ref="editDialog"
      @success="handleTicketSuccess"
  />

  <!-- PDF预览对话框 -->
  <PdfPreviewDialog
      v-model="pdfDialogVisible"
      :ticket="currentPdfTicket"
  />
</template>

<script setup>
import {ref, computed, onMounted} from 'vue';
import {Plus, Calendar} from '@element-plus/icons-vue';
import {ElMessage, ElMessageBox} from 'element-plus';
import jobticketmanagementapi from '@/api/jobticketmanagementapi.js';
import GenericWorkTicketDialog from '@/components/worktickets/GenericWorkTicketDialog.vue';
import PdfPreviewDialog from '@/components/worktickets/PdfPreviewDialog.vue';

// 常量定义
const WORK_TYPES = [
  {value: 'fire', label: '动火作业', color: 'danger'},
  {value: 'height', label: '高处作业', color: 'warning'},
  {value: 'lifting', label: '吊装作业', color: 'primary'},
  {value: 'excavation', label: '动土作业', color: 'success'},
  {value: 'confined', label: '有限空间作业', color: 'info'},
];

const STATUS_OPTIONS = [
  {value: 'draft', label: '编辑中', color: 'info'},
  {value: 'submitted', label: '审批中', color: 'primary'},
  {value: 'approved', label: '作业中', color: 'success'},
  {value: 'completed', label: '待关闭', color: "danger"},
  {value: 'closed', label: '已关闭', color: 'warning'},
  {value: 'cancelled', label: '已取消', color: 'warning'},
];

// 响应式数据
const dialogMode = ref(''); // 'create' 或 'edit'
const currentTicket = ref(null)
const tickets = ref([]);
const filterType = ref('');
const filterStatus = ref('');
const isLoading = ref(false);
const currentPage = ref(1);
const pageSize = ref(10);
const totalTickets = ref(0);
const createDialogVisible = ref(false);
const editDialogVisible = ref(false);
const workTypes = ref([]);
const statusOptions = ref(STATUS_OPTIONS);
const selectedWorkTypeCode = ref('');
const createDialog = ref(null);
const editDialog = ref(null);

// 新增响应式变量 - PDF 预览
const pdfDialogVisible = ref(false);
const currentPdfTicket = ref(null);

// 计算属性 - 筛选工单
const filteredTickets = computed(() => {
  return tickets.value.filter(ticket => {
    const typeMatch = filterType.value ? ticket.work_type?.id === filterType.value : true;
    const statusMatch = filterStatus.value ? ticket.status === filterStatus.value : true;
    return typeMatch && statusMatch;
  });
});

// 打开创建对话框
const openCreateDialog = () => {
  dialogMode.value = 'create';
  createDialogVisible.value = true;
};

// 成功后的回调
const handleTicketSuccess = (operationType) => {
  if (operationType === 'create') {
    ElMessage.success('作业票创建成功')
  } else {
    ElMessage.success('作业票更新成功')
  }
  fetchTickets();
}

// 提交作业票
const SubmitTicketApproval = async (id) => {
  await jobticketmanagementapi.SubmitTicketApproval(id);
  ElMessage.success('提交成功，开始审批')
  fetchTickets();
}

// 加载作业票数据
const fetchTickets = async () => {
  isLoading.value = true;
  try {
    const response = await jobticketmanagementapi.jobticketlist({
      type: filterType.value,
      status: filterStatus.value,
      page: currentPage.value,
      page_size: pageSize.value
    });

    if (response) {
      tickets.value = response || [];
      totalTickets.value = response.count || 0;
    }
  } catch (error) {
    handleError(error);
  } finally {
    isLoading.value = false;
  }
};

// 编辑作业票
const editTicket = (ticket) => {
  dialogMode.value = 'edit';
  currentTicket.value = JSON.parse(JSON.stringify(ticket));

  // 设置工作类型代码
  if (ticket.work_type) {
    selectedWorkTypeCode.value = ticket.work_type.code;
  } else {
    console.warn('编辑的作业票缺少work_type属性:', ticket);
  }

  editDialogVisible.value = true;
};

// 查看作业票详情
const viewTicket = (ticket) => {
  currentPdfTicket.value = ticket;
  pdfDialogVisible.value = true;
};

// 删除作业票
const deleteTicket = async (ticket) => {
  try {
    await ElMessageBox.confirm(
        `确定删除作业票 ${ticket.ticket_number} 吗？`,
        '删除确认',
        {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        }
    );

    const response = await jobticketmanagementapi.DeleteTicket(ticket.id);
    if (response) {
      ElMessage.success('作业票已删除');
      fetchTickets();
    }
  } catch (error) {
    if (error !== 'cancel') {
      handleError(error);
    }
  }
};

// 辅助方法
const getWorkTypeLabel = (typeId) => {
  return workTypes.value.find((t) => t.code === typeId)?.label || '未知';
};

const getStatusLabel = (status) => {
  return statusOptions.value.find((s) => s.value === status)?.label || '未知';
};

const getTagType = (typeId) => {
  const typeMap = {
    fire: 'danger',
    height: 'warning',
    lifting: 'primary',
    excavation: 'success',
    confined: 'info',
  };
  return typeMap[typeId] || '';
};

const getStatusTagType = (status) => {
  const statusMap = {
    draft: 'info',
    submitted: 'primary',
    approved: 'success',
    completed: "danger",
    closed: 'warning',
    cancelled: 'warning',
  };
  return statusMap[status] || '';
};

const formatDate = (dateStr, format = 'YYYY-MM-DD HH:mm') => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  const padZero = (num) => num.toString().padStart(2, '0');

  const replacements = {
    YYYY: date.getFullYear(),
    MM: padZero(date.getMonth() + 1),
    DD: padZero(date.getDate()),
    HH: padZero(date.getHours()),
    mm: padZero(date.getMinutes()),
    ss: padZero(date.getSeconds())
  };

  return format.replace(/YYYY|MM|DD|HH|mm|ss/g, match => replacements[match]);
};

// 错误处理
const handleError = (error) => {
  console.error('请求失败:', error);
  if (error.response) {
    const status = error.response.status;
    if (status === 400) {
      ElMessage.error('请求参数错误: ' + (error.response.data.message || '请检查表单'));
    } else if (status === 401) {
      ElMessage.error('登录已过期，请重新登录');
    } else if (status === 403) {
      ElMessage.error('您没有权限执行此操作');
    } else if (status >= 500) {
      ElMessage.error('服务器错误，请稍后再试');
    } else {
      ElMessage.error('请求失败: ' + (error.response.data.message || error.message));
    }
  } else if (error.request) {
    ElMessage.error('网络错误，请检查您的连接');
  } else {
    ElMessage.error(error.message || '请检查表单填写是否正确');
  }
};

onMounted(async () => {
  await fetchTickets();
  // 加载作业类型
  try {
    const response = await jobticketmanagementapi.GetTicketType();
    workTypes.value = response.map(type => ({
      value: type.id,
      label: type.name,
      code: type.code,
      color: getTagType(type.code)
    }));
  } catch (error) {
    handleError(error);
  }
});
</script>

<style scoped>
/* 样式保持不变 */
</style>