<template>
  <div>
    <div class="section-header">
      <h3>有限空间作业信息</h3>
    </div>

    <el-form
        ref="confinedSpaceFormRef"
        :model="formData"
        :rules="rules"
        label-width="180px"
        label-position="left"
    >
      <!-- 作业级别 -->
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="作业级别" prop="space_level">
            <el-select v-model="formData.space_level" placeholder="请选择作业级别">
              <el-option
                  v-for="level in spaceLevels"
                  :key="level.value"
                  :label="level.label"
                  :value="level.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 危险有害因素 -->
      <el-form-item label="危险有害因素" prop="hazards">
        <el-select
            v-model="formData.hazards"
            multiple
            placeholder="请选择危险有害因素"
            style="width: 100%"
        >
          <el-option
              v-for="hazard in hazardsList"
              :key="hazard"
              :label="hazard"
              :value="hazard"
          />
        </el-select>
      </el-form-item>

      <!-- 作业前确认 -->
      <el-form-item label="作业前确认" prop="pre_checks">
        <el-table :data="preCheckItems" stripe style="width: 100%" class="pre-check-table">
          <el-table-column type="index" label="序号" width="60" align="center"/>
          <el-table-column label="检查项目">
            <template #default="scope">
              <div class="pre-check-header">{{ scope.row.title }}</div>
              <div v-for="(subItem, subIndex) in scope.row.items" :key="subIndex" class="pre-check-subitem">
                {{ subItem }}
              </div>
            </template>
          </el-table-column>
          <el-table-column label="确认情况" width="240" align="center">
            <template #default="scope">
              <div v-for="(subItem, subIndex) in scope.row.items" :key="subIndex" class="pre-check-radio">
                <el-radio-group v-model="formData.pre_checks[`${scope.$index+1}.${subIndex+1}`]">
                  <el-radio label="yes">是</el-radio>
                  <el-radio label="no">否</el-radio>
                  <el-radio label="na">不涉及</el-radio>
                </el-radio-group>
              </div>
            </template>
          </el-table-column>
        </el-table>
        <div class="confirmer-container">
          <el-button type="primary" @click="handleConfirmerSign">确认人签字</el-button>
        </div>
      </el-form-item>

      <!-- 作业安全措施 -->
      <el-form-item label="作业安全措施" prop="safety_measures">
        <el-select
            v-model="formData.safety_measures"
            multiple
            placeholder="请选择安全措施"
            style="width: 100%"
        >
          <el-option
              v-for="measure in safetyMeasuresList"
              :key="measure"
              :label="measure"
              :value="measure"
          />
        </el-select>
      </el-form-item>

      <!-- 应急救援措施 -->
      <el-form-item label="应急救援措施" prop="emergency_plan">
        <el-input
            v-model="formData.emergency_plan"
            type="textarea"
            :rows="4"
            placeholder="请输入应急救援措施"
            show-word-limit
            maxlength="500"
        />
        <div class="default-btn-container">
          <el-button type="primary" plain @click="insertDefaultPlan">插入默认措施</el-button>
        </div>
      </el-form-item>

      <!-- 相关人员 -->
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="监护人" prop="guardian_sign">
            <el-select
                v-model="formData.guardian_sign"
                multiple
                placeholder="请选择监护人"
                :loading="isLoading"
                filterable
                style="width: 100%"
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
        <el-col :span="12">
          <el-form-item label="应急救援人员" prop="emergency_rescue_personnel">
            <el-select
                v-model="formData.emergency_rescue_personnel"
                multiple
                placeholder="请选择应急救援人员"
                :loading="isLoading"
                filterable
                style="width: 100%"
            >
              <el-option
                  v-for="item in rescuePersonnel"
                  :key="item.id"
                  :label="item.realname"
                  :value="item.id"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="检测人员" prop="detector">
            <el-select v-model="formData.detector" placeholder="请选择检测人员">
              <el-option
                  v-for="item in rescuePersonnel"
                  :key="item.id"
                  :label="item.realname"
                  :value="item.id"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="作业现场负责人" prop="site_manager">
            <el-select v-model="formData.site_manager" placeholder="请选择作业现场负责人">
              <el-option
                  v-for="item in rescuePersonnel"
                  :key="item.id"
                  :label="item.realname"
                  :value="item.id"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 作业安全条件及措施确认 -->
      <el-form-item label="作业安全条件及措施确认">
        <div class="confirmation-box">
          <p>{{ safetyConfirmationText }}</p>
          <el-button type="primary" @click="handleConfirmationSign">作业负责人签字</el-button>
        </div>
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
const SPACE_LEVELS = [
  {value: 'special', label: '特殊级'},
  {value: 'general', label: '一般级'}
]

// 从文本文件导入的数据
const hazardsList = ref([
  "中毒和窒息", "起重伤害", "物体打击", "高处坠落", "机械伤害",
  "火灾", "爆炸", "触电", "坍塌", "淹溺"
])

