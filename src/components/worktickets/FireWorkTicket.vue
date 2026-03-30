<template>
  <div>
    <div class="section-header">
      <h3>动火作业信息</h3>
    </div>

    <el-form
        ref="fireFormRef"
        :model="formData"
        :rules="rules"
        label-width="160px"
        label-position="left"
    >
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="动火级别" prop="fire_level">
            <el-select v-model="formData.fire_level" placeholder="请选择动火级别">
              <el-option
                  v-for="level in fireLevels"
                  :key="level.value"
                  :label="level.label"
                  :value="level.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="监护人" prop="guardian_sign">
            <el-select
                v-model="formData.guardian_sign"
                placeholder="请选择监护人"
                :loading="isLoading"
                filterable
            >
              <el-option
                  v-for="item in guardians"
                  :key="item.id"
                  :label="item.realname"
                  :value="item.id"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-collapse>
        <el-collapse-item title="动火作业级别提示" name="1">
          <div>
            <strong>特殊动火作业:</strong>在生产运行状态下的易燃易爆生产装置、输送管道、储罐、容器等部位上及其他特殊危险场所进行的动火作业，带压不置换动火作业按特殊动火作业管理。<br>
            <strong>一级动火作业:</strong>在易燃易爆场所进行的除特殊动火作业以外的动火作业。厂区管廊上的动火作业按一级动火作业管理。<br>
            <strong>二级动火作业:</strong>除特殊动火作业和一级动火作业以外的动火作业。凡生产装置或系统全部停车，装置经清洗、置换、分析合格并采取安全隔离措施后，可根据其火灾、爆炸危险性大小，经所在单位安全管理部门批准，动火作业可按二级动火作业管理。
          </div>
        </el-collapse-item>
      </el-collapse>
      <el-form-item label="动火人员" prop="fire_workers">
        <el-input
            v-model="formData.fire_workers"
            type="textarea"
            :rows="2"
            placeholder="请输入动火人员姓名，用逗号分隔"
            show-word-limit
            maxlength="200"
        />
      </el-form-item>

      <el-form-item label="安全措施确认" prop="safety_measures">
        <el-table :data="safetyMeasures" stripe style="width: 100%">
          <el-table-column prop="order" label="序号" width="80" align="center"/>
          <el-table-column prop="description" label="安全措施描述" min-width="400"/>
          <el-table-column label="确认情况" width="240" align="center">
            <template #default="scope">
              <el-radio-group v-model="formData.safety_measures[scope.row.field]">
                <el-radio value="yes">是</el-radio>
                <el-radio value="no">否</el-radio>
                <el-radio value="na">不涉及</el-radio>
              </el-radio-group>
            </template>
          </el-table-column>
        </el-table>
      </el-form-item>

      <el-form-item label="其他安全措施">
        <el-input
            v-model="formData.other_safety_measures"
            type="textarea"
            :rows="2"
            placeholder="请输入其他安全措施"
            show-word-limit
            maxlength="200"
        />
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
import {ref, defineProps, defineEmits, onMounted, watch} from 'vue'
import authHttp from "@/api/authHttp.js"
import {ElMessage} from "element-plus"

const props = defineProps({
  formData: {
    type: Object,
    default: () => ({})
  }
})

const emit = defineEmits(['update:formData'])

// 常量定义
const SAFETY_MEASURES = [
  {order: '1', description: '具有已批准的消防安全制度、消防安全操作规程及火灾事故应急预案。', field: 'measure1'},
  {order: '2', description: '已对相关人员进行安全培训及交底。', field: 'measure2'},
  {order: '3', description: '配备足够的消防器材。', field: 'measure3'},
  {order: '4', description: '清除动火点周围易燃物，或采取覆盖、隔离等措施。', field: 'measure4'},
  {order: '5', description: '高处作业采取防火花飞溅措施。', field: 'measure5'},
  {order: '6', description: '所有与动火部位连接的物料等管线进行有效隔离，并经蒸汽吹扫或水洗合格。', field: 'measure6'},
  {order: '7', description: '乙炔气瓶(禁止卧放)、氧气瓶与火源间的距离不得少于10米。', field: 'measure7'},
  {order: '8', description: '其他安全措施：', field: 'measure8'}
]

const FIRE_LEVELS = [
  {value: 'special', label: '特级'},
  {value: 'first', label: '一级'},
  {value: 'second', label: '二级'},
]

// 响应式数据
const formData = ref({
  fire_level: '',
  guardian_sign: '',
  fire_workers: '',
  safety_measures: initSafetyMeasures(),
  other_safety_measures: '',
  ...props.formData
})

const isLoading = ref(false)
const guardians = ref([])
const fireFormRef = ref(null)
const safetyMeasures = ref(SAFETY_MEASURES)
const fireLevels = ref(FIRE_LEVELS)

// 初始化安全措施数据结构
// function initSafetyMeasures() {
//   const data = {}
//   SAFETY_MEASURES.forEach(item => {
//     data[item.field] = formData.value.safety_measures?.[item.field] || ''
//   })
//   return data
// }
function initSafetyMeasures(initialData = {}) {
  const data = {}
  SAFETY_MEASURES.forEach(item => {
    data[item.field] = initialData[item.field] || ''
  })
  return data
}

// 表单验证规则
const rules = {
  fire_level: [
    {required: true, message: '请选择动火级别', trigger: 'change'}
  ],
  guardian_sign: [
    {required: true, message: '请选择监护人', trigger: 'change'}
  ],
  fire_workers: [
    {required: true, message: '请输入动火人员', trigger: 'blur'},
    {
      validator: (rule, value, callback) => {
        if (!value || value.trim().split(',').filter(name => name.trim()).length === 0) {
          callback(new Error('至少需要一名动火人员'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ],
  ...generateSafetyMeasureRules()
}

// 生成安全措施验证规则
function generateSafetyMeasureRules() {
  const rules = {}
  SAFETY_MEASURES.forEach(item => {
    rules[`safety_measures.${item.field}`] = [
      {required: true, message: '请确认安全措施', trigger: 'change'}
    ]
  })
  return rules
}

// 获取监护人列表
const fetchGuardians = async () => {
  isLoading.value = true
  try {
    const result = await authHttp.getuserlist()
    // console.log('监护人', result)
    guardians.value = result || []
  } catch (error) {
    // console.error('获取监护人列表失败:', error)
    ElMessage.error('获取监护人列表失败，请重试')
  } finally {
    isLoading.value = false
  }
}

onMounted(fetchGuardians)

// 监听表单变化
watch(formData, (newVal) => {
  emit('update:formData', newVal)
}, {deep: true})

// 表单验证
const validate = () => {
  return new Promise((resolve, reject) => {
    fireFormRef.value.validate((valid) => {
      valid ? resolve() : reject(new Error('动火作业表单验证失败'))
    })
  })
}

defineExpose({validate})
</script>