<template>
  <div v-if="qrImage">
    <img :src="qrImage" alt="二维码" style="width: 100%" />
  </div>
  <div v-else>生成中...</div>
</template>

<script setup>
import { defineProps, watch, ref, nextTick } from 'vue';
import QRCode from 'qrcode';

const props = defineProps({
  url: {
    type: String,
    required: true,
    validator: (value) => value.startsWith('http')
  }
});

const qrImage = ref('');

// 使用 watch + nextTick 确保 DOM 已渲染
watch(
    () => props.url,
    async (newUrl) => {
      await nextTick(); // 等待弹窗 DOM 完全渲染[1,3](@ref)
      try {
        qrImage.value = await QRCode.toDataURL(newUrl, {
          width: 260,
          margin: 2,
          errorCorrectionLevel: 'H' // 提高容错率[3](@ref)
        });
      } catch (error) {
        console.error('二维码生成失败:', error);
      }
    },
    { immediate: true } // 初始化时立即执行
);
</script>
<style scoped>
img {
  display: block;
  margin: 0 auto; /* 二维码居中 */
  max-width: 100%; /* 防止父容器宽度不足时溢出 */
}
</style>