// 作业前确认项（解析自pre_checks.txt）
const preCheckItems = ref([
  {
    title: "1.制定有限空间作业方案确认",
    items: [
      "是否制定有限空间作业工序",
      "是否对作业环境进行评估，分析存在的危险有害因素，提出消除、控制危险有害因素的措施",
      "是否制定作业应急处置措施",
      "是否明确作业现场负责人、监护人员、作业人员及其安全职责",
      "方案是否经相关部门审批"
    ]
  },
  {
    title: "2.安全培训确认",
    items: [
      "是否培训有限空间作业的危险有害因素和安全防范措施",
      "是否培训有限空间作业的安全操作规程",
      "是否培训检测仪器、劳动防护用品的正确使用",
      "是否培训紧急情况下的应急处置措施,严禁在事故发生后盲目施敖"
    ]
  },
  {
    title: "3.通风措施确认",
    items: [
      "采取隔爆通风设备和可靠的通风置换措施，保持空气流通",
      "是否保证通风不断，未经通风，任何人员不得进入有限空间作业",
      "是否采用纯氧通风换气"
    ]
  },
  {
    title: "4.电气设备及照明措施确认",
    items: [
      "是否切断动力电，并使用安全灯具",
      "有限空间作业场所的照明灯具电压是否符合《特低电压限值》(GB/T3805)的规定",
      "作业场所存在可燃性气体、粉尘的，电气设施设备及照明灯具是否防爆"
    ]
  },
  {
    title: "5.个体防护和应急装备确认",
    items: [
      "作业现场是否配备呼吸器具、防毒面罩、通讯设备、安全绳索等防护设施和应急装备",
      "是否为作业人员配备符合国家标准或者行业标准的劳动防护用品，并教育监督作业人员正确佩戴与使用",
      "作业人员与外部是否有可靠的通讯联络"
    ]
  },
  {
    title: "6.安全警示和出入口确认",
    items: [
      "作业现场是否设置明显的安全警示标志和警示说明",
      "有限空间出入口是否保持畅通"
    ]
  },
  {
    title: "7.检测作业和检测人员安全防护确认",
    items: [
      "为防止中毒窒息等事故发生，检测人员是否采取相应的安全防护措施",
      "在有限空间作业过程中，是否对作业场所中的危险有害因素进行定时检测或者连续监测",
      "相关监测数据在《气体检测记录表》上如实记录",
      "检测的时间是否早于作业开始前30分钟",
      "作业中断超过30分钟，作业人员再次进入有限空间作业前，是否重新通风、检测合格后方才进入"
    ]
  },
  {
    title: "8.现场安全不间断监护和应急救援人员不间断保护确认",
    items: [
      "有限空间作业现场是否有安全管理人员在有限空间外坚守岗位专人监护，是否与作业人员保持不间断联系",
      "应急救援人员是否掌握施救要领、熟悉抢救后备措施、确保不盲目施救",
      "是否做好自身防护，佩戴有必要的呼吸器具、防毒面罩通讯设备、安全绳索等应急装备和救援器材"
    ]
  }
])

// 安全措施列表
const safetyMeasuresList = ref([
  "设警示标志并配备应急物资",
  "对相连通的孔、洞严密封堵",
  "与外界连通的管道插盲板",
  "专人监护",
  "强制通风(禁充氧和富氧)",
  "拆除一段管线与外界隔绝",
  "统一信号、随时保持联络",
  "自然通风",
  "办理临时用电手续",
  "分析合格",
  "规范工器具使用",
  "正确穿戴防护用品",
  "进行安全交底",
  "出入畅通",
  "不携带无关物品进入",
  "金属容器可靠接地",
  "作业人员身体状况良好",
  "照明电压≤24V，潮湿、狭小空间电压≤12V"
])

// 默认应急救援措施
const DEFAULT_EMERGENCY_PLAN = "事故发生后，施工现场负责人第一时间报告项目部，项目部接报后立即启动项目部应急救援预案，拨打119、120寻求专业救援力量开展救援工作，严禁不采取任何防护措施盲目进行施救，在确保应急救援人员人身安全的前提下，利用现场所配备的正压式空气呼吸器、安全帽、救生绳等应急物资进行施救，同时安排专人在外部负责监护和联络工作"

// 作业安全条件确认文本
const safetyConfirmationText = "作业安全条件及措施确认:保证我及我单位员工，阅读理解并遵照执行有限空间作业安全方案和此审批许可表，经核实，以上各项安全措施已经落实完毕，满是作业要求，可以进入有限空间进行作业。并在过程中负责落实各项安全措施，保证作业安全。"

// 响应式数据
const formData = ref({
  space_level: '',
  hazards: [],
  pre_checks: {},
  safety_measures: [],
  emergency_plan: '',
  guardian_sign: [],
  emergency_rescue_personnel: [],
  detector: "",
  site_manager: "",
  ...props.formData
})

