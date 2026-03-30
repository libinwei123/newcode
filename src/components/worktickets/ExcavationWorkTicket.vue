<template>
  <div>
    <div class="section-header">
      <h3>动土作业信息</h3>
    </div>

    <el-form
        ref="excavationFormRef"
        :model="formData"
        :rules="rules"
        label-width="160px"
        label-position="left"
    >
      <!-- 动土方式 -->
      <el-form-item label="动土方式" prop="methods">
        <el-select
            v-model="formData.methods"
            multiple
            placeholder="请选择动土方式"
            style="width: 100%"
        >
          <el-option
              v-for="method in excavationMethods"
              :key="method.value"
              :label="method.label"
              :value="method.value"
          />
        </el-select>
      </el-form-item>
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
      <!-- 开挖尺寸 -->
      <el-row :gutter="20">
        <el-col :span="8">
          <el-form-item label="开挖长度(m)" prop="length">
            <el-input-number
                v-model="formData.length"
                :min="0"
                :precision="2"
                :step="0.1"
                controls-position="right"
                style="width: 100%"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="开挖宽度(m)" prop="width">
            <el-input-number
                v-model="formData.width"
                :min="0"
                :precision="2"
                :step="0.1"
                controls-position="right"
                style="width: 100%"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="开挖深度(m)" prop="depth">
            <el-input-number
                v-model="formData.depth"
                :min="0"
                :precision="2"
                :step="0.1"
                controls-position="right"
                style="width: 100%"
            />
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 作业区域/位置 -->
      <el-form-item label="作业区域/位置" prop="location">
        <el-input
            v-model="formData.location"
            type="textarea"
            :rows="2"
            placeholder="请输入作业区域/位置"
            show-word-limit
            maxlength="200"
        />
      </el-form-item>

      <!-- 地下设施确认 -->
      <el-form-item label="地下设施确认" prop="underground_facilities">
        <el-select
            v-model="formData.underground_facilities"
            multiple
            placeholder="请选择地下设施"
            style="width: 100%"
            @change="handleUndergroundChange"
        >
          <el-option
              v-for="facility in undergroundFacilities"
              :key="facility.value"
              :label="facility.label"
              :value="facility.value"
          />
        </el-select>
      </el-form-item>

      <!-- 控制措施 -->
      <el-form-item label="控制措施" prop="control_measures">
        <el-select
            v-model="formData.control_measures"
            multiple
            placeholder="请选择控制措施"
            style="width: 100%"
        >
          <el-option
              v-for="measure in controlMeasures"
              :key="measure.value"
              :label="measure.label"
              :value="measure.value"
          />
        </el-select>
      </el-form-item>

      <!-- 其他措施输入框 -->
      <el-form-item
          v-if="formData.control_measures.includes('other')"
          label="其他措施说明"
          prop="other_control_measure_detail"
      >
        <el-input
            v-model="formData.other_control_measure_detail"
            type="textarea"
            :rows="2"
            placeholder="请输入其他措施的具体内容"
            show-word-limit
            maxlength="200"
        />
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
import {ref, defineProps, defineEmits, onMounted, watch} from 'vue'
import {ElMessage} from "element-plus"
import authHttp from "@/api/authHttp.js";

const isLoading = ref(false)
const guardians = ref([])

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
const props = defineProps({
  formData: {
    type: Object,
    default: () => ({})
  }
})

const emit = defineEmits(['update:formData'])

// 常量定义
const EXCAVATION_METHODS = [
  {value: 'mechanical', label: '机械挖掘'},
  {value: 'manual', label: '人工挖掘'},
  {value: 'drilling', label: '钻探'},
  {value: 'blasting', label: '爆破'}
]

const UNDERGROUND_FACILITIES = [
  {value: 'none', label: '无'},
  {value: 'cable', label: '电缆'},
  {value: 'pipeline', label: '管线'},
  {value: 'equipment', label: '设备'}
]

const CONTROL_MEASURES = [
  {value: 'fence', label: '设置安全围栏'},
  {value: 'lighting', label: '夜间设置照明'},
  {value: 'passage', label: '设置符合要求的通道'},
  {value: 'slope', label: '按要求放坡'},
  {value: 'dust', label: '采取扬尘控制措施'},
  {value: 'support', label: '采取加固/支护措施'},
  {value: 'warning', label: '设置警示标志'},
  {value: 'drainage', label: '需要排水'},
  {value: 'distance', label: '堆土距坑/沟边缘1米以上'},
  {value: 'other', label: '其他措施'}
]

// 响应式数据
const formData = ref({
  methods: [],
  length: null,
  width: null,
  depth: null,
  location: '',
  guardian_sign: '',
  underground_facilities: [],
  control_measures: [],
  other_control_measure_detail: '',
  ...props.formData
})

const excavationFormRef = ref(null)
const excavationMethods = ref(EXCAVATION_METHODS)
const undergroundFacilities = ref(UNDERGROUND_FACILITIES)
const controlMeasures = ref(CONTROL_MEASURES)

// 表单验证规则
const rules = {
  guardian_sign: [
    {required: true, message: '请选择监护人', trigger: 'change'}
  ],
  methods: [
    {
      required: true,
      type: 'array',
      min: 1,
      message: '请至少选择一种动土方式',
      trigger: 'change'
    }
  ],
  length: [
    {
      required: true,
      message: '请输入开挖长度',
      trigger: 'blur'
    },
    {
      type: 'number',
      min: 0,
      message: '长度必须大于0',
      trigger: 'blur'
    }
  ],
  width: [
    {
      required: true,
      message: '请输入开挖宽度',
      trigger: 'blur'
    },
    {
      type: 'number',
      min: 0,
      message: '宽度必须大于0',
      trigger: 'blur'
    }
  ],
  depth: [
    {
      required: true,
      message: '请输入开挖深度',
      trigger: 'blur'
    },
    {
      type: 'number',
      min: 0,
      message: '深度必须大于0',
      trigger: 'blur'
    }
  ],
  location: [
    {
      required: true,
      message: '请输入作业区域/位置',
      trigger: 'blur'
    }
  ],
  underground_facilities: [
    {
      required: true,
      type: 'array',
      min: 1,
      message: '请确认地下设施',
      trigger: 'change'
    }
  ],
  control_measures: [
    {
      required: true,
      type: 'array',
      min: 1,
      message: '请至少选择一项控制措施',
      trigger: 'change'
    }
  ],
  other_control_measure_detail: [
    {
      validator: (rule, value, callback) => {
        if (formData.value.control_measures.includes('other') && !value?.trim()) {
          callback(new Error('请输入其他措施的具体内容'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ]
}

// 处理地下设施选择的逻辑
// 修改后
const handleUndergroundChange = (selected) => {
  // 确保selected是数组
  if (!Array.isArray(selected)) return;

  // 如果选择了"无"，清除其他选项
  if (selected.includes('none')) {
    formData.value.underground_facilities = ['none'];
  }
  // 如果之前选择了"无"，现在选择了其他选项，则移除"无"
  else if (formData.value.underground_facilities?.includes('none')) {
    formData.value.underground_facilities = [...selected];
  }
};

// 监听表单变化
watch(formData, (newVal) => {
  emit('update:formData', newVal)
}, {deep: true})

// 表单验证
const validate = () => {
  return new Promise((resolve, reject) => {
    excavationFormRef.value.validate((valid) => {
      valid ? resolve() : reject(new Error('动土作业表单验证失败'))
    })
  })
}
onMounted(fetchGuardians)

defineExpose({validate})
</script>