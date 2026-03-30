<script setup>
import {ref, reactive, onMounted} from 'vue'
import {ElMessage, ElMessageBox} from 'element-plus'
import {Plus, Minus} from '@element-plus/icons-vue'
import workpermit from "@/api/workpermit.js";
import {useAuthStore} from "@/stores/auth.js";
import qr from "@/utils/qr.vue";

function getFormattedCurrentTime() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');

  return `${year}-${month}-${day} ${hours}:${minutes}`;
}

const authStore = useAuthStore()
// 生成token
let qrText = ref()
// console.log(token_message);
const formRef = ref()
let safetyId = 0
const defaultSafetyCount = 8

// 初始化表单数据
const initForm = () => ({
  createuser: authStore.user.realname,
  number: "",
  projectName: '',
  contractor: '',
  builder: '',
  validDate: '',
  guardian: '',
  operator: '',
  location: '',
  content: '',
  safetyMeasures: [
    createSafetyItem('具有已批准的消防安全制度、消防安全操作规程及火灾事故应急预案'),
    createSafetyItem('已对相关人员进行安全培训及交底'),
    createSafetyItem('配备足够的消防器材'),
    createSafetyItem('消除动火点周围易燃物，或采取覆盖、隔离等措施'),
    createSafetyItem('高处作业采取防火花飞源措施'),
    createSafetyItem('所有与动火部位连接的物料等管缆进行有效隔离，并经蒸汽吹扫数水洗合格'),
    createSafetyItem('乙炔气瓶（禁止卧放）、氧气瓶与火源间的距离不得少于10米'),
    createSafetyItem('其他安全措施')
  ],
  siteManager: '',
  applyDate: '',
  engineer: '',
  safetyEngineer: '',
  approveDate: '',
  applicant: '',
  approver: '',
  closeStatus: [],
  closeDate: ''
})

const createSafetyItem = (label) => ({
  id: safetyId++,
  label,
  value: ''
})

const form = reactive(initForm())

// 验证规则
const rules = reactive({
  projectName: [{required: true, message: '请输入工程名称', trigger: 'blur'}],
  contractor: [{required: true, message: '请输入总承包商', trigger: 'blur'}],
  builder: [{required: true, message: '请输入施工单位', trigger: 'blur'}],
  validDate: [{required: true, message: '请选择有效期', trigger: 'change'}],
  guardian: [{required: true, message: '请输入监护人', trigger: 'blur'}],
  operator: [{required: true, message: '请输入动火人员', trigger: 'blur'}],
  location: [{required: true, message: '请输入动火部位', trigger: 'blur'}],
  content: [{required: true, message: '请输入作业内容', trigger: 'blur'}],
  siteManager: [{required: true, message: '请输入现场负责人', trigger: 'blur'}],
  applyDate: [{required: true, message: '请选择申请日期', trigger: 'change'}],
  approveDate: [{required: true, message: '请选择批准日期', trigger: 'change'}],
  closeDate: [{required: true, message: '请选择关闭日期', trigger: 'change'}]
})

// 安全措施操作
const addSafety = () => {
  form.safetyMeasures.push(createSafetyItem('新增安全措施'))
}

const removeSafety = (index) => {
  form.safetyMeasures.splice(index, 1)
}

// 修改submitForm方法
const submitForm = async () => {
  try {
    await formRef.value.validate()

    // 构造提交数据（使用深拷贝避免响应式影响）
    const submitData = JSON.parse(JSON.stringify({
      ...form,
      // 处理时间格式
      validStart: form.validDate[0],
      validEnd: form.validDate[1],
      // 处理安全措施数据
      safetyMeasures: form.safetyMeasures.map(item => ({
        measure: item.label,
        status: item.value
      }))
    }))
    const username = authStore.user.realname
    const formattedTime = getFormattedCurrentTime();
    const token_message = username + "+" + formattedTime;
    // console.log(token_message);
    const token = await workpermit.encrypttoken({"message": token_message})
    qrText.value = import.meta.env.VITE_FONT_URL + "?token=" + token+"&auth="+authStore.token
    // qrText.value=import.meta.env.VITE_FONT_URL+"?auth="+authStore.token+""
    // console.log(qrText.value)
    dialogVisible.value = true
    // console.log("token", token)
    // 模拟提交到服务器（这里只做console输出）
    // console.log('提交数据：', submitData)
    await workpermit.addworkpermit(submitData)
    // 显示成功提示
    ElMessage.success('表单提交成功')

    // 实际项目中这里可以添加axios请求：
    // await axios.post('/api/permit', submitData)

  } catch (error) {
    if (!error) {
      ElMessage.error('请完善表单内容')
    }
  }
}

const saveDraft = () => {
  localStorage.setItem('permitDraft', JSON.stringify(form))
  ElMessage.success('草稿保存成功')
}