// 初始化pre_checks数据结构
const initPreChecks = () => {
  const checks = {}
  preCheckItems.value.forEach((section, sectionIndex) => {
    section.items.forEach((_, itemIndex) => {
      const key = `${sectionIndex + 1}.${itemIndex + 1}`
      // 如果已有值则保留，否则初始化为空
      checks[key] = formData.value.pre_checks?.[key] || ''
    })
  })
  return checks
}

// 初始化表单数据
// 修改初始化方法
const initializeFormData = () => {
  // 将用户对象数组转换为ID数组
  if (props.formData.guardian_sign && Array.isArray(props.formData.guardian_sign)) {
    formData.value.guardian_sign = props.formData.guardian_sign.map(user => user.id)
  }

  if (props.formData.emergency_rescue_personnel && Array.isArray(props.formData.emergency_rescue_personnel)) {
    formData.value.emergency_rescue_personnel = props.formData.emergency_rescue_personnel.map(user => user.id)
  }

  // 初始化其他字段
  formData.value.pre_checks = initPreChecks()
}

// 表单引用
const confinedSpaceFormRef = ref(null)
const isLoading = ref(false)
const guardians = ref([])
const rescuePersonnel = ref([])
const spaceLevels = ref(SPACE_LEVELS)

// 表单验证规则
const rules = {
  space_level: [
    {required: true, message: '请选择作业级别', trigger: 'change'}
  ],
  hazards: [
    {required: true, message: '请选择危险有害因素', trigger: 'change', type: 'array'}
  ],
  safety_measures: [
    {required: true, message: '请选择安全措施', trigger: 'change', type: 'array'}
  ],
  emergency_plan: [
    {required: true, message: '请输入应急救援措施', trigger: 'blur'}
  ],
  guardian_sign: [
    {required: true, message: '请选择监护人', trigger: 'change', type: 'array'}
  ],
  emergency_rescue_personnel: [
    {required: true, message: '请选择应急救援人员', trigger: 'change', type: 'array'}
  ],
  detector: [
    {required: true, message: '请选择检测人员', trigger: 'change'}
  ],
  site_manager: [
    {required: true, message: '请选择作业现场负责人', trigger: 'change'}
  ],
  // 动态生成pre_checks的验证规则
  ...(() => {
    const preCheckRules = {}
    preCheckItems.value.forEach((section, sectionIndex) => {
      section.items.forEach((_, itemIndex) => {
        const key = `pre_checks.${sectionIndex + 1}.${itemIndex + 1}`
        preCheckRules[key] = [
          {required: true, message: '请确认此项', trigger: 'change'}
        ]
      })
    })
    return preCheckRules
  })()
}

// 获取人员列表（监护人和应急救援人员）
const fetchPersonnel = async () => {
  isLoading.value = true
  try {
    const result = await authHttp.getuserlist()
    guardians.value = result || []
    rescuePersonnel.value = result || []
  } catch (error) {
    console.error('获取人员列表失败:', error)
    ElMessage.error('获取人员列表失败，请重试')
  } finally {
    isLoading.value = false
  }
}

// 插入默认应急救援措施
const insertDefaultPlan = () => {
  formData.value.emergency_plan = DEFAULT_EMERGENCY_PLAN
}

// 确认人签字处理
const handleConfirmerSign = () => {
  ElMessage.info('确认人签字功能待实现')
}

// 作业负责人签字处理
const handleConfirmationSign = () => {
  ElMessage.info('作业负责人签字功能待实现')
}

onMounted(() => {
  fetchPersonnel()
  initializeFormData()
})

// 监听表单变化
watch(formData, (newVal) => {
  emit('update:formData', newVal)
}, {deep: true})

// 表单验证
const validate = () => {
  return new Promise((resolve, reject) => {
    confinedSpaceFormRef.value.validate((valid) => {
      valid ? resolve() : reject(new Error('有限空间作业表单验证失败'))
    })
  })
}

defineExpose({validate})
</script>

<style scoped>
.pre-check-table {
  margin-top: 10px;
}

.pre-check-header {
  font-weight: bold;
  margin-bottom: 8px;
}

.pre-check-subitem {
  padding: 4px 0;
  line-height: 1.5;
}

.pre-check-radio {
  padding: 8px 0;
  display: flex;
  justify-content: center;
}

.confirmation-box {
  border: 1px solid #ebeef5;
  border-radius: 4px;
  padding: 15px;
  background-color: #f5f7fa;
}

.confirmation-box p {
  margin-bottom: 15px;
  line-height: 1.6;
}

.default-btn-container {
  margin-top: 10px;
  text-align: right;
}

.confirmer-container {
  margin-top: 15px;
  text-align: right;
}
</style>