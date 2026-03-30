<template>
  <div class="detail-container" v-loading="loading">
    <div class="header">
      <h1>{{ ticket.title }}</h1>
      <el-tag :type="statusTagType(ticket.status)" size="large">
        {{ ticket.status_display }}
      </el-tag>
    </div>

    <el-card class="info-card">
      <div class="info-row">
        <div class="info-item">
          <label>票号:</label>
          <span>{{ ticket.ticket_number }}</span>
        </div>
        <div class="info-item">
          <label>类型:</label>
          <span>{{ ticket.ticket_type.name }}</span>
        </div>
        <div class="info-item">
          <label>区域:</label>
          <span>{{ ticket.work_location.name }}</span>
        </div>
      </div>

      <div class="info-row">
        <div class="info-item">
          <label>申请人:</label>
          <span>{{ ticket.applicant.full_name }}</span>
        </div>
        <div class="info-item">
          <label>申请时间:</label>
          <span>{{ formatDate(ticket.applicant_date) }}</span>
        </div>
        <div class="info-item">
          <label>负责人:</label>
          <span>{{ ticket.work_leader.full_name }}</span>
        </div>
      </div>

      <div class="info-row">
        <div class="info-item">
          <label>计划开始:</label>
          <span>{{ formatDate(ticket.planned_start) }}</span>
        </div>
        <div class="info-item">
          <label>计划结束:</label>
          <span>{{ formatDate(ticket.planned_end) }}</span>
        </div>
        <div class="info-item">
          <label>紧急联系人:</label>
          <span>{{ ticket.emergency_contact }}</span>
        </div>
      </div>
    </el-card>

    <el-card class="section-card">
      <template #header>
        <div class="card-header">
          <span>作业描述</span>
        </div>
      </template>
      <div class="description">{{ ticket.work_description }}</div>
    </el-card>

    <el-card class="section-card">
      <template #header>
        <div class="card-header">
          <span>动火作业信息</span>
        </div>
      </template>

      <div class="extension-info" v-if="extension">
        <el-row :gutter="20">
          <el-col :span="8">
            <div class="info-item">
              <label>动火级别:</label>
              <span>{{ formatHotWorkLevel(extension.hotwork_level) }}</span>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="info-item">
              <label>气体检测:</label>
              <span>{{ extension.gas_test_required ? '是' : '否' }}</span>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="info-item">
              <label>灭火器到位:</label>
              <span>{{ extension.fire_extinguishers ? '是' : '否' }}</span>
            </div>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="24">
            <div class="info-item">
              <label>监火人:</label>
              <span>{{ extension.fire_watch }}</span>
            </div>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="24">
            <div class="info-item">
              <label>防火措施:</label>
              <div class="info-content">{{ extension.fire_protection }}</div>
            </div>
          </el-col>
        </el-row>

        <el-row :gutter="20" v-if="extension.gas_test_required && extension.gas_test_result">
          <el-col :span="24">
            <div class="info-item">
              <label>气体检测结果:</label>
              <div class="info-content">{{ extension.gas_test_result }}</div>
            </div>
          </el-col>
        </el-row>
      </div>
      <div v-else class="no-data">
        无动火作业扩展信息
      </div>
    </el-card>

    <div class="actions">
      <el-button type="primary" @click="goBack">返回列表</el-button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import axios from '@/axios'
import { formatDate } from '@/utils/date'

const route = useRoute()
const router = useRouter()
const ticketId = route.params.id

const ticket = ref({})
const extension = ref(null)
const loading = ref(false)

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

// 格式化动火级别
const formatHotWorkLevel = (level) => {
  const map = {
    'special': '特级',
    'first': '一级',
    'second': '二级'
  }
  return map[level] || level
}

// 加载票证详情
const loadTicketDetails = async () => {
  try {
    loading.value = true
    const response = await axios.get(`/api/job-tickets/${ticketId}/details/`)
    ticket.value = response.data
    extension.value = response.data.extension || null
  } catch (error) {
    ElMessage.error('加载作业票详情失败')
  } finally {
    loading.value = false
  }
}

// 返回列表
const goBack = () => {
  router.push({ name: 'JobTicketList' })
}

onMounted(() => {
  loadTicketDetails()
})
</script>

<style scoped>
.detail-container {
  max-width: 1200px;
  margin: 20px auto;
  padding: 20px;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.info-card {
  margin-bottom: 20px;
}

.section-card {
  margin-bottom: 20px;
}

.info-row {
  display: flex;
  margin-bottom: 15px;
}

.info-item {
  flex: 1;
  min-width: 200px;
}

.info-item label {
  display: inline-block;
  width: 100px;
  color: #606266;
  font-weight: bold;
}

.description {
  line-height: 1.6;
  white-space: pre-line;
}

.card-header {
  font-weight: bold;
  font-size: 16px;
}

.extension-info .info-item {
  margin-bottom: 15px;
}

.extension-info .info-item label {
  display: inline-block;
  width: 120px;
  color: #606266;
  font-weight: bold;
}

.info-content {
  margin-top: 8px;
  padding: 10px;
  background-color: #f8f9fa;
  border-radius: 4px;
  line-height: 1.6;
}

.no-data {
  text-align: center;
  color: #909399;
  padding: 20px;
}

.actions {
  margin-top: 20px;
  text-align: center;
}
</style>