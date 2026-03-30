<template>
  <div class="flow-diagram">
    <h3>流程图</h3>
    <div class="diagram-container">
      <!-- 这里实际项目中会使用流程图库如bpmn.js -->
      <div class="mock-diagram">
        <div class="process-step" v-for="(step, index) in steps" :key="index">
          <div class="step-node">{{ step.name }}</div>
          <div class="step-arrow" v-if="index < steps.length - 1">→</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';

const props = defineProps({
  ticket: Object
});

const steps = ref([]);

watch(() => props.ticket, (newVal) => {
  if (newVal) {
    // 模拟流程图步骤
    steps.value = [
      { name: '申请' },
      { name: '审核' },
      { name: '批准' },
      { name: '执行' },
      { name: '完成' }
    ];
  }
}, { immediate: true });
</script>

<style scoped>
.flow-diagram {
  padding: 10px;
}

.mock-diagram {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 200px;
}

.process-step {
  display: flex;
  align-items: center;
}

.step-node {
  padding: 10px 20px;
  border: 2px solid #409EFF;
  border-radius: 4px;
  background-color: #ecf5ff;
}

.step-arrow {
  margin: 0 15px;
  font-size: 24px;
  color: #67C23A;
}
</style>