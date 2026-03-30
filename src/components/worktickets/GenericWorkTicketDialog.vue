<template>
  <el-dialog
      v-model="visible"
      :title="`${isCreateMode ? '新建' : '编辑'}${workTypeLabel}作业票`"
      width="80%"
      top="5vh"
      destroy-on-close
      class="work-ticket-dialog"
  >
    <!-- 作业类型选择 -->
    <div class="work-type-selection">
      <el-form label-width="120px">
        <el-form-item label="作业类型" required>
          <el-select
              v-model="selectedWorkType"
              placeholder="请选择作业类型"
              style="width: 100%"
              :disabled="!isCreateMode"
          >
            <el-option
                v-for="type in workTypes"
                :key="type.id"
                :label="type.name"
                :value="type"
            />
          </el-select>
        </el-form-item>
      </el-form>
    </div>

    <!-- 基础信息表单 -->
    <BaseTicketForm
        ref="baseFormRef"
        v-model:formData="baseFormData"
    />

    <!-- 动态加载特定作业票表单 -->
    <div v-if="selectedWorkType" class="specific-form-container">
      <component
          :is="ticketComponent"
          v-if="ticketComponent"
          ref="ticketFormRef"
          v-model:formData="ticketFormData"
      />
    </div>

    <template #footer>
      <span class="dialog-footer">
        <el-button @click="visible = false">取消</el-button>
        <el-button type="primary" @click="submit" :loading="submitting">
          {{ isCreateMode ? '提交' : '保存' }}
        </el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup>
import {ref, computed, watch, onMounted} from 'vue'
import {ElMessage} from 'element-plus'
import BaseTicketForm from '@/components/BaseTicketForm.vue'
import jobticketmanagementapi from '@/api/jobticketmanagementapi.js'
import {defineAsyncComponent} from 'vue'

// 作业票类型常量映射
const WORK_TYPE_MAP = {
  fire: {name: '动火作业', component: 'FireWorkTicket'},
  height: {name: '高处作业', component: 'HeightWorkTicket'},
  lifting: {name: '吊装作业', component: 'LiftingWorkTicket'},
  excavation: {name: '动土作业', component: 'ExcavationWorkTicket'},
  confined: {name: '有限空间作业', component: 'ConfinedSpaceWorkTicket'},
};

// 动态导入所有作业票组件
const components = {
  FireWorkTicket: defineAsyncComponent(() =>
      import('@/components/worktickets/FireWorkTicket.vue')
  ),
  HeightWorkTicket: defineAsyncComponent(() =>
      import('@/components/worktickets/HeightWorkTicket.vue')
  ),
  LiftingWorkTicket: defineAsyncComponent(() =>
      import('@/components/worktickets/LiftingWorkTicket.vue')
  ),
  ExcavationWorkTicket: defineAsyncComponent(() =>
      import('@/components/worktickets/ExcavationWorkTicket.vue')
  ),
  ConfinedSpaceWorkTicket: defineAsyncComponent(() =>
      import('@/components/worktickets/ConfinedSpaceWorkTicket.vue')
  )
}

const props = defineProps({
  modelValue: Boolean,
  ticketId: Number,
  ticketData: Object,
})

const emit = defineEmits(['update:modelValue', 'success'])

// 表单数据
const selectedWorkType = ref(null);
const workTypes = ref([]);
const visible = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})

const baseFormRef = ref(null);
const ticketFormRef = ref(null);
const baseFormData = ref({
  project_name: '',
  general_contractor: '',
  construction_contractor: '',
  valid_from: '',
  valid_to: '',
  work_location: '',
  work_content: ''
});
const ticketFormData = ref({});
const submitting = ref(false);

// 计算属性
const isCreateMode = computed(() => {
  return !props.ticketId && !(props.ticketData && props.ticketData.id);
});

const workTypeLabel = computed(() => {
  return selectedWorkType.value ? selectedWorkType.value.name : '作业票';
});

