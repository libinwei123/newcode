<script setup>
import {ref, reactive, onMounted} from 'vue'
import {ElMessage} from 'element-plus'
import ProcessDialog from './components/ProcessDialog.vue'
// import {
//   fetchProcesses,
//   toggleProcessStatus
// } from '@/api/process'
// import {fetchWorkTypes} from '@/api/worktype'

// 响应式状态
const searchKey = ref('')
const processList = ref([])
const workTypes = ref([])
const loading = ref(false)
const dialogVisible = ref(false)
const currentProcess = ref(null)

// 分页配置
const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  totalCount: 0
})

// 加载流程数据
const loadProcesses = async () => {
  try {
    loading.value = true
    const params = {
      page: pagination.page,
      page_size: pagination.pageSize,
      search: searchKey.value
    }

    const res = await fetchProcesses(params)
    processList.value = res.data.results
    pagination.totalCount = res.data.count

  } catch (error) {
    ElMessage.error('数据加载失败')
  } finally {
    loading.value = false
  }
}

// 加载工单类型
const loadWorkTypes = async () => {
  try {
    const res = await fetchWorkTypes()
    workTypes.value = res.data
  } catch (error) {
    ElMessage.error('工单类型加载失败')
  }
}

// 切换每页显示数量
const handleSizeChange = (size) => {
  pagination.pageSize = size
  pagination.currentPage = 1
  loadProcesses()
}

// 打开编辑弹窗
const openDialog = (process) => {
  currentProcess.value = process
  dialogVisible.value = true
}

// 切换启用/禁用状态
const toggleStatus = async (process) => {
  try {
    await toggleProcessStatus(process.id)
    ElMessage.success(process.is_active ? '流程已禁用' : '流程已启用')
    loadProcesses()
  } catch (error) {
    ElMessage.error('操作失败：' + error.message)
  }
}

// 初始化加载
onMounted(() => {
  loadProcesses()
  loadWorkTypes()
})
</script>


<template>
  <!-- 主容器 -->
  <div class="process-container">
    <!-- 搜索和操作区 -->
    <el-row :gutter="20" class="mb-20">
      <el-col :span="8">
        <el-input
            v-model="searchKey"
            placeholder="搜索流程名称/标识"
            clearable
            @keyup.enter="loadProcesses"
        >
          <template #append>
            <el-button icon="Search" @click="loadProcesses"/>
          </template>
        </el-input>
      </el-col>
      <el-col :span="16" class="text-right">
        <el-button type="primary" icon="Plus" @click="openDialog(null)">
          新增流程
        </el-button>
      </el-col>
    </el-row>

    <!-- 流程表格 -->
    <el-table
        :data="processList"
        v-loading="loading"
        border
        stripe
        style="width: 100%"
    >
      <el-table-column prop="key" label="流程标识" width="180"/>
      <el-table-column prop="name" label="流程名称" min-width="200"/>
      <el-table-column prop="version" label="版本" width="100" align="center"/>

      <!-- 关联工单列 -->
      <el-table-column label="关联工单" width="200">
        <template #default="{row}">
          {{ row.job_ticket_details?.name || '-' }}
        </template>
      </el-table-column>

      <!-- 状态列 -->
      <el-table-column label="状态" width="120" align="center">
        <template #default="{row}">
          <el-tag :type="row.is_active ? 'success' : 'danger'">
            {{ row.is_active ? '启用' : '禁用' }}
          </el-tag>
        </template>
      </el-table-column>

      <!-- 操作列 -->
      <el-table-column label="操作" width="180" align="center" fixed="right">
        <template #default="{row}">
          <el-button icon="Edit" size="small" @click="openDialog(row)"/>
          <el-button
              :icon="row.is_active ? 'SwitchButton' : 'Check'"
              size="small"
              :type="row.is_active ? 'danger' : 'success'"
              @click="toggleStatus(row)"
          />
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页控件 -->
    <el-pagination
        class="mt-20"
        v-model:current-page="pagination.currentPage"
        v-model:page-size="pagination.pageSize"
        :total="pagination.totalCount"
        :page-sizes="[5, 10, 20]"
        layout="total, sizes, prev, pager, next, jumper"
        @current-change="loadProcesses"
        @size-change="handleSizeChange"
    />
  </div>

  <!-- 流程编辑弹窗 -->
  <ProcessDialog
      v-model="dialogVisible"
      :current-process="currentProcess"
      :work-types="workTypes"
      @refresh="loadProcesses"
  />
</template>


<style scoped>
.process-container {
  padding: 20px;
  background: #fff;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.mb-20 {
  margin-bottom: 20px;
}

.mt-20 {
  margin-top: 20px;
}

.text-right {
  text-align: right;
}
</style>