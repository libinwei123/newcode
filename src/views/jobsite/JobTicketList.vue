<template>
  <div class="job-ticket-container">
    <div class="header">
      <h1>作业票管理系统</h1>
      <div class="actions">
        <el-button type="primary" @click="createDialogVisible = true">
          <el-icon>
            <Plus/>
          </el-icon>
          新建作业票
        </el-button>
      </div>
    </div>

    <el-card class="filter-card">
      <el-form :inline="true" :model="filterForm">
        <el-form-item label="作业类型">
          <el-select v-model="filterForm.ticket_type" placeholder="全部类型" clearable style="width:15vh">
            <el-option
                v-for="type in ticketTypes"
                :key="type.id"
                :label="type.name"
                :value="type.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="filterForm.status" placeholder="全部状态" clearable style="width:15vh">
            <el-option label="草稿" value="draft"/>
            <el-option label="已提交" value="submitted"/>
            <el-option label="已批准" value="approved"/>
            <el-option label="进行中" value="in_progress"/>
            <el-option label="已完成" value="completed"/>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="loadTickets">查询</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-table :data="tickets" style="width: 100%" v-loading="loading" stripe>
      <el-table-column label="序号" width="60">
        <template #default="{ $index }">{{ $index + 1 }}</template>
      </el-table-column>
      <el-table-column prop="ticket_number" label="票号"/>
      <el-table-column prop="title" label="标题"/>
      <el-table-column prop="ticket_type.name" label="类型"/>
      <el-table-column prop="work_location.name" label="区域"/>
      <el-table-column prop="applicant.realname" label="申请人"/>
      <el-table-column prop="work_leader.realname" label="负责人"/>
      <el-table-column label="计划时间">
        <template #default="{row}">
          <div>{{ formatDate(row.planned_start) }}</div>
          <div>至 {{ formatDate(row.planned_end) }}</div>
        </template>
      </el-table-column>
      <!--      <el-table-column prop="status" label="状态">-->
      <!--        <template #default="{row}">-->
      <!--          <el-tag :type="statusTagType(row.status)" effect="dark">-->
      <!--            {{ row.status_display }}-->
      <!--          </el-tag>-->
      <!--        </template>-->
      <!--      </el-table-column>-->
      <el-table-column label="状态" width="120">
        <template #default="{ row }">
          <el-tag
              :type="getStatusType(row.status)"
              :icon="getStatusIcon(row.status)"
              effect="dark"
              class="status-tag"
              round
          >
            {{ getStatusLabel(row.status) }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="150" fixed="right">
        <template #default="{row}">
          <el-button size="small" @click="viewTicket(row)">详情</el-button>
          <el-button
              size="small"
              type="danger"
              v-if="row.status === 'draft'"
              @click="deleteTicket(row.id)"
          >删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-pagination
        class="pagination"
        v-model:current-page="pagination.current"
        v-model:page-size="pagination.size"
        :total="pagination.total"
        layout="total, sizes, prev, pager, next, jumper"
        @current-change="loadTickets"
        @size-change="loadTickets"
    />

    <!-- 新建对话框 -->
    <CreateDialog
        v-model="createDialogVisible"
        @created="handleCreated"
        :ticket-types="ticketTypes"
    />
  </div>
</template>

<script setup>
import {CircleClose, Clock, Edit, Loading, SuccessFilled, SwitchButton, Unlock, Warning} from '@element-plus/icons-vue'
import jobtickeapi from "@/api/jobtickeapi.js";
import {ref, onMounted, computed} from 'vue'
import {dayjs, ElMessage, ElMessageBox} from 'element-plus'
// import axios from '@/axios'
// import CreateDialog from '@/components/CreateDialog.vue'
// import { formatDate } from '@/utils/date'
import CreateDialog from '@/views/jobsite/CreateDialog.vue'
// 状态配置对象
const statusConfig = {
  draft: {
    label: '编辑中',
    icon: Edit,
    type: 'info',
    color: '#909399'
  },
  submitted: {
    label: '审批中',
    icon: Loading,
    type: 'warning',
    color: '#e6a23c'
  },
  approved: {
    label: '已批准',
    icon: SuccessFilled,
    type: 'success',
    color: '#67c23a'
  },
  rejected: {
    label: '已拒绝',
    icon: CircleClose,
    type: 'danger',
    color: '#f56c6c'
  },
  in_progress: {
    label: '进行中',
    icon: Loading,
    type: 'primary',
    color: '#409eff'
  },
  completed: {
    label: '已完成',
    icon: SuccessFilled,
    type: 'success',
    color: '#67c23a'
  },
  closed: {
    label: '已关闭',
    icon: Unlock,
    type: 'info',
    color: '#909399'
  },
  cancelled: {
    label: '已取消',
    icon: SwitchButton,
    type: 'danger',
    color: '#f56c6c'
  }
}

// 获取状态标签
const getStatusLabel = (status) => {
  return statusConfig[status]?.label || status
}

// 获取状态类型（对应el-tag的type属性）
const getStatusType = (status) => {
  return statusConfig[status]?.type || ''
}

// 获取状态图标
const getStatusIcon = (status) => {
  return statusConfig[status]?.icon || null
}

// 获取状态颜色（可用于其他场景）
const getStatusColor = (status) => {
  return statusConfig[status]?.color || '#909399'
}
const formatDate = (dateString) => {
  if (!dateString) return '';

  // 使用 dayjs 格式化日期
  return dayjs(dateString).format('YYYY-MM-DD HH:mm');

  // 或者使用原生 Date 对象（不推荐，时区处理复杂）
  /*
  const date = new Date(dateString);
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).replace(/\//g, '-');
  */
};
// 数据
const tickets = ref([])
const loading = ref(false)
const createDialogVisible = ref(false)
const ticketTypes = ref([])

// 筛选表单
const filterForm = ref({
  ticket_type: null,
  status: null
})

// 分页
const pagination = ref({
  current: 1,
  size: 10,
  total: 0
})

// 状态标签类型
const statusTagType = (status) => {
  const map = {
    draft: '',
    submitted: 'info',
    approved: 'success',
    rejected: 'danger',
    in_progress: 'warning',
    completed: 'success',
    closed: 'info',
    cancelled: 'danger'
  }
  return map[status] || ''
}

// 加载作业票
const loadTickets = async () => {
  try {
    loading.value = true
    const params = {
      page: pagination.value.current,
      page_size: pagination.value.size,
      ...filterForm.value
    }
    const response = await jobtickeapi.jobsitelist(params)
    // console.log(response)
    tickets.value = response.results
    pagination.value.total = response.count
  } catch (error) {
    ElMessage.error('加载作业票失败: ' + error.message)
  } finally {
    loading.value = false
  }
}

// 加载作业类型
const loadTicketTypes = async () => {
  try {
    // console.log("cll")
    const response = await jobtickeapi.jobtype()
    // console.log(response.results)
    ticketTypes.value = response.results
    // console.log(ticketTypes.value)
  } catch (error) {
    ElMessage.error('加载作业类型失败')
    // console.log(error)
  }
}

// 查看票证详情
const viewTicket = (ticket) => {
  // 根据不同类型跳转到不同详情页
  const routeName = {
    '动火作业': 'HotWorkDetail',
    '高处作业': 'HeightWorkDetail',
    '有限空间': 'ConfinedSpaceDetail'
  }[ticket.ticket_type.name] || 'TicketDetail'

  router.push({
    name: routeName,
    params: {id: ticket.id}
  })
}

// 删除票证
const deleteTicket = async (id) => {
  try {
    await ElMessageBox.confirm('确定删除此作业票?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })

    await axios.delete(`/api/job-tickets/${id}/`)
    ElMessage.success('删除成功')
    loadTickets()
  } catch (error) {
    // 取消删除时不提示
  }
}

// 处理创建成功
const handleCreated = () => {
  loadTickets()
  createDialogVisible.value = false
}

// 初始化加载
onMounted(() => {
  loadTicketTypes()
  loadTickets()
})
</script>

<style scoped>
.job-ticket-container {
  padding: 20px;
  //max-width: 1600px;
  margin: 0 auto;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.filter-card {
  margin-bottom: 20px;
}

.pagination {
  margin-top: 20px;
  justify-content: flex-end;
}
</style>