const ticketComponent = computed(() => {
  if (!selectedWorkType.value) return null;
  return components[WORK_TYPE_MAP[selectedWorkType.value.code]?.component];
});

// 初始化表单数据
const initializeFormData = () => {
  if (props.ticketData) {
    // 编辑模式
    baseFormData.value = {
      ...baseFormData.value,
      ...props.ticketData
    };
    if (props.ticketData.ticket_details) {
      ticketFormData.value = {
        ...props.ticketData.ticket_details
      };
    }

    // 设置工作类型
    if (props.ticketData.work_type) {
      const matchedType = workTypes.value.find(
          t => t.id === props.ticketData.work_type.id
      );
      if (matchedType) {
        selectedWorkType.value = matchedType;
      }
    }
  } else {
    // 新建模式
    baseFormData.value = {
      project_name: '',
      general_contractor: '',
      construction_contractor: '',
      valid_from: '',
      valid_to: '',
      work_location: '',
      work_content: ''
    };
    ticketFormData.value = {};
  }
};

// 提交表单
const submit = async () => {
  submitting.value = true;

  try {
    // 验证基础表单
    if (!baseFormRef.value) {
      throw new Error('基础表单加载失败');
    }
    await baseFormRef.value.validate();

    // 验证特定表单（如果已加载）
    if (ticketFormRef.value && ticketFormRef.value.validate) {
      await ticketFormRef.value.validate();
    }

    // 确保已选择作业类型
    if (!selectedWorkType.value) {
      throw new Error('请选择作业类型');
    }

    // 构造完整数据
    const ticketData = {
      ...baseFormData.value,
      work_type_id: selectedWorkType.value.id,
      ticket_details: ticketFormData.value
    };

    let response;
    if (isCreateMode.value) {
      response = await jobticketmanagementapi.createTicket(ticketData);
      ElMessage.success('作业票创建成功');
    } else {
      console.log('ticketData', ticketData);
      ticketData.general_contractor = ticketData.general_contractor.id;
      ticketData.construction_contractor = ticketData.construction_contractor.id;
      ticketData.work_location = ticketData.work_location.id;
      response = await jobticketmanagementapi.UpdateTicket(
          props.ticketData.id,
          ticketData
      );
      ElMessage.success('作业票更新成功');
    }

    if (response) {
      visible.value = false;
      emit('success', isCreateMode.value ? 'create' : 'edit');
    }
  } catch (error) {
    handleError(error);
  } finally {
    submitting.value = false;
  }
};

// 错误处理
const handleError = (error) => {
  console.error('提交失败:', error);
  if (error.message) {
    ElMessage.error(error.message);
  } else {
    ElMessage.error('请检查表单填写是否正确');
  }
};

// 加载作业类型
const loadWorkTypes = async () => {
  try {
    const types = await jobticketmanagementapi.GetTicketType();
    workTypes.value = types.map(type => ({
      id: type.id,
      name: type.name,
      code: type.code
    }));
  } catch (error) {
    console.error('加载作业类型失败', error);
  }
};

// 初始化
onMounted(() => {
  loadWorkTypes();
});

// 重置表单状态
watch(visible, (newVal) => {
  if (newVal) {
    initializeFormData();
  } else {
    selectedWorkType.value = null;
    baseFormData.value = {
      project_name: '',
      general_contractor: '',
      construction_contractor: '',
      valid_from: '',
      valid_to: '',
      work_location: '',
      work_content: ''
    };
    ticketFormData.value = {};
  }
});
</script>

<style scoped>
.work-ticket-dialog {
  max-height: 90vh;
  overflow: auto;
}

.work-type-selection {
  padding: 10px 0;
  margin-bottom: 20px;
  border-bottom: 1px solid #eee;
}

.specific-form-container {
  margin-top: 20px;
  border-top: 1px solid #eee;
  padding-top: 20px;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  padding-top: 20px;
  border-top: 1px solid #eee;
}
</style>