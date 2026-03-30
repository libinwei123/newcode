<template>
  <div class="flow-comments">
    <h3>流转意见</h3>
    <el-timeline style="max-width: 600px">
      <el-timeline-item
          v-for="(activity, index) in activities"
          :key="index"
          :icon="activity.icon"
          :type="activity.type"
          :color="activity.color"
          :size="activity.size"
          :hollow="activity.hollow"
          :timestamp="activity.timestamp"
      >
        {{ activity.content }}
      </el-timeline-item>
    </el-timeline>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';

const props = defineProps({
  ticket: Object
});

const comments = ref([]);
const activities = [
  {
    content: 'Custom icon',
    timestamp: '2018-04-12 20:46',
  },
  {
    content: 'Custom color',
    timestamp: '2018-04-03 20:46',
  },
  {
    content: 'Custom size',
    timestamp: '2018-04-03 20:46',
  },
  {
    content: 'Custom hollow',
    timestamp: '2018-04-03 20:46',
  },
  {
    content: 'Default node',
    timestamp: '2018-04-03 20:46',
  },
]
// 模拟流转意见数据
watch(() => props.ticket, (newVal) => {
  if (newVal) {
    // 实际开发中替换为API调用
    comments.value = [
      { step: '申请', user: '张三', comment: '申请作业许可', time: '2023-05-01 10:00' },
      { step: '审核', user: '李四', comment: '已审核通过', time: '2023-05-01 14:30' },
      { step: '批准', user: '王五', comment: '同意执行', time: '2023-05-02 09:15' }
    ];
  }
}, { immediate: true });
</script>

<style scoped>
.flow-comments {
  padding: 10px;
}
</style>