<template>
  <el-dialog v-model="visible" :title="`新建${selectedTypeName || '作业票'}`" >
    <el-form :model="form" label-width="120px" ref="formRef" label-position="top">
      <div class="form-section">
        <h3>基本信息</h3>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="作业类型" prop="ticket_type" required>
              <el-select
                  v-model="form.ticket_type"
                  placeholder="请选择作业类型"
                  @change="handleTypeChange"
              >
                <el-option
                    v-for="type in ticketTypes"
                    :key="type.id"
                    :label="type.name"
                    :value="type.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="作业区域" prop="work_location" required>
              <el-select v-model="form.work_location" placeholder="请选择作业区域">
                <el-option
                    v-for="location in locations"
                    :key="location.id"
                    :label="`${location.id} - ${location.name}`"
                    :value="location.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <el-form-item label="作业标题" prop="title" required>
          <el-input v-model="form.title" placeholder="请输入作业标题"/>
        </el-form-item>

        <el-form-item label="作业描述" prop="work_description" required>
          <el-input
              v-model="form.work_description"
              type="textarea"
              :rows="3"
              placeholder="详细描述作业内容"
          />
        </el-form-item>
      </div>

      <div class="form-section">
        <h3>时间信息</h3>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="计划开始时间" required>
              <el-date-picker
                  v-model="form.planned_start"
                  type="datetime"
                  placeholder="选择开始时间"
                  value-format="YYYY-MM-DD HH:mm:ss"
                  style="width: 100%"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="计划结束时间" required>
              <el-date-picker
                  v-model="form.planned_end"
                  type="datetime"
                  placeholder="选择结束时间"
                  value-format="YYYY-MM-DD HH:mm:ss"
                  style="width: 100%"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </div>

      <div class="form-section">
        <h3>人员信息</h3>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="作业负责人" prop="work_leader" required>
              <el-select v-model="form.work_leader" placeholder="请选择负责人">
                <el-option
                    v-for="user in users"
                    :key="user.id"
                    :label="`${user.id} - ${user.realname}`"
                    :value="user.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="紧急联系人" prop="emergency_contact" required>
              <el-input v-model="form.emergency_contact" placeholder="姓名+电话"/>
            </el-form-item>
          </el-col>
        </el-row>
      </div>

      <!-- 动态加载扩展表单 -->
      <div class="form-section" v-if="extensionComponent">
        <h3>{{ selectedTypeName }}信息</h3>
        <component
            :is="extensionComponent"
            v-model="extensionForm"
        />
      </div>
    </el-form>

    <template #footer>
      <el-button @click="visible = false">取消</el-button>
      <el-button type="primary" @click="submitForm">提交</el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import {ref, computed, watch} from 'vue'
import {ElMessage} from 'element-plus'
import staffhttp from "@/api/staffhttp.js";
import authHttp from "@/api/authHttp.js";
import HotWorkForm from "@/views/jobsite/HotWorkForm.vue";
import jobtickeapi from "@/api/jobtickeapi.js";
import HeightWorkForm from "@/views/jobsite/HeightWorkForm.vue";
import ConfinedSpaceForm from "@/views/jobsite/ConfinedSpaceForm.vue";
// import axios from '@/axios'
// import HotWorkForm from '@/components/HotWorkForm.vue'
// import HeightWorkForm from '@/components/HeightWorkForm.vue'
// import ConfinedSpaceForm from '@/components/ConfinedSpaceForm.vue'

const props = defineProps({
  modelValue: Boolean,
  ticketTypes: Array
})

const emit = defineEmits(['update:modelValue', 'created'])

// 对话框可见性
const visible = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

// 表单数据
const form = ref({
  ticket_type: null,
  title: '',
  work_location: null,
  planned_start: '',
  planned_end: '',
  work_leader: null,
  emergency_contact: '',
  work_description: ''
})

const extensionForm = ref({})
const formRef = ref(null)
const locations = ref([])
const users = ref([])

