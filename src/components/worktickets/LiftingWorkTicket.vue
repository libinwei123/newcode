<template>
  <div>
    <div class="section-header">
      <h3>吊装作业信息</h3>
    </div>

    <el-form
        ref="liftingFormRef"
        :model="formData"
        :rules="rules"
        label-width="160px"
        label-position="left"
    >
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="起重机型号" prop="crane_model">
            <el-input v-model="formData.crane_model" placeholder="请输入起重机型号"/>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="所属单位" prop="owner_unit">
            <el-input v-model="formData.owner_unit" placeholder="请输入所属单位"/>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="现场作业负责人" prop="site_leader_sign">
            <el-select
                v-model="formData.site_leader_sign"
                placeholder="请选择现场作业负责人"
                :loading="isLoading"
                filterable
            >
              <el-option
                  v-for="item in users"
                  :key="item.id"
                  :label="item.realname"
                  :value="item.id"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="操作员" prop="operator">
            <el-select
                v-model="formData.operator"
                placeholder="请选择操作员"
                :loading="isLoading"
                filterable
            >
              <el-option
                  v-for="item in users"
                  :key="item.id"
                  :label="item.realname"
                  :value="item.id"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="指挥人员" prop="signalman">
            <el-select
                v-model="formData.signalman"
                placeholder="请选择指挥人员"
                :loading="isLoading"
                filterable
            >
              <el-option
                  v-for="item in users"
                  :key="item.id"
                  :label="item.realname"
                  :value="item.id"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="司索工" prop="rigger">
            <el-select
                v-model="formData.rigger"
                placeholder="请选择司索工"
                :loading="isLoading"
                filterable
            >
              <el-option
                  v-for="item in users"
                  :key="item.id"
                  :label="item.realname"
                  :value="item.id"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="最大吊装质量(吨)" prop="max_weight">
            <el-input-number
                v-model="formData.max_weight"
                :min="0"
                :step="0.1"
                placeholder="请输入吊装质量"
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="作业级别" prop="lifting_level">
            <el-select v-model="formData.lifting_level" placeholder="请选择作业级别">
              <el-option
                  v-for="level in liftingLevels"
                  :key="level.value"
                  :label="level.label"
                  :value="level.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-collapse>
        <el-collapse-item title="吊装作业级别提示" name="1">
          <div>
            吊装作业按照吊装重物质量m不同分为：<br>
            <strong>三级吊装作业：</strong> m＜40T<br>
            <strong>二级吊装作业：</strong> 40T ≤m≤100T<br>
            <strong>一级吊装作业：</strong> m＞100T<br>
          </div>
        </el-collapse-item>
      </el-collapse>
      <el-form-item label="危害识别" prop="hazards">
        <el-checkbox-group v-model="formData.hazards">
          <el-row>
            <el-col v-for="(hazard, index) in hazardOptions" :key="index" :span="8">
              <el-checkbox :label="hazard">{{ hazard }}</el-checkbox>
            </el-col>
          </el-row>
        </el-checkbox-group>
      </el-form-item>

      <el-form-item
          v-for="(group, groupIndex) in safetyConditionGroups"
          :key="groupIndex"
          :label="group.title"
          :prop="`safety_conditions.${group.field}`"
      >
        <el-table :data="group.conditions" stripe style="width: 100%">
          <el-table-column prop="order" label="序号" width="80" align="center"/>
          <el-table-column prop="description" label="安全条件描述" min-width="400"/>
          <el-table-column label="确认情况" width="240" align="center">
            <template #default="scope">
              <el-radio-group v-model="formData.safety_conditions[scope.row.field]">
                <el-radio value="yes">是</el-radio>
                <el-radio value="no">否</el-radio>
                <el-radio value="na">不涉及</el-radio>
              </el-radio-group>
            </template>
          </el-table-column>
        </el-table>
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
const LIFTING_LEVELS = [
  {value: 'first', label: '一级'},
  {value: 'second', label: '二级'},
  {value: 'third', label: '三级'}
]