const loadDraft = () => {
  const draft = localStorage.getItem('permitDraft')
  if (draft) {
    try {
      const parsed = JSON.parse(draft)
      Object.assign(form, parsed)
      form.safetyMeasures = parsed.safetyMeasures.map(item =>
          ({...item, id: safetyId++})
      )
    } catch (e) {
      ElMessage.error('草稿加载失败')
    }
  }
}

const resetForm = () => {
  Object.assign(form, initForm())
  ElMessage.success('表单已重置')
}

const printForm = () => {
  window.print()
}

// 生命周期
onMounted(() => {
  loadDraft()
  // console.log(authStore.user.realname)
})
// console.log(authStore.token)
const dialogVisible = ref(false)
const handleClose = (done) => {
  ElMessageBox.confirm('确定要关闭吗')
      .then(() => {
        done()
      })
      .catch(() => {
        // catch error
      })
}

</script>

<template>
  <div class="permit-container">
    <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-width="160px"
        class="permit-form"
        label-position="top"
    >
      <!-- 标题 -->
      <h1 class="form-title">泸州长江经济开发区石洞污水处理厂项目（一阶段）</h1>
      <h2 class="sub-title">动火作业许可证</h2>

      <!-- 基础信息 -->
      <div class="section-block">
        <el-row :gutter="30">
          <el-col :span="12">
            <el-form-item label="创建人" prop="createuser">
              <el-input v-model="form.createuser" disabled/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="作业票编号" prop="numbeer">
              <el-input v-model="form.number" disabled/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="单项工程名称" prop="projectName">
              <el-input v-model="form.projectName" placeholder="请输入工程名称"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="总承包商" prop="contractor">
              <el-input v-model="form.contractor" placeholder="请输入总承包商名称"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="施工承包商" prop="builder">
              <el-input v-model="form.builder" placeholder="请输入施工单位"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <!-- 有效期字段部分 -->
            <el-form-item label="有效期" prop="validDate">
              <el-date-picker
                  v-model="form.validDate"
                  type="datetimerange"
                  range-separator="至"
                  start-placeholder="开始日期时间"
                  end-placeholder="结束日期时间"
                  value-format="YYYY年MM月DD日 HH:mm"
                  format="YYYY年MM月DD日 HH:mm"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </div>

      <!-- 动火信息 -->
      <div class="section-block danger-block">
        <el-row :gutter="30">
          <el-col :span="8">
            <el-form-item label="监护人" prop="guardian">
              <el-input v-model="form.guardian" placeholder="监护人姓名"/>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="动火人员" prop="operator">
              <el-input v-model="form.operator" placeholder="操作人员姓名"/>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="动火部位" prop="location">
              <el-input v-model="form.location" placeholder="具体作业位置"/>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="作业内容" prop="content">
              <el-input
                  v-model="form.content"
                  type="textarea"
                  :rows="3"
                  placeholder="详细作业内容描述"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </div>

      <!-- 安全措施 -->
      <div class="section-block safety-block">
        <h3 class="section-title">主要安全措施</h3>
        <div v-for="(item, index) in form.safetyMeasures" :key="item.id" class="safety-item">
          <div class="measure-index">{{ index + 1 }}.</div>
          <el-form-item
              :label="item.label"
              :prop="`safetyMeasures.${index}.value`"
              :rules="[{ required: true, message: '必须选择一项' }]"
          >
            <el-radio-group v-model="item.value">
              <el-radio-button label="是" class="safe-radio"/>
              <el-radio-button label="否" class="danger-radio"/>
              <el-radio-button label="不涉及" class="neutral-radio"/>
            </el-radio-group>
            <el-button
                v-if="index >= defaultSafetyCount"
                @click="removeSafety(index)"
                type="danger"
                :icon="Minus"
                circle
                class="ml-2"
            />
          </el-form-item>
        </div>

        <!--      &lt;!&ndash; 审批信息 &ndash;&gt;-->
        <!--      <div class="section-block approval-block">-->
        <!--        <el-row :gutter="30">-->
        <!--          <el-col :span="8">-->
        <!--            <el-form-item label="作业现场负责人" prop="siteManager">-->
        <!--              <el-input v-model="form.siteManager" placeholder="负责人姓名" />-->
        <!--            </el-form-item>-->
        <!--            <el-form-item label="申请日期" prop="applyDate">-->
        <!--              <el-date-picker-->
        <!--                  v-model="form.applyDate"-->
        <!--                  type="date"-->
        <!--                  value-format="YYYY-MM-DD"-->
        <!--                  style="width: 100%"-->
        <!--              />-->
        <!--            </el-form-item>-->
        <!--          </el-col>-->
        <!--          <el-col :span="8">-->
        <!--            <el-form-item label="主管工程师" prop="engineer">-->
        <!--              <el-input v-model="form.engineer" placeholder="工程师姓名" />-->
        <!--            </el-form-item>-->
        <!--            <el-form-item label="安全工程师" prop="safetyEngineer">-->
        <!--              <el-input v-model="form.safetyEngineer" placeholder="安全工程师姓名" />-->
        <!--            </el-form-item>-->
        <!--          </el-col>-->
        <!--          <el-col :span="8">-->
        <!--            <el-form-item label="批准日期" prop="approveDate">-->
        <!--              <el-date-picker-->
        <!--                  v-model="form.approveDate"-->
        <!--                  type="date"-->
        <!--                  value-format="YYYY-MM-DD"-->
        <!--                  style="width: 100%"-->
        <!--              />-->
        <!--            </el-form-item>-->
        <!--          </el-col>-->
        <!--        </el-row>-->
      </div>

      <!--      &lt;!&ndash; 关闭信息 &ndash;&gt;-->
      <!--      <div class="section-block close-block">-->
      <!--        <el-row :gutter="30">-->
      <!--          <el-col :span="12">-->
      <!--            <el-form-item label="申请人" prop="applicant">-->
      <!--              <el-input v-model="form.applicant" placeholder="申请人姓名" />-->
      <!--            </el-form-item>-->
      <!--            <el-form-item label="批准人" prop="approver">-->
      <!--              <el-input v-model="form.approver" placeholder="批准人姓名" />-->
      <!--            </el-form-item>-->
      <!--          </el-col>-->
      <!--          <el-col :span="12">-->
      <!--            <el-form-item label="关闭确认" prop="closeStatus">-->
      <!--              <el-checkbox-group v-model="form.closeStatus">-->
      <!--                <el-checkbox label="许可证到期，同意关闭" />-->
      <!--                <el-checkbox label="工作完成，已确认现场安全" />-->
      <!--              </el-checkbox-group>-->
      <!--            </el-form-item>-->
      <!--            <el-form-item label="关闭日期" prop="closeDate">-->
      <!--              <el-date-picker-->
      <!--                  v-model="form.closeDate"-->
      <!--                  type="date"-->
      <!--                  value-format="YYYY-MM-DD"-->
      <!--                  style="width: 100%"-->
      <!--              />-->
      <!--            </el-form-item>-->
      <!--          </el-col>-->
      <!--        </el-row>-->
      <!--      </div>-->

      <!-- 操作按钮 -->
      <div class="action-buttons">
        <el-button type="primary" @click="submitForm">提交申请</el-button>
        <el-button @click="saveDraft">保存草稿</el-button>
        <el-button @click="printForm">打印表单</el-button>
        <el-button @click="resetForm">重置表单</el-button>
      </div>

      <!-- 备注 -->
      <div class="remark">
        <el-alert type="info" :closable="false">
          注：此许可证一式两份，施工承包商、项目安全管理部各保存一份
        </el-alert>
      </div>
    </el-form>
  </div>
  <!-- 父组件中修改 el-dialog 控制逻辑 -->
  <el-dialog
      v-if="dialogVisible"
      :model-value="dialogVisible"
      @update:model-value="val => dialogVisible = val"
      title="请扫码签字"
      width="500"
  >
    <qr :url="qrText"/> <!-- 直接传递 qrText，无需 .value -->
  </el-dialog>
