<!--<template>-->
<!--  <div class="container">-->
<!--    <button class="start-btn" @click="showDialog = true">✍️ 开始签字</button>-->

<!--    <div v-show="showDialog" class="sign-dialog">-->
<!--      <div class="dialog-content">-->
<!--        <div class="dialog-header">-->
<!--          <h2>电子签名</h2>-->
<!--          <button class="close-btn" @click="closeDialog">&times;</button>-->
<!--        </div>-->

<!--        <div class="canvas-container">-->
<!--          <canvas-->
<!--              ref="canvas"-->
<!--              @touchstart.prevent="startDrawing"-->
<!--              @touchmove.prevent="draw"-->
<!--              @touchend="stopDrawing"-->
<!--              @mousedown="startDrawing"-->
<!--              @mousemove="draw"-->
<!--              @mouseup="stopDrawing"-->
<!--              @mouseleave="stopDrawing"-->
<!--          ></canvas>-->
<!--        </div>-->

<!--        <div class="dialog-footer">-->
<!--          <button class="action-btn cancel-btn" @click="clearCanvas">🗑️ 清空</button>-->
<!--          <button class="action-btn confirm-btn" @click="saveSignature">✅ 确认</button>-->
<!--        </div>-->
<!--      </div>-->
<!--    </div>-->
<!--  </div>-->
<!--</template>-->

<!--<script setup>-->
<!--import {ref, onMounted, nextTick} from 'vue'-->
<!--import {ElMessage} from 'element-plus'-->
<!--import workpermit from "@/api/workpermit.js"-->
<!--// import {}-->
<!--// 响应式状态-->
<!--const showDialog = ref(false)-->
<!--const isDrawing = ref(false)-->
<!--const lastX = ref(0)-->
<!--const lastY = ref(0)-->
<!--const canvas = ref(null)-->
<!--const ctx = ref(null)-->
<!--const hasSignature = ref(false)-->
<!--let auth = ref("")-->
<!--// 初始化画布-->
<!--const initCanvas = () => {-->
<!--  const hash = window.location.hash.substring(1); // 去掉开头的 #-->
<!--  const urlParams = new URLSearchParams(hash.split('?')[1]); // 解析参数部分-->
<!--  auth.value = urlParams.get('auth');-->
<!--  console.log("auth", auth.value); // 输出：eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..-->
<!--  const ratio = window.devicePixelRatio || 1-->
<!--  canvas.value.width = 350 * ratio-->
<!--  canvas.value.height = 250 * ratio-->
<!--  canvas.value.style.width = "350px"-->
<!--  canvas.value.style.height = "250px"-->

<!--  ctx.value = canvas.value.getContext('2d')-->
<!--  ctx.value.scale(ratio, ratio)-->
<!--  ctx.value.lineWidth = 2-->
<!--  ctx.value.strokeStyle = '#2c3e50'-->
<!--  ctx.value.lineCap = 'round'-->
<!--  ctx.value.lineJoin = 'round'-->
<!--}-->

<!--// 事件处理-->
<!--const getEventPosition = e => {-->
<!--  const rect = canvas.value.getBoundingClientRect()-->
<!--  const clientX = e.touches?.[0].clientX || e.clientX-->
<!--  const clientY = e.touches?.[0].clientY || e.clientY-->
<!--  return {-->
<!--    clientX: clientX - rect.left,-->
<!--    clientY: clientY - rect.top-->
<!--  }-->
<!--}-->

<!--const startDrawing = e => {-->
<!--  isDrawing.value = true-->
<!--  const pos = getEventPosition(e)-->
<!--  lastX.value = pos.clientX-->
<!--  lastY.value = pos.clientY-->
<!--}-->

