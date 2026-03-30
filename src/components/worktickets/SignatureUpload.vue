<template>
  <div class="signature-upload">
    <el-upload
        action="#"
        :auto-upload="false"
        :show-file-list="false"
        :on-change="handleFileChange"
    >
      <el-button type="primary">上传签名</el-button>
    </el-upload>

    <div v-if="signaturePreview" class="signature-preview">
      <img :src="signaturePreview" alt="签名预览" class="preview-image" />
      <el-button
          type="danger"
          icon="el-icon-delete"
          circle
          @click="clearSignature"
          class="delete-btn"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, defineProps, defineEmits } from 'vue'

const props = defineProps(['modelValue'])
const emit = defineEmits(['update:modelValue'])

const signaturePreview = ref('')

const handleFileChange = (file) => {
  if (file) {
    const reader = new FileReader()
    reader.onload = (e) => {
      signaturePreview.value = e.target.result
      emit('update:modelValue', file.name) // 假设只保存文件名
    }
    reader.readAsDataURL(file.raw)
  }
}

const clearSignature = () => {
  signaturePreview.value = ''
  emit('update:modelValue', '')
}
</script>

<style scoped>
.signature-upload {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.signature-preview {
  position: relative;
  margin-top: 10px;
  width: 200px;
  height: 80px;
  border: 1px dashed #dcdfe6;
  border-radius: 4px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.preview-image {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.delete-btn {
  position: absolute;
  top: -10px;
  right: -10px;
}
</style>