// 当前选中的作业类型名称
const selectedTypeName = computed(() => {
  if (!form.value.ticket_type) return ''
  const type = props.ticketTypes.find(t => t.id === form.value.ticket_type)
  return type ? type.name : ''
})
// 统一作业类型映射
const JOB_TYPE_MAPPING = {
  '动火作业': {
    component: HotWorkForm,
    endpoint: 'hotwork-extensions'
  },
  '高处作业': {
    component: HeightWorkForm,
    endpoint: 'heightwork-extensions'
  },
  '有限空间': {
    component: ConfinedSpaceForm,
    endpoint: 'confinedspace-extensions'
  }
}
// 动态组件
const extensionComponent = computed(() => {
  if (!form.value.ticket_type) return null
  const type = props.ticketTypes.find(t => t.id === form.value.ticket_type)
  return type ? JOB_TYPE_MAPPING[type.name]?.component || null : null
})

// 根据作业类型动态加载扩展表单
// const extensionComponent = computed(() => {
//   if (!form.value.ticket_type) return null
//
//   const type = props.ticketTypes.find(t => t.id === form.value.ticket_type)
//   if (!type) return null
//
//   switch (type.name) {
//     case '动火作业':
//       return HotWorkForm
//     case '高处作业':
//       return HeightWorkForm
//     case '有限空间':
//       return ConfinedSpaceForm
//     default:
//       return null
//   }
// })

// 加载字典数据
const loadData = async () => {
  try {
    const [locsRes, usersRes] = await Promise.all([
      await staffhttp.getConstructionArea(),
      await authHttp.getuserlist(),
    ])
    // console.log("locsRes", locsRes)
    // console.log("usersRes", usersRes)
    locations.value = locsRes
    users.value = usersRes
    console.log(locations.value)
    console.log(users.value)
  } catch (error) {
    ElMessage.error('加载基础数据失败')
  }
}

// 切换作业类型时重置扩展表单
const handleTypeChange = () => {
  extensionForm.value = {}
}

// 提交表单
const submitForm = async () => {
  try {
    // 验证主表单
    await formRef.value.validate()

    // 创建主作业票
    // const mainRes = await axios.post('/api/job-tickets/', form.value)
    const mainRes = await jobtickeapi.createJobTicket(form.value)
    console.log(mainRes)
    const ticketId = mainRes.id
    console.log(extensionForm.value)
    // 如果有扩展表单数据，创建扩展记录
    if (Object.keys(extensionForm.value).length > 0) {
      console.log('创建扩展记录')
      // console.log('extensionComponent', extensionComponent.value)
      extensionForm.value.main_ticket = ticketId
      const extensionEndpoint = computed(() => {
        if (!form.value.ticket_type) return ''
        const type = props.ticketTypes.find(t => t.id === form.value.ticket_type)
        return type ? JOB_TYPE_MAPPING[type.name]?.endpoint || '' : ''
      })
      console.log('extensionEndpoint', extensionEndpoint.value)
      if (extensionEndpoint) {
        // await axios.post(`/api/${extensionEndpoint}/`, extensionForm.value)
        await jobtickeapi.createextension(extensionEndpoint.value, extensionForm.value)
      }
    }

    ElMessage.success('创建成功')
    emit('created')
    // visible.value = false

    // 重置表单
    // form.value = {
    //   ticket_type: null,
    //   title: '',
    //   work_location: null,
    //   planned_start: '',
    //   planned_end: '',
    //   work_leader: null,
    //   emergency_contact: '',
    //   work_description: ''
    // }
    // extensionForm.value = {}
  } catch (error) {
    ElMessage.error(error.response?.data?.detail || '提交失败')
  }
}

// 当对话框打开时加载数据
watch(visible, (val) => {
  if (val) {
    loadData()
  }
})
</script>

<style scoped>
.form-section {
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #eee;
}

.form-section h3 {
  margin-top: 0;
  margin-bottom: 16px;
  color: #409eff;
  font-weight: 500;
}
</style>