<!--const draw = e => {-->
<!--  if (!isDrawing.value) return-->
<!--  const pos = getEventPosition(e)-->

<!--  ctx.value.beginPath()-->
<!--  ctx.value.moveTo(lastX.value, lastY.value)-->
<!--  ctx.value.lineTo(pos.clientX, pos.clientY)-->
<!--  ctx.value.stroke()-->

<!--  lastX.value = pos.clientX-->
<!--  lastY.value = pos.clientY-->
<!--  hasSignature.value = true-->
<!--}-->

<!--const stopDrawing = () => {-->
<!--  isDrawing.value = false-->
<!--}-->

<!--// 签名检测-->
<!--const checkSignature = () => {-->
<!--  const imageData = ctx.value.getImageData(0, 0, canvas.value.width, canvas.value.height)-->
<!--  const data = imageData.data-->
<!--  return data.some((_, i) => i % 4 === 3 && data[i] > 0)-->
<!--}-->

<!--// 操作处理-->
<!--const clearCanvas = () => {-->
<!--  ctx.value.clearRect(0, 0, canvas.value.width, canvas.value.height)-->
<!--  hasSignature.value = false-->
<!--}-->

<!--const saveSignature = async () => {-->
<!--  if (!checkSignature()) {-->
<!--    ElMessage.error('请先签字')-->
<!--    return-->
<!--  }-->
<!--  try {-->
<!--    canvas.value.toBlob((blob) => {-->
<!--      const formDate = new FormData()-->
<!--      formDate.append('signature', blob, 'signature.png')-->
<!--      workpermit.putworkpermitimage(formDate, auth.value).then((res) => {-->
<!--        ElMessage.success('保存成功')-->
<!--        closeDialog()-->
<!--      })-->
<!--    }, 'image/png')-->
<!--  } catch (error) {-->
<!--    ElMessage.error('保存失败:' + error.message)-->
<!--  }-->
<!--  // try {-->
<!--  //   const image = canvas.value.toDataURL('image/png')-->
<!--  //   await workpermit.putworkpermitimage(image, auth.value)-->
<!--  //   closeDialog()-->
<!--  // } catch (error) {-->
<!--  //   ElMessage.error('保存失败: ' + error.message)-->
<!--  // }-->
<!--}-->

<!--const closeDialog = () => {-->
<!--  showDialog.value = false-->
<!--  nextTick(clearCanvas)-->
<!--}-->

<!--// 生命周期-->
<!--onMounted(initCanvas)-->
<!--</script>-->
<!--<style scoped>-->
<!--.start-btn {-->
<!--  padding: 12px 24px;-->
<!--  background: #3498db;-->
<!--  color: white;-->
<!--  border-radius: 25px;-->
<!--  font-size: 16px;-->
<!--  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);-->
<!--  transition: all 0.3s;-->
<!--}-->

<!--.start-btn:active {-->
<!--  transform: scale(0.95);-->
<!--}-->

<!--.sign-dialog {-->
<!--  position: fixed;-->
<!--  top: 0;-->
<!--  left: 0;-->
<!--  right: 0;-->
<!--  bottom: 0;-->
<!--  background: rgba(0, 0, 0, 0.7);-->
<!--  display: flex;-->
<!--  justify-content: center;-->
<!--  align-items: center;-->
<!--  z-index: 1000;-->
<!--}-->

<!--.dialog-content {-->
<!--  background: #f8f9fa;-->
<!--  padding: 20px;-->
<!--  border-radius: 15px;-->
<!--  width: 90%;-->
<!--  max-width: 450px;-->
<!--  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);-->
<!--}-->

<!--.dialog-header {-->
<!--  display: flex;-->
<!--  justify-content: space-between;-->
<!--  align-items: center;-->
<!--  margin-bottom: 15px;-->
<!--}-->

<!--.dialog-header h2 {-->
<!--  color: #2c3e50;-->
<!--  margin: 0;-->
<!--  font-weight: 600;-->
<!--}-->

<!--.close-btn {-->
<!--  font-size: 28px;-->
<!--  background: none;-->
<!--  color: #95a5a6;-->
<!--  padding: 0 12px;-->
<!--  transition: color 0.3s;-->
<!--}-->

