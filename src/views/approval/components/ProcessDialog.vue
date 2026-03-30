<template>
  <el-dialog
      v-model="dialogVisible"
      :title="currentProcess?.id ? '编辑流程' : '新增流程'"
      width="600px"
      @close="handleClose"
  >
    <el-form
        ref="formRef"
        :model="formData"
        :rules="rules"
        label-width="120px"
        label-position="right"
    >
      <!-- 流程标识 -->
      <el-form-item label="流程标识" prop="key">
        <el-input
            v-model="formData.key"
            placeholder="唯一标识（字母/数字/下划线）"
            :disabled="!!currentProcess?.id"
        />
      </el-form-item>

      <!-- 流程名称 -->
      <el-form-item label="流程名称" prop="name">
        <el-input v-model="formData.name" placeholder="请输入流程名称" />
      </el-form-item>

      <!-- 版本号 -->
      <el-form-item label="版本号" prop="version">
        <el-input-number
            v-model="formData.version"
            :min="1"
            controls-position="right"
        />
      </el-form-item>

      <!-- 关联工单 -->
      <el-form-item label="关联工单类型" prop="job_ticket_type">
        <el-select
            v-model="formData.job_ticket_type"
            placeholder="请选择工单类型"
            clearable
            filterable
            style="width: 100%"
        >
          <el-option
              v-for="type in workTypes"
              :key="type.id"
              :label="type.name"
              :value="type.id"
          />
        </el-select>
      </el-form-item>

      <!-- 状态开关（仅编辑时显示） -->
      <el-form-item label="启用状态" v-if="currentProcess?.id">
        <el-switch v-model="formData.is_active" />
      </el-form-item>
    </el-form>

    <template #footer>
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button type="primary" @click="submitForm">确认</el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
import { ElMessage } from 'element-plus'

const props = defineProps({
  modelValue: Boolean, // 控制弹窗显示
  currentProcess: Object, // 当前编辑的流程对象
  workTypes: Array // 工单类型列表
})

const emit = defineEmits(['update:modelValue', 'refresh', 'submit'])

// 弹窗显示控制（双向绑定）
const dialogVisible = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

// 表单数据
const formData = ref({
  key: '',
  name: '',
  version: 1,
  job_ticket_type: null,
  is_active: true
})

// 表单验证规则
const rules = {
  key: [
    { required: true, message: '流程标识不能为空', trigger: 'blur' },
    {
      pattern: /^[A-Za-z0-9_-]+$/,
      message: '只能包含字母、数字、下划线和短横线',
      trigger: 'blur'
    }
  ],
  name: [
    { required: true, message: '流程名称不能为空', trigger: 'blur' },
    { max: 100, message: '长度不超过100字符', trigger: 'blur' }
  ],
  version: [
    { required: true, message: '请输入版本号', trigger: 'blur' },
    { type: 'number', min: 1, message: '版本号至少为1', trigger: 'blur' }
  ]
}

// 监听当前流程变化（初始化表单）
watch(() => props.currentProcess, (val) => {
  if (val) {
    formData.value = {
      ...val,
      job_ticket_type: val.job_ticket_type?.id || null
    }
  } else {
    resetForm()
  }
})

// 表单引用
const formRef = ref()

// 提交表单
const submitForm = async () => {
  try {
    // 验证表单
    await formRef.value.validate()

    // 提交数据（触发父组件事件）
    emit('submit', formData.value)
    ElMessage.success('操作成功')
    dialogVisible.value = false
    emit('refresh')

  } catch (error) {
    console.error('表单验证失败:', error)
  }
}

// 关闭弹窗时重置表单
const handleClose = () => {
  resetForm()
}

// 重置表单数据
const resetForm = () => {
  formData.value = {
    key: '',
    name: '',
    version: 1,
    job_ticket_type: null,
    is_active: true
  }
}
</script>

<style scoped>
/* 表单标签右对齐优化 */
:deep(.el-form-item__label) {
  justify-content: flex-start;
}

/* 弹窗底部按钮居中 */
.el-dialog__footer {
  text-align: center;
}
</style>