<script setup>
import {computed} from 'vue'
import {ElButton, ElForm, ElInput} from "element-plus";
import {ref, reactive } from 'vue';

const props = defineProps(['modelValue'])
const emit = defineEmits(['update:modelValue'])

const form = computed({
  get: () => props.modelValue || {},
  set: (value) => emit('update:modelValue', value)
})

const formRef = ref(null);
const showSummary = ref(true);

// 表单数据
const forms = reactive({
  measure1: '',
  measure2: '',
  measure3: '',
  measure4: '',
  measure5: '',
  measure6: '',
  measure7: '',
  measure8: '',
  otherMeasureText: ''
});

// 选项配置
const options = [
  {label: '是', value: 'yes'},
  {label: '否', value: 'no'},
  {label: '不涉及', value: 'not_involved'}
];

// 安全措施列表
const safetyMeasures = [
  {order: '1', description: '具有已批准的消防安全制度、消防安全操作规程及火灾事故应急预案。', field: 'measure1'},
  {order: '2', description: '已对相关人员进行安全培训及交底。', field: 'measure2'},
  {order: '3', description: '配备足够的消防器材。', field: 'measure3'},
  {order: '4', description: '清除动火点周围易燃物，或采取覆盖、隔离等措施。', field: 'measure4'},
  {order: '5', description: '高处作业采取防火花飞溅措施。', field: 'measure5'},
  {order: '6', description: '所有与动火部位连接的物料等管线进行有效隔离，并经蒸汽吹扫或水洗合格。', field: 'measure6'},
  {order: '7', description: '乙炔气瓶(禁止卧放)、氧气瓶与火源间的距离不得少于10米。', field: 'measure7'},
  {order: '8', description: '其他安全措施：', field: 'measure8'}
];

// 计算属性：生成摘要项目
const summaryItems = computed(() => {
  return safetyMeasures.map(item => {
    return {
      order: item.order,
      description: item.description,
      status: form[item.field] || 'pending'
    };
  });
});

// 获取状态标签
const getStatusLabel = (status) => {
  const statusMap = {
    'yes': '已落实',
    'no': '未落实',
    'not_involved': '不涉及',
    'pending': '未选择'
  };
  return statusMap[status] || status;
};

// 获取状态颜色
const getStatusColor = (status) => {
  const colorMap = {
    'yes': '#67c23a',
    'no': '#f56c6c',
    'not_involved': '#909399',
    'pending': '#e6a23c'
  };
  return colorMap[status] || '#909399';
};

// 获取状态点样式
const getStatusDotClass = (status) => {
  if (status === 'yes') return 'dot-green';
  if (status === 'no') return 'dot-red';
  return 'dot-gray';
};

// 切换摘要显示
const toggleSummary = () => {
  showSummary.value = !showSummary.value;
};

// 提交表单
const submitForm = () => {
  // 在实际应用中，这里会发送表单数据到后端
  const incomplete = safetyMeasures.some(item => !form[item.field]);

  if (incomplete) {
    alert('请完成所有安全措施的选择后再提交！');
    return;
  }

  alert('安全措施表单已提交！');
  // console.log('表单数据:', JSON.stringify(form, null, 2));
};

// 重置表单
const resetForm = () => {
  Object.keys(form).forEach(key => {
    form[key] = '';
  });
};
</script>
<template>
  <div class="safety-form-container">
    <div class="form-header">
      <h1>安全措施检查表</h1>
      <p>请根据实际情况选择每项安全措施的落实情况</p>
    </div>

    <el-form :model="forms" ref="formRef">
      <div v-for="(item, index) in safetyMeasures" :key="item.field" class="safety-item">
        <div class="item-title">
          <span class="item-number">{{ item.order }}</span>
          {{ item.description }}
        </div>

        <div class="radio-group">
          <div v-for="option in options"
               :key="option.value"
               class="radio-item"
               :class="{ selected: forms[item.field] === option.value }"
               @click="forms[item.field] = option.value">
            <div class="custom-radio"></div>
            <span class="radio-label">{{ option.label }}</span>
          </div>
        </div>

        <!-- 其他安全措施的额外输入框 -->
        <div v-if="item.field === 'measure8'" class="other-input">
          <el-input
              v-model="forms.otherMeasureText"
              placeholder="请填写具体的安全措施"
              type="textarea"
              :autosize="{ minRows: 3, maxRows: 6 }"
              clearable>
          </el-input>
        </div>
      </div>

<!--      &lt;!&ndash; 状态摘要 &ndash;&gt;-->
<!--      <div class="status-summary" v-if="showSummary">-->
<!--        <div class="status-title">安全措施状态概览：</div>-->
<!--        <div class="status-item" v-for="(item, index) in summaryItems" :key="index">-->
<!--          <div class="status-dot" :class="getStatusDotClass(item.status)"></div>-->
<!--          <div>{{ item.order }}. {{ item.description }} - -->
<!--            <span :style="{ color: getStatusColor(item.status) }">-->
<!--              {{ getStatusLabel(item.status) }}-->
<!--            </span>-->
<!--          </div>-->
<!--        </div>-->
<!--      </div>-->

<!--      <div class="form-actions">-->
<!--        <el-button class="submit-btn" @click="submitForm">提交表单</el-button>-->
<!--        <el-button class="reset-btn" @click="resetForm">重置表单</el-button>-->
<!--        <el-button class="reset-btn" @click="toggleSummary">-->
<!--          {{ showSummary ? '隐藏概览' : '显示概览' }}-->
<!--        </el-button>-->
<!--      </div>-->
    </el-form>

    <div class="footer-note">
      <p>重要提示：请确保所有安全措施已落实到位，保障作业安全</p>
    </div>
  </div>