<!--.close-btn:hover {-->
<!--  color: #e74c3c;-->
<!--}-->

<!--.canvas-container {-->
<!--  background: white;-->
<!--  border-radius: 10px;-->
<!--  padding: 10px;-->
<!--  box-shadow: inset 0 0 10px rgba(0, 0, 0, 0.05);-->
<!--}-->

<!--canvas {-->
<!--  display: block;-->
<!--  width: 100% !important;-->
<!--  height: 250px !important;-->
<!--  border: 2px dashed #bdc3c7;-->
<!--  border-radius: 8px;-->
<!--  background: white;-->
<!--}-->

<!--.dialog-footer {-->
<!--  margin-top: 15px;-->
<!--  display: flex;-->
<!--  justify-content: flex-end;-->
<!--  gap: 10px;-->
<!--}-->

<!--.action-btn {-->
<!--  padding: 8px 16px;-->
<!--  border-radius: 20px;-->
<!--  font-size: 14px;-->
<!--  transition: all 0.3s;-->
<!--  display: inline-flex;-->
<!--  align-items: center;-->
<!--  gap: 6px;-->
<!--}-->

<!--.cancel-btn {-->
<!--  background: #e74c3c;-->
<!--  color: white;-->
<!--}-->

<!--.confirm-btn {-->
<!--  background: #2ecc71;-->
<!--  color: white;-->
<!--}-->

<!--.action-btn:active {-->
<!--  transform: scale(0.95);-->
<!--}-->

<!--.container {-->
<!--  display: flex;-->
<!--  justify-content: center; /* 水平居中 */-->
<!--  width: 100%; /* 确保容器宽度铺满父元素 */-->
<!--}-->
<!--</style>-->


<template>
  <div class="container">
    <button class="start-btn" @click="showDialog = true">✍️ 开始签字</button>

    <div v-show="showDialog" class="sign-dialog">
      <div class="dialog-content">
        <div class="dialog-header">
          <h2>电子签名</h2>
          <button class="close-btn" @click="closeDialog">&times;</button>
        </div>

        <div class="canvas-container">
          <canvas
              ref="canvas"
              @touchstart.prevent="startDrawing"
              @touchmove.prevent="draw"
              @touchend="stopDrawing"
              @mousedown="startDrawing"
              @mousemove="draw"
              @mouseup="stopDrawing"
              @mouseleave="stopDrawing"
          ></canvas>
        </div>

        <div class="dialog-footer">
          <button class="action-btn cancel-btn" @click="clearCanvas">🗑️ 清空</button>
          <button class="action-btn confirm-btn" @click="saveSignature">✅ 确认</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import { ElMessage } from 'element-plus'
import workpermit from "@/api/workpermit.js"

// 响应式状态
const showDialog = ref(false)
const isDrawing = ref(false)
const lastX = ref(0)
const lastY = ref(0)
const canvas = ref(null)
const ctx = ref(null)
const hasSignature = ref(false)
let auth = ref("")

// 初始化画布（支持Retina显示）
const initCanvas = () => {
  const hash = window.location.hash.substring(1)
  const urlParams = new URLSearchParams(hash.split('?')[1])
  auth.value = urlParams.get('auth')

  const ratio = window.devicePixelRatio || 1
  canvas.value.width = 350 * ratio
  canvas.value.height = 250 * ratio
  canvas.value.style.width = "350px"
  canvas.value.style.height = "250px"

  ctx.value = canvas.value.getContext('2d')
  ctx.value.scale(ratio, ratio)
  ctx.value.lineWidth = 2
  ctx.value.strokeStyle = '#2c3e50'
  ctx.value.lineCap = 'round'
  ctx.value.lineJoin = 'round'
}

