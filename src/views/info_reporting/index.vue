<script setup name="info_reporting">
import {onMounted, ref, reactive} from "vue";
import staffhttp from "@/api/staffhttp.js";
import {ElMessage, ElLoading, ElMessageBox} from "element-plus";
import {Plus} from "@element-plus/icons-vue";
import {Message} from '@element-plus/icons-vue'

// 环境变量配置
const BASE_URL = import.meta.env.VITE_BASE_URL;
const API_PREFIX = import.meta.env.VITE_API_PREFIX || '';

// 表单验证规则（保持不变）
const rules = {
  position: [{required: true, message: '请选择岗位', trigger: 'change'}],
  unit: [{required: true, message: '请选择单位', trigger: 'change'}],
  team: [{required: true, message: '请选择班组', trigger: 'change'}],
  phone: [
    {required: true, message: '请输入联系电话', trigger: 'blur'},
    {pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号码', trigger: 'blur'}
  ],
};

// 数据初始化（保持不变）
const form = reactive({
  position: "",       // 岗位
  unit: "",           // 单位
  team: "",           // 班组
  phone: "",          // 电话
  address: "",        // 地址
  birth: "",          // 出生日期
  idnum: "",          // 身份证号码
  name: "",           // 姓名
  sex: "",            // 性别
  id_photo_front: "", // 身份证正面照片存储名称
  nation: "",         // 民族
  authority: "",      // 身份证发证机关
  validdate: "",      // 有效期
  id_photo_back: "",  // 身份证背面照片存储名称
  cardno: "",         // 银行卡号
  bankinfo: "",       // 银行信息
  bank_card_front: "", // 银行卡照片
  medical_certificate: "", // 新增：体检证明文件存储名称（与后端字段对应）
  special_cert_image: "" // 新增：特种作业操作证文件存储名称（与后端字段对应）

});

// 上传文件列表状态（保持不变）
const uploadFiles = reactive({
  idFront: [],
  idBack: [],
  bankCard: [],
  medical_certificate: [], // 新增：体检证明文件列表
  special_cert_image: [] // 新增：特种作业操作证文件列表
});

// 组件状态管理（保持不变）
const state = reactive({
  positions: [],
  units: [],
  teams: [],
  teamdisplay: false,
  uploadDisabled: false,
  loading: false,
  formLoading: false,
  positionName: '',
  unitName: '',
  teamName: '',
  isSpecialJob: false // 新增：标记当前是否为特种作业岗位
});

// 上传配置（保持不变）
const uploadConfig = ref([
  {
    field: 'idFront',
    action: `${BASE_URL}${API_PREFIX}/identification/idcardocr/`,
    limit: 'image/*',
    size: 5,
    label: "身份证正面",
    required: true
  },
  {
    field: 'idBack',
    action: `${BASE_URL}${API_PREFIX}/identification/idcardbackocr/`,
    limit: 'image/*',
    size: 5,
    label: "身份证背面",
    required: true
  },
  {
    field: 'bankCard',
    action: `${BASE_URL}${API_PREFIX}/identification/bankcardocr/`,
    limit: 'image/*',
    size: 5,
    label: "银行卡照片",
    required: true
  },
  {
    field: 'medical_certificate',
    action: `${BASE_URL}${API_PREFIX}/identification/medicalreport/`,
    limit: 'image/*,.pdf',
    size: 10,
    label: "体 检 证 明 ",
    required: true
  },
  {
    field: 'special_cert_image',
    action: `${BASE_URL}${API_PREFIX}/identification/special_cert_image/`,
    limit: 'image/*,.pdf',
    size: 10,
    label: "特种作业人员操作证",
    required: () => state.isSpecialJob
  }
]);

// 获取表单实例（关键：用于表单验证）
const formRef = ref(null);

// 初始化数据加载（保持不变）
onMounted(async () => {
  await fetchInitialData();
});

// 获取初始数据（保持不变）
const fetchInitialData = async () => {
  state.formLoading = true;
  try {
    const [positionsResult, unitsResult] = await Promise.all([
      staffhttp.getPositionList(),
      staffhttp.getAllDepartment()
    ]);
    state.positions = positionsResult.positions?.results || [];
    state.units = unitsResult || [];
    console.log('state.units', state.units);
  } catch (error) {
    console.error("获取初始化数据失败:", error);
    ElMessage.error("数据加载失败，请刷新页面重试");
  } finally {
    state.formLoading = false;
  }
};

// 岗位变更处理（保持不变）
// 岗位变更处理（新增 isSpecialJob 状态更新）
const handlePositionChange = (value) => {
  const selectedPosition = state.positions.find(item => item.id === value);
  state.positionName = selectedPosition?.name || '';
  // 关键：根据选中岗位的 employee_type 判断是否为特种作业
  state.isSpecialJob = selectedPosition?.employee_type === 'special';
  // 可选：若切换为非特种作业，清空特种作业操作证的已上传文件
  if (!state.isSpecialJob) {
    uploadFiles.special_cert_image = [];
  }
};

// 单位变更处理（保持不变）
const handleUnitChange = (value) => {
  const selectedUnit = state.units.find(item => item.id === value);
  state.teams = selectedUnit?.team || [];
  state.teamdisplay = state.teams.length > 0;
  state.unitName = selectedUnit?.name || '';
  form.team = "";
  state.teamName = '';
};

// 班组变更处理（保持不变）
const handleTeamChange = (value) => {
  const selectedTeam = state.teams.find(item => item.id === value);
  state.teamName = selectedTeam?.name || '';
};

// 上传前验证（修复版：正确解析格式限制）
const beforeUpload = (file, field) => {
  const config = uploadConfig.value.find(item => item.field === field);

  // 解析格式限制字符串为正则表达式
  const allowedTypes = config.limit.split(',').map(type => {
    // 处理image/*这样的格式
    if (type.includes('*')) {
      return type.replace('*', '.*').replace('/', '\\/');
    }
    // 处理.pdf这样的文件扩展名
    if (type.startsWith('.')) {
      return `application\\/${type.substring(1)}|${type}$`;
    }
    return type;
  }).join('|');

  // 创建正则表达式
  const typeRegex = new RegExp(`^(${allowedTypes})$`, 'i');

  // 检查MIME类型或文件名
  const isAllowedType = typeRegex.test(file.type) ||
      typeRegex.test(file.name.split('.').pop());

  // 1. 格式验证失败
  if (!isAllowedType) {
    ElMessage.error(`只能上传${config.limit}格式文件`);
    uploadFiles[field] = [];
    return false;
  }

  // 2. 大小验证失败
  const isLtMaxSize = file.size / 1024 / 1024 < config.size;
  if (!isLtMaxSize) {
    ElMessage.error(`文件大小不能超过${config.size}MB`);
    uploadFiles[field] = [];
    return false;
  }

  state.uploadDisabled = true;
  return true;
};
// 上传成功处理（保持不变）
const handleIdUploadSuccess = (response, file, fileList, item) => {
  state.uploadDisabled = false;
  console.log('上传成功后的fileList:', fileList); // 新增这行
  uploadFiles[item.field] = fileList;
  const fieldMappings = {
    idFront: {
      name: 'name',
      sex: 'sex',
      nation: 'nation',
      address: 'address',
      birth: 'birth',
      idnum: 'idnum',
      id_photo_front: 'id_photo_front'
    },
    idBack: {authority: 'authority', validdate: 'validdate', id_photo_back: 'id_photo_back'},
    bankCard: {cardno: 'cardno', bankinfo: 'bankinfo', bank_card_front: 'bank_card_front'},
    medical_certificate: {medical_certificate: 'medical_certificate'}, // 新增：体检证明文件名称映射
    special_cert_image: {special_cert_image: 'special_cert_image'}

  };
  const mappings = fieldMappings[item.field];
  if (mappings && response) {
    Object.keys(mappings).forEach(key => {
      if (response[key] !== undefined) {
        form[mappings[key]] = response[key];
      }
    });
  }
  ElMessage.success(`${file.name} 上传识别成功`);
};

// 上传失败处理（保持不变）
const handleUploadError = (error, file) => {
  state.uploadDisabled = false;
  // 解析错误信息中的JSON字符串
  const errorData = JSON.parse(error.message);
  // 提取detail内容
  const detail = errorData.detail;
  console.log(detail); // 输出："上传的图片不符合要求，请上传正确的身份证正面照片"
  // 处理解析失败的情况
  // console.log('error:', error);
  // const errorMsg = error.response?.data?.message || '服务器错误';
  ElMessage.error(`${file.name} 上传失败: ${detail}`);
};

// 预览文件（保持不变）
const handlePreview = (file) => {
};

// 移除文件（保持不变）
// 移除文件（优化版）
// 移除文件（带确认弹窗版）
// 移除文件（修复版：删除手动 push 逻辑）
const handleRemove = (file, fileList, field) => {
  ElMessageBox.confirm(
      `确定要删除 ${file.name} 吗？`,
      '确认删除',
      {
        confirmButtonText: '确认',
        cancelButtonText: '取消',
        type: 'warning'
      }
  ).then(() => {
    // 用户确认删除：更新文件列表（正常逻辑）
    uploadFiles[field] = fileList;
    ElMessage.success(`已删除 ${file.name}`);
    state.uploadDisabled = false;
  }).catch(() => {
    // 用户取消删除：仅提示，不修改文件列表（删除错误的 push 逻辑）
    ElMessage.info('已取消删除');
    // 关键：移除 fileList.push(file)，避免手动篡改列表状态
  });
};
// 检查是否所有必填文件都已上传（保持不变）
// 检查是否所有必填文件都已上传 - 关键修改点
const checkRequiredFiles = () => {
  return uploadConfig.value.every(config => {
    // 处理动态必填项：如果是函数则执行，否则使用布尔值
    const isRequired = typeof config.required === 'function'
        ? config.required()
        : config.required;

    // 非必填项直接通过验证
    if (!isRequired) {
      return true;
    }

    // 必填项检查是否已上传
    return uploadFiles[config.field] && uploadFiles[config.field].length > 0;
  });
};

// 生成确认信息HTML（保持不变）
const generateConfirmMessage = () => {
  return `
    <div style="max-height: 400px; overflow-y: auto; padding-right: 10px;">
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <th style="text-align: left; padding: 8px; border-bottom: 1px solid #eee; width: 30%;">信息项</th>
          <th style="text-align: left; padding: 8px; border-bottom: 1px solid #eee; width: 70%;">内容</th>
        </tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;">姓名</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${form.name || '-'}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;">性别</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${form.sex || '-'}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;">民族</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${form.nation || '-'}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;">出生日期</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${form.birth || '-'}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;">身份证号</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${form.idnum || '-'}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;">住址</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${form.address || '-'}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;">身份证发证机关</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${form.authority || '-'}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;">身份证有效期</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${form.validdate || '-'}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;">联系电话</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${form.phone || '-'}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;">单位</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${state.unitName || '-'}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;">岗位</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${state.positionName || '-'}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;">班组</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${state.teamName || '-'}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;">银行信息</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${form.bankinfo || '-'}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;">银行卡号</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${form.cardno || '-'}</td></tr>
      </table>
    </div>
  `;
};

// 提交表单（重点修复：表单验证逻辑）
const submitForm = async () => {
  // 1. 验证表单实例是否存在
  if (!formRef.value) {
    ElMessage.error('表单加载异常，请刷新页面');
    return;
  }

  // 2. 执行表单验证（关键修复：必须通过表单实例调用validate方法）
  try {
    await formRef.value.validate(); // 触发验证，若验证失败会进入catch
  } catch (err) {
    // console.error('表单验证失败:', err);
    ElMessage.error('请完善必填项并修正错误后提交');
    return; // 验证失败则终止提交
  }

  // 3. 验证文件上传
  if (!checkRequiredFiles()) {
    ElMessage.warning('请上传所有必填的证件照片');
    return;
  }

  // 4. 显示确认弹窗
  try {
    await ElMessageBox.confirm(
        generateConfirmMessage(),
        '确认提交',
        {
          confirmButtonText: '确认',
          cancelButtonText: '取消',
          type: 'info',
          dangerouslyUseHTMLString: true,
          center: true,
          width: '600px'
        }
    );

    // 5. 用户确认后提交数据
    const loading = ElLoading.service({
      lock: true,
      text: '正在提交数据...',
      background: 'rgba(0, 0, 0, 0.7)'
    });

    try {
      const response = await staffhttp.submitEmployeeInfo(form);
      ElMessage.success('信息提交成功！');
      resetForm(); // 重置表单
    } catch (error) {
      console.log(error)
      // const errorMsg = error.response?.data?.error || error.data?.error || '服务器错误';
      ElMessage.error(`提交失败: ${error}`);
    } finally {
      loading.close();
    }
  } catch (error) {
    // 用户取消提交
    ElMessage.info('已取消提交');
  }
};

// 重置表单（修复：使用表单实例重置）
const resetForm = () => {
  if (formRef.value) {
    formRef.value.resetFields(); // 重置表单字段
  }

  // 清空上传文件
  uploadConfig.value.forEach(config => {
    uploadFiles[config.field] = [];
  });

  // 重置名称记录
  state.positionName = '';
  state.unitName = '';
  state.teamName = '';

  ElMessage.info('表单已重置');
};


const logItem = (item) => {
  console.log('当前循环的item:', item.field);
};
</script>

<template>
  <div class="info-reporting-container">
    <div class="form-header">
      <h2>员工信息收集表</h2>
      <p>请完善您的个人信息，带 <span class="required">*</span> 为必填项</p>
    </div>

    <!-- 关键：表单ref必须绑定到formRef -->
    <el-form
        direction="vertical"
        :model="form"
        :rules="rules"
        ref="formRef"
        :disabled="state.formLoading"
    >
      <el-card>
        <template #header><span>基本信息</span></template>

        <el-form-item label="岗位" prop="position">
          <el-select
              v-model="form.position"
              placeholder="请选择岗位"
              @change="handlePositionChange"
              clearable
          >
            <el-option
                v-for="item in state.positions"
                :key="item.id"
                :label="item.name"
                :value="item.id"
            />
          </el-select>
        </el-form-item>

        <el-form-item label="单位" prop="unit">
          <el-select
              v-model="form.unit"
              placeholder="请选择单位"
              @change="handleUnitChange"
              clearable
          >
            <el-option
                v-for="item in state.units"
                :key="item.id"
                :label="item.name"
                :value="item.id"
            />
          </el-select>
        </el-form-item>

        <el-form-item label="班组" prop="team" v-show="state.teamdisplay">
          <el-select
              v-model="form.team"
              placeholder="请选择班组"
              clearable
              @change="handleTeamChange"
          >
            <el-option
                v-for="item in state.teams"
                :key="item.id"
                :label="item.name"
                :value="item.id"
            />
          </el-select>
        </el-form-item>

        <el-form-item label="联系电话" prop="phone">
          <el-input
              v-model="form.phone"
              placeholder="请输入手机号码"
              maxlength="11"
              clearable
          />
        </el-form-item>

      </el-card>

      <el-card class="mt-4">
        <template #header><span>相关证件上传</span></template>

        <el-form-item
            v-for="(item, index) in uploadConfig"
            :label="`${item.label} ${item.required ? '*' : ''}`"
            :key="item.field"
            v-show="item.field !== 'special_cert_image' || state.isSpecialJob"
        >
          <el-upload
              :ref="`uploadRef-${item.field}`"
              :action="item.action"
              :before-upload="(file) => beforeUpload(file, item.field)"
              :on-success="(response, file, fileList) => handleIdUploadSuccess(response, file, fileList, item)"
              :on-error="handleUploadError"
              :on-preview="handlePreview"
              :on-remove="(file, fileList) => { console.log('删除事件触发'); handleRemove(file, fileList, item.field) }"
              :file-list="uploadFiles[item.field]"
              :limit="1"
              :on-exceed="(files) => ElMessage.warning(`只能上传一个${item.label}文件`)"
              :show-file-list="true"
              :auto-upload="true">

            <el-button
                type="primary"
                :icon="Plus"
                :loading="state.uploadDisabled"
                :disabled="uploadFiles[item.field].length >= 1"
            >
              <!-- 按钮文字动态变化：有文件时显示“已上传”，无文件时显示“点击上传” -->
              {{ uploadFiles[item.field].length >= 1 ? '已上传' : '点击上传' }}
            </el-button>
          </el-upload>
        </el-form-item>
      </el-card>

      <div class="form-actions mt-6">
        <el-button
            type="primary"
            @click="submitForm()"
        >
          提交信息
        </el-button>
        <el-button
            type="default"
            @click="resetForm()"
            class="ml-2"
        >
          重置
        </el-button>
      </div>
    </el-form>
    <!-- 带链接的备案号区域 -->
    <div class="record-number">
      <a href="https://beian.miit.gov.cn/" target="_blank" class="record-link">
        渝ICP备2025063977号
      </a>
    </div>
  </div>
</template>

<style scoped>
/* 在 <style scoped> 中添加 */
:deep(.el-upload-list__item) {
  position: relative; /* 确保操作区定位正常 */
}

/* 操作区（包含删除按钮）强制显示 */
:deep(.el-upload-list__item .el-upload-list__item-actions) {
  display: flex !important;
  opacity: 1 !important;
  visibility: visible !important;
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
}

/* 确保删除图标可见 */
:deep(.el-upload-list__item .el-upload-list__item-actions .el-icon-delete) {
  display: inline-block !important;
  color: #f56c6c; /* 红色，更醒目 */
  margin-left: 10px;
  cursor: pointer;
}

/* 样式保持不变 */
.info-reporting-container {
  max-width: 800px;
  margin: 20px auto;
  padding: 0 20px;
}

.form-header {
  margin-bottom: 30px;
  text-align: center;
}

.form-header h2 {
  margin-bottom: 10px;
  color: #1f2329;
}

.form-header .required {
  color: #f56c6c;
}

.form-actions {
  display: flex;
  justify-content: center;
  margin-top: 30px;
}

.upload-component {
  margin-bottom: 15px;
}

.mt-4 {
  margin-top: 16px !important;
}

.mt-6 {
  margin-top: 24px !important;
}


:deep(.el-loading-mask) {
  z-index: 1000 !important;
}

:deep(.el-message-box__content) {
  padding: 15px 20px !important;
}

/* 备案号样式 */
.record-number {
  margin-top: 50px;
  margin-bottom: 20px;
  text-align: center;
  color: #666;
  font-size: 14px;
  padding-top: 20px;
  border-top: 1px solid #eee;
}

/* 备案号链接样式 */
.record-link {
  color: #666;
  text-decoration: none;
  transition: color 0.3s ease;
}

.record-link:hover {
  color: #165DFF; /* 悬停时变色（可根据主题调整） */
  text-decoration: underline;
}


</style>