</template>


<style scoped>
body {
  font-family: 'Microsoft YaHei', sans-serif;
  background-color: #f5f7fa;
  margin: 0;
  padding: 20px;
  color: #333;
}

.safety-form-container {
  max-width: 1000px;
  margin: 0 auto;
  background: white;
  border-radius: 10px;
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
  padding: 25px 30px;
}

.form-header {
  text-align: center;
  margin-bottom: 25px;
  border-bottom: 2px solid #409eff;
  padding-bottom: 15px;
}

.form-header h1 {
  color: #1a3a5f;
  margin-bottom: 5px;
}

.form-header p {
  color: #666;
  margin-top: 5px;
}

.safety-item {
  padding: 15px;
  margin-bottom: 15px;
  border-radius: 8px;
  background: #f8fafc;
  border-left: 4px solid #409eff;
  transition: all 0.3s ease;
}

.safety-item:hover {
  background: #ecf5ff;
  transform: translateY(-2px);
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
}

.item-title {
  display: flex;
  align-items: center;
  margin-bottom: 12px;
  font-weight: 500;
  font-size: 16px;
  color: #1a3a5f;
}

.item-number {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  background: #409eff;
  color: white;
  border-radius: 50%;
  margin-right: 12px;
  font-weight: bold;
}

.radio-group {
  display: flex;
  gap: 20px;
  margin-left: 40px;
}

.radio-item {
  display: flex;
  align-items: center;
  cursor: pointer;
}

.radio-label {
  margin-left: 6px;
  font-size: 15px;
}

.custom-radio {
  width: 18px;
  height: 18px;
  border: 2px solid #dcdfe6;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.radio-item.selected .custom-radio {
  border-color: #409eff;
  background: #409eff;
}

.radio-item.selected .custom-radio::after {
  content: '';
  display: block;
  width: 8px;
  height: 8px;
  background: white;
  border-radius: 50%;
}

.other-input {
  margin-top: 15px;
  margin-left: 40px;
  width: 80%;
}

.form-actions {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 30px;
  padding-top: 20px;
  border-top: 1px solid #ebeef5;
}

.submit-btn, .reset-btn {
  padding: 12px 35px;
  font-size: 16px;
  border-radius: 6px;
  font-weight: 500;
}

.submit-btn {
  background: linear-gradient(135deg, #409eff, #1a73e8);
  color: white;
  border: none;
}

.reset-btn {
  background: white;
  color: #606266;
  border: 1px solid #dcdfe6;
}

.status-summary {
  margin-top: 25px;
  padding: 15px;
  background: #f0f9eb;
  border-radius: 6px;
  border-left: 4px solid #67c23a;
}

.status-title {
  font-weight: bold;
  margin-bottom: 10px;
  color: #67c23a;
}

.status-item {
  display: flex;
  align-items: center;
  margin: 8px 0;
}

.status-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  margin-right: 10px;
}

.dot-green {
  background: #67c23a;
}

.dot-red {
  background: #f56c6c;
}

.dot-gray {
  background: #909399;
}

.footer-note {
  text-align: center;
  margin-top: 25px;
  color: #909399;
  font-size: 14px;
}
</style>
<!--<template>-->
<!--  <div class="extension-form">-->
<!--    <el-row :gutter="20">-->
<!--      <el-col :span="12">-->
<!--        <el-form-item label="动火级别" required>-->
<!--          <el-select v-model="form.hotwork_level" placeholder="请选择动火级别">-->
<!--            <el-option label="特级" value="special" />-->
<!--            <el-option label="一级" value="first" />-->
<!--            <el-option label="二级" value="second" />-->
<!--          </el-select>-->
<!--        </el-form-item>-->
<!--      </el-col>-->
<!--      <el-col :span="12">-->
<!--        <el-form-item label="需气体检测">-->
<!--          <el-switch v-model="form.gas_test_required" />-->
<!--        </el-form-item>-->
<!--      </el-col>-->
<!--    </el-row>-->

<!--    <el-form-item label="防火措施" required>-->
<!--      <el-input-->
<!--          v-model="form.fire_protection"-->
<!--          type="textarea"-->
<!--          :rows="3"-->
<!--          placeholder="详细描述防火措施"-->
<!--      />-->
<!--    </el-form-item>-->

<!--    <el-row :gutter="20">-->
<!--      <el-col :span="12">-->
<!--        <el-form-item label="监火人" required>-->
<!--          <el-input v-model="form.fire_watch" placeholder="输入监火人姓名" />-->
<!--        </el-form-item>-->
<!--      </el-col>-->
<!--      <el-col :span="12">-->
<!--        <el-form-item label="灭火器到位">-->
<!--          <el-switch v-model="form.fire_extinguishers" />-->
<!--        </el-form-item>-->
<!--      </el-col>-->
<!--    </el-row>-->

<!--    <el-form-item label="气体检测结果" v-if="form.gas_test_required">-->
<!--      <el-input-->
<!--          v-model="form.gas_test_result"-->
<!--          type="textarea"-->
<!--          :rows="2"-->
<!--          placeholder="输入气体检测结果"-->
<!--      />-->
<!--    </el-form-item>-->
<!--  </div>-->
<!--</template>-->


<!--<style scoped>-->
<!--.extension-form {-->
<!--  padding: 16px;-->
<!--  background-color: #f8f9fa;-->
<!--  border-radius: 4px;-->
<!--}-->
<!--</style>-->