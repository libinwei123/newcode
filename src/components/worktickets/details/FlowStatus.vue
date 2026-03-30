<template>
  <div class="flow-status">
    <h3>流程状态</h3>
    <el-steps direction="vertical" :active="activeStep" style="margin-top: 20px">
      <el-step
          v-for="(step, index) in steps"
          :key="index"
          :title="step.title"
          :description="step.description"
      />
    </el-steps>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';

const props = defineProps({
  ticket: Object
});

const steps = ref([
  { title: '申请', description: '作业票申请已提交' },
  { title: '审核', description: '等待安全部门审核' },
  { title: '批准', description: '等待主管批准' },
  { title: '执行', description: '等待作业执行' },
  { title: '完成', description: '作业完成确认' }
]);

const activeStep = ref(0);

watch(() => props.ticket, (newVal) => {
  if (newVal) {
    // 根据实际状态设置激活步骤
    // 这里只是示例，实际应根据ticket的状态计算
    activeStep.value = 2; // 假设当前在"批准"步骤
  }
}, { immediate: true });
</script>

<style scoped>
.flow-status {
  padding: 10px;
  min-height: 300px;
}
</style>