</template>


<style scoped>
.permit-container {
  max-width: 1200px;
  margin: 2rem auto;
  padding: 2rem;
  background: #ffffff;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
}

.form-title {
  text-align: center;
  color: #303133;
  font-size: 24px;
  margin-bottom: 8px;
}

.sub-title {
  text-align: center;
  color: #f56c6c;
  font-size: 32px;
  margin-bottom: 2rem;
}

.section-block {
  padding: 24px;
  margin-bottom: 24px;
  border: 1px solid #ebeef5;
  border-radius: 8px;

  &.danger-block {
    border-left: 4px solid #f56c6c;
    background: #fef0f0;
  }

  &.safety-block {
    border-left: 4px solid #67c23a;
    background: #f0f9eb;
  }

  &.approval-block {
    border-left: 4px solid #409eff;
    background: #ecf5ff;
  }
}

.section-title {
  font-size: 18px;
  color: #67c23a;
  margin-bottom: 20px;
  font-weight: 600;
}

.safety-item {
  display: flex;
  align-items: center;
  margin-bottom: 16px;
  padding: 12px;
  background: #ffffff;
  border-radius: 4px;

  .measure-index {
    font-weight: bold;
    color: #409eff;
    margin-right: 12px;
    min-width: 30px;
  }

  :deep(.el-form-item) {
    margin-bottom: 0;
    flex-grow: 1;
  }
}

.add-button {
  margin-top: 12px;
}

.action-buttons {
  text-align: center;
  margin: 24px 0;
}

.remark {
  margin-top: 24px;
}

@media print {
  .permit-container {
    box-shadow: none;
    padding: 0;
  }

  .action-buttons {
    display: none;
  }

  .section-block {
    page-break-inside: avoid;
    border: 1px solid #ddd !important;
  }

  .sub-title {
    color: #000;
  }
}
</style>