// 危害选项（从hazards.txt获取）
const hazardOptions = [
  "高处坠落", "车辆伤害", "机械伤害", "设备损坏", "物体打击",
  "夜间作业", "环境污染", "粉尘", "高温灼烫", "中毒窒息",
  "射线伤害", "机体毁坏（机体摔伤 互相撞毁 断臂 倾翻）",
  "着火爆炸", "吊物失落", "挤压伤害", "触电", "塌方"
]

// 安全条件分组（从safety_conditions.txt解析）
const safetyConditionGroups = [
  {
    title: "1.吊装准备",
    field: "group1",
    conditions: [
      {order: '1.1', description: '已核实货物及吊装附件重量', field: 'condition_1_1'},
      {order: '1.2', description: '最差角度载荷满足吊装货物重量', field: 'condition_1_2'},
      {order: '1.3', description: '起重设备已按前述要求核准', field: 'condition_1_3'},
      {order: '1.4', description: '起重设备已进行日常检查', field: 'condition_1_4'},
      {order: '1.5', description: '吊索具及其附件已核实、检查', field: 'condition_1_5'},
      {order: '1.6', description: '已考虑吊物规格\\重心\\平衡', field: 'condition_1_6'},
      {order: '1.7', description: '已明确货物捆绑\\固定方式', field: 'condition_1_7'},
      {order: '1.8', description: '已制定吊挂货物规则\\方法', field: 'condition_1_8'},
      {order: '1.9', description: '已明确货物吊运路线', field: 'condition_1_9'},
      {order: '1.10', description: '脱钩是否需要辅助用具', field: 'condition_1_10'},
      {order: '1.11', description: '有可能倾斜的带柄货物', field: 'condition_1_11'},
      {order: '1.12', description: '已检查放置地点、支撑物', field: 'condition_1_12'},
      {order: '1.13', description: '已落实作业区地下设施防护', field: 'condition_1_13'},
      {order: '1.14', description: '需要货物缓冲防震保护', field: 'condition_1_14'},
      {order: '1.15', description: '天气情况适合吊装', field: 'condition_1_15'},
      {order: '1.16', description: '夜间照明能保证作业需要', field: 'condition_1_16'},
      {order: '1.17', description: '需附安全方案；需附图纸', field: 'condition_1_17'},
      {order: '1.18', description: '需附应急方案并落实', field: 'condition_1_18'}
    ]
  },
  {
    title: "2.起重机及人员",
    field: "group2",
    conditions: [
      {order: '2.1', description: '已确定作业人员的任务', field: 'condition_2_1'},
      {order: '2.2', description: '已确定吊装作业负责人', field: 'condition_2_2'},
      {order: '2.3', description: '已对相关人员进行吊装交底培训', field: 'condition_2_3'},
      {order: '2.4', description: '起重司机身体状况良好', field: 'condition_2_4'},
      {order: '2.5', description: '指挥\\起重司机\\司索持证上岗', field: 'condition_2_5'},
      {order: '2.6', description: '起重操作室能看清指挥信号', field: 'condition_2_6'},
      {order: '2.7', description: '有克服吊装盲点的措施', field: 'condition_2_7'},
      {order: '2.8', description: '已明确吊装指挥人员', field: 'condition_2_8'},
      {order: '2.9', description: '已明确指挥信号', field: 'condition_2_9'},
      {order: '2.10', description: '采用无线电通讯工具', field: 'condition_2_10'},
      {order: '2.11', description: '吊装设备、安全装置、钢丝绳、揽风绳、链条、吊钩等,经日检可靠', field: 'condition_2_11'},
      {order: '2.12', description: '支腿处的地面平整、坚实', field: 'condition_2_12'},
      {order: '2.13', description: '支腿支撑加固已落实', field: 'condition_2_13'}
    ]
  },
  {
    title: "3.吊装区域",
    field: "group3",
    conditions: [
      {order: '3.1', description: '设路障 警戒线 警示灯', field: 'condition_3_1'},
      {order: '3.2', description: '是否需要梯子或脚手架', field: 'condition_3_2'},
      {order: '3.3', description: '警戒区域涵盖旋转半径', field: 'condition_3_3'},
      {order: '3.4', description: '已考虑辅助工具和设备', field: 'condition_3_4'},
      {order: '3.5', description: '吊装中有障碍，已定措施', field: 'condition_3_5'}
    ]
  },
  {
    title: "4.关键性吊装作业",
    field: "group4",
    conditions: [
      {order: '4.1', description: '已制定关键吊装安全方案', field: 'condition_4_1'},
      {order: '4.2', description: '已安排各方监护人', field: 'condition_4_2'},
      {order: '4.3', description: '输电线路距离符合安全要求', field: 'condition_4_3'},
      {order: '4.4', description: '已落实管道、线缆防护措施', field: 'condition_4_4'}
    ]
  }
]