// 坐标获取（兼容触摸事件）
const getEventPosition = e => {
  const rect = canvas.value.getBoundingClientRect()
  const clientX = e.touches?.[0]?.clientX || e.clientX
  const clientY = e.touches?.[0]?.clientY || e.clientY
  return {
    clientX: clientX - rect.left,
    clientY: clientY - rect.top
  }
}

// 绘图事件处理
const startDrawing = e => {
  isDrawing.value = true
  const pos = getEventPosition(e)
  lastX.value = pos.clientX
  lastY.value = pos.clientY
}

const draw = e => {
  if (!isDrawing.value) return
  const pos = getEventPosition(e)

  ctx.value.beginPath()
  ctx.value.moveTo(lastX.value, lastY.value)
  ctx.value.lineTo(pos.clientX, pos.clientY)
  ctx.value.stroke()

  lastX.value = pos.clientX
  lastY.value = pos.clientY
  hasSignature.value = true
}

const stopDrawing = () => {
  isDrawing.value = false
}

// 签名检测（优化像素检测）
const checkSignature = () => {
  const imageData = ctx.value.getImageData(0, 0, canvas.value.width, canvas.value.height)
  return imageData.data.some((_, i) => i % 4 === 3 && imageData.data[i] > 0)
}

// 操作处理
const clearCanvas = () => {
  ctx.value.clearRect(0, 0, canvas.value.width, canvas.value.height)
  hasSignature.value = false
}

// 保存签名（优化错误处理）
const saveSignature = async () => {
  try {
    if (!checkSignature()) {
      ElMessage.error('请先完成签名')
      return
    }

    canvas.value.toBlob(async (blob) => {
      try {
        const formData = new FormData()
        formData.append('signature', blob, `signature_${Date.now()}.png`)

        await workpermit.putworkpermitimage(formData, auth.value)
        ElMessage.success('签名保存成功')
        closeDialog()
      } catch (error) {
        ElMessage.error(`保存失败: ${error.message}`)
        console.error('API Error:', error)
      }
    }, 'image/png')
  } catch (error) {
    ElMessage.error('生成签名文件失败')
    console.error('Canvas Error:', error)
  }
}

const closeDialog = () => {
  showDialog.value = false
  nextTick(clearCanvas)
}

// 生命周期
onMounted(() => {
  initCanvas()
  // 全局错误处理[9,10](@ref)
  window.addEventListener('error', e => {
    ElMessage.error(`系统错误: ${e.message}`)
    console.error('Global Error:', e)
  })
})
</script>

<style scoped>
.start-btn {
  padding: 12px 24px;
  background: #3498db;
  color: white;
  border-radius: 25px;
  font-size: 16px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: all 0.3s;
}

.start-btn:active {
  transform: scale(0.95);
}

.sign-dialog {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.dialog-content {
  background: #f8f9fa;
  padding: 20px;
  border-radius: 15px;
  width: 90%;
  max-width: 450px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
}

.dialog-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.dialog-header h2 {
  color: #2c3e50;
  margin: 0;
  font-weight: 600;
}

.close-btn {
  font-size: 28px;
  background: none;
  color: #95a5a6;
  padding: 0 12px;
  transition: color 0.3s;
}

.close-btn:hover {
  color: #e74c3c;
}

.canvas-container {
  background: white;
  border-radius: 10px;
  padding: 10px;
  box-shadow: inset 0 0 10px rgba(0, 0, 0, 0.05);
}

canvas {
  display: block;
  width: 100% !important;
  height: 250px !important;
  border: 2px dashed #bdc3c7;
  border-radius: 8px;
  background: white;
}

.dialog-footer {
  margin-top: 15px;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.action-btn {
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 14px;
  transition: all 0.3s;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.cancel-btn {
  background: #e74c3c;
  color: white;
}

.confirm-btn {
  background: #2ecc71;
  color: white;
}

.action-btn:active {
  transform: scale(0.95);
}

.container {
  display: flex;
  justify-content: center; /* 水平居中 */
  width: 100%; /* 确保容器宽度铺满父元素 */
}
</style>