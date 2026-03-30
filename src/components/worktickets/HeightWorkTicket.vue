<template>
  <div>
    <div class="section-header">
      <h3>高处作业信息</h3>
    </div>

    <el-form
        ref="heightFormRef"
        :model="formData"
        :rules="rules"
        label-width="160px"
        label-position="left"
    >
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="作业级别" prop="height_level">
            <el-select v-model="formData.height_level" placeholder="请选择作业级别">
              <el-option
                  v-for="level in heightLevels"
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
        <el-collapse-item title="高处作业级别提示" name="1">
          <div>
            <strong>（1）一级高处作业：</strong>作业高度在2m-5m。<br>
            <strong>（2）二级高处作业：</strong>作业高度在5m以上至15m。<br>
            <strong>（3）三级高处作业：</strong>作业高度在15m以上至30m。<br>
            <strong>（4）特级高处作业：</strong>作业高度在30m以上。<br>
          </div>
        </el-collapse-item>
      </el-collapse>
      <el-form-item label="作业人员" prop="workers">
        <el-input
            v-model="formData.workers"
            type="textarea"
            :rows="2"
            placeholder="请输入作业人员姓名，用逗号分隔"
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
  {order: '1', description: '作业人员身体良好，无高处作业禁忌症。', field: 'measure1'},
  {order: '2', description: '作业人员着装符合工作要求。', field: 'measure2'},
  {order: '3', description: '作业人员佩戴符合要求的安全带。', field: 'measure3'},
  {order: '4', description: '作业人员携带工具袋，所用工系有安全绳。', field: 'measure4'},
  {order: '5', description: '高处作业平台经检查合格，满足作业条件。', field: 'measure5'},
  {order: '6', description: '交叉作业已落实错措、错位或硬隔离措施。', field: 'measure6'},
  {order: '7', description: '上下通道符合相关规定。', field: 'measure7'},
  {order: '8', description: '在石棉瓦等不承重物上作业应搭设并站在固定承重板上。', field: 'measure8'},
  {order: '9', description: '高处作业场所光线良好或有充足照明。', field: 'measure9'},
  {order: '10', description: '30米以上进行高处作业配备通信讯、联络工具。', field: 'measure10'},
  {order: '11', description: '特种作业人员持证上岗。', field: 'measure11'},
  {order: '12', description: '其他措施：', field: 'measure12'},
]

const Height_LEVELS = [
  {value: 'first', label: '一级'},
  {value: 'second', label: '二级'},
  {value: 'third ', label: '三级'},
  {value: 'special', label: '特级'},
]

// 响应式数据
const formData = ref({
  height_level: '',
  guardian_sign: '',
  workers: '',
  safety_measures: initSafetyMeasures(),
  other_safety_measures: '',
  ...props.formData
})

const isLoading = ref(false)
const guardians = ref([])
const heightFormRef = ref(null)
const safetyMeasures = ref(SAFETY_MEASURES)
const heightLevels = ref(Height_LEVELS)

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
  height_level: [
    {required: true, message: '请选择作业级别', trigger: 'change'}
  ],
  guardian_sign: [
    {required: true, message: '请选择监护人', trigger: 'change'}
  ],
  workers: [
    {required: true, message: '请输入作业人员', trigger: 'blur'},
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
    guardians.value = result || []
  } catch (error) {
    console.error('获取监护人列表失败:', error)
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
    heightFormRef.value.validate((valid) => {
      valid ? resolve() : reject(new Error('高处作业表单验证失败'))
    })
  })
}

defineExpose({validate})
</script>