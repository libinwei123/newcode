<template>
  <el-form
      ref="baseFormRef"
      :model="computedFormData"
      :rules="rules"
      label-width="160px"
      label-position="left"
  >
    <div class="section-header">
      <h3>基础信息</h3>
    </div>

    <el-row :gutter="20">
      <el-col :span="12">
        <el-form-item label="单位工程名称" prop="project_name">
          <el-input
              v-model="computedFormData.project_name"
              placeholder="请输入单位工程名称"
              clearable
          />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="总承包商" prop="general_contractor">
          <el-select
              v-model="computedFormData.general_contractor"
              placeholder="请选择总承包商"
              filterable
              clearable
          >
            <el-option
                v-for="item in unitData"
                :key="item.id"
                :label="item.name"
                :value="item.id"
            />
          </el-select>
        </el-form-item>
      </el-col>
    </el-row>

    <el-row :gutter="20">
      <el-col :span="12">
        <el-form-item label="施工承包商" prop="construction_contractor">
          <el-select
              v-model="computedFormData.construction_contractor"
              placeholder="请选择施工承包商"
              filterable
              clearable
          >
            <el-option
                v-for="item in unitData"
                :key="item.id"
                :label="item.name"
                :value="item.id"
            />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="作业部位" prop="work_location">
          <el-select
              v-model="computedFormData.work_location"
              placeholder="请选择作业部位"
              filterable
              clearable
          >
            <el-option
                v-for="item in constructionAreaData"
                :key="item.id"
                :label="item.name"
                :value="item.id"
            />
          </el-select>
        </el-form-item>
      </el-col>
    </el-row>

    <el-row :gutter="20">
      <el-col :span="12">
        <el-form-item label="有效期开始" prop="valid_from">
          <el-date-picker
              v-model="computedFormData.valid_from"
              type="datetime"
              placeholder="选择日期时间"
              value-format="YYYY-MM-DD HH:mm:ss"
              format="YYYY-MM-DD HH:mm"
              style="width: 100%"
          />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="有效期结束" prop="valid_to">
          <el-date-picker
              v-model="computedFormData.valid_to"
              type="datetime"
              placeholder="选择日期时间"
              value-format="YYYY-MM-DD HH:mm:ss"
              format="YYYY-MM-DD HH:mm"
              style="width: 100%"
          />
        </el-form-item>
      </el-col>
    </el-row>

    <el-form-item label="作业内容" prop="work_content">
      <el-input
          v-model="computedFormData.work_content"
          type="textarea"
          :rows="3"
          placeholder="详细描述作业内容"
          show-word-limit
          maxlength="500"
          clearable
      />
    </el-form-item>
  </el-form>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import staffhttp from "@/api/staffhttp.js"

const props = defineProps({
  formData: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['update:formData'])

// 使用计算属性替代watch解决递归更新问题
const computedFormData = computed({
  get() {
    return props.formData
  },
  set(value) {
    emit('update:formData', value)
  }
})

// 本地数据存储
const unitData = ref([])
const constructionAreaData = ref([])

// 验证规则
const rules = {
  project_name: [
    { required: true, message: '请输入单位工程名称', trigger: 'blur' },
    { min: 2, max: 50, message: '长度在2到50个字符', trigger: 'blur' }
  ],
  general_contractor: [
    { required: true, message: '请选择总承包商', trigger: 'change' },
    {
      validator: (rule, value, callback) => {
        if (value === null || value === undefined || value === '') {
          callback(new Error('请选择有效的总承包商'));
        } else {
          callback();
        }
      },
      trigger: 'change'
    }
  ],
  construction_contractor: [
    { required: true, message: '请选择施工承包商', trigger: 'change' },
    {
      validator: (rule, value, callback) => {
        if (value === null || value === undefined || value === '') {
          callback(new Error('请选择有效的施工承包商'));
        } else {
          callback();
        }
      },
      trigger: 'change'
    }
  ],
  valid_from: [
    { required: true, message: '请选择有效期开始时间', trigger: 'change' },
    {
      validator: (rule, value, callback) => {
        if (!value) {
          callback(new Error('请选择有效的开始时间'));
        } else if (computedFormData.value.valid_to && new Date(value) >= new Date(computedFormData.value.valid_to)) {
          callback(new Error('开始时间必须早于结束时间'));
        } else {
          callback();
        }
      },
      trigger: 'change'
    }
  ],
  valid_to: [
    { required: true, message: '请选择有效期结束时间', trigger: 'change' },
    {
      validator: (rule, value, callback) => {
        if (!value) {
          callback(new Error('请选择有效的结束时间'));
        } else if (computedFormData.value.valid_from && new Date(value) <= new Date(computedFormData.value.valid_from)) {
          callback(new Error('结束时间必须晚于开始时间'));
        } else {
          callback();
        }
      },
      trigger: 'change'
    }
  ],
  work_location: [
    { required: true, message: '请选择作业部位', trigger: 'change' },
    {
      validator: (rule, value, callback) => {
        if (value === null || value === undefined || value === '') {
          callback(new Error('请选择有效的作业部位'));
        } else {
          callback();
        }
      },
      trigger: 'change'
    }
  ],
  work_content: [
    { required: true, message: '请输入作业内容', trigger: 'blur' },
    { min: 5, max: 500, message: '长度在5到500个字符', trigger: 'blur' }
  ]
}

// 验证日期时间格式
const isValidDateTime = (value) => {
  const regex = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/;
  return regex.test(value);
}

// 表单验证
const baseFormRef = ref(null)
const validate = () => {
  return new Promise((resolve, reject) => {
    baseFormRef.value.validate((valid) => {
      if (valid) {
        resolve();
      } else {
        reject(new Error('基础表单验证失败'));
      }
    })
  })
}

// 获取数据
const fetchData = async () => {
  try {
    const [departments, areas] = await Promise.all([
      staffhttp.getAllDepartment(),
      staffhttp.getConstructionArea()
    ]);
    unitData.value = departments;
    constructionAreaData.value = areas;
  } catch (error) {
    console.error('数据加载失败:', error);
  }
};

onMounted(() => {
  fetchData();
});

defineExpose({ validate })
</script>

<style scoped>
.section-header {
  margin: 20px 0 15px;
  padding-bottom: 10px;
  border-bottom: 1px solid #eee;
}

.section-header h3 {
  margin: 0;
  font-size: 18px;
  color: #409eff;
}

.el-form-item {
  margin-bottom: 22px;
}

.el-select, .el-date-editor {
  width: 100%;
}
</style>