// 响应式数据
const formData = ref({
  crane_model: '',
  owner_unit: '',
  site_leader_sign: '',
  operator: '',
  signalman: '',
  rigger: '',
  max_weight: 0,
  lifting_level: '',
  hazards: [],
  safety_conditions: initSafetyConditions(),
  ...props.formData
})

const isLoading = ref(false)
const users = ref([])
const liftingFormRef = ref(null)
const liftingLevels = ref(LIFTING_LEVELS)

// 初始化安全条件数据结构
function initSafetyConditions(initialData = {}) {
  const data = {}
  safetyConditionGroups.forEach(group => {
    group.conditions.forEach(condition => {
      data[condition.field] = initialData[condition.field] || ''
    })
  })
  return data
}

// 表单验证规则
const rules = {
  crane_model: [
    {required: true, message: '请输入起重机型号', trigger: 'blur'}
  ],
  owner_unit: [
    {required: true, message: '请输入所属单位', trigger: 'blur'}
  ],
  site_leader_sign: [
    {required: true, message: '请选择现场作业负责人', trigger: 'change'}
  ],
  operator: [
    {required: true, message: '请选择操作员', trigger: 'change'}
  ],
  signalman: [
    {required: true, message: '请选择指挥人员', trigger: 'change'}
  ],
  rigger: [
    {required: true, message: '请选择司索工', trigger: 'change'}
  ],
  max_weight: [
    {required: true, message: '请输入最大吊装质量', trigger: 'blur'},
    {type: 'number', min: 0, message: '吊装质量不能小于0', trigger: 'blur'}
  ],
  lifting_level: [
    {required: true, message: '请选择作业级别', trigger: 'change'}
  ],
  hazards: [
    {
      validator: (rule, value, callback) => {
        if (value.length === 0) {
          callback(new Error('至少需要选择一项危害识别'))
        } else {
          callback()
        }
      },
      trigger: 'change'
    }
  ],
  ...generateSafetyConditionRules()
}

// 生成安全条件验证规则
function generateSafetyConditionRules() {
  const rules = {}
  safetyConditionGroups.forEach(group => {
    group.conditions.forEach(condition => {
      rules[`safety_conditions.${condition.field}`] = [
        {required: true, message: '请确认安全条件', trigger: 'change'}
      ]
    })
  })
  return rules
}

// 获取用户列表
const fetchUsers = async () => {
  isLoading.value = true
  try {
    const result = await authHttp.getuserlist()
    users.value = result || []
  } catch (error) {
    console.error('获取用户列表失败:', error)
    ElMessage.error('获取用户列表失败，请重试')
  } finally {
    isLoading.value = false
  }
}

onMounted(fetchUsers)

// 监听表单变化
watch(formData, (newVal) => {
  emit('update:formData', newVal)
}, {deep: true})

// 表单验证
const validate = () => {
  return new Promise((resolve, reject) => {
    liftingFormRef.value.validate((valid) => {
      valid ? resolve() : reject(new Error('吊装作业表单验证失败'))
    })
  })
}

defineExpose({validate})
</script>