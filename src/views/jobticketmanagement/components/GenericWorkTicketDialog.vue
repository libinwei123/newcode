<script setup name="GenericWorkTicketDialog">
import {ref, computed, watch, onMounted, nextTick, defineAsyncComponent} from 'vue'


const props = defineProps({
  modelValue: Boolean,
  ticketId: Number,
  initialWorkType: String,
  ticketData: Object,
  workTypeCode: String  // 父组件传入的工作类型代码
})
const isCreateMode = computed(() => {
  return !(props.ticketId !== undefined && props.ticketId !== null) &&
      !(props.ticketData && props.ticketData.id)
})
</script>

<template>
  <el-dialog
      :title="`${isCreateMode ? '新建' : '编辑'}${workTypeLabel}作业票`"
  >

  </el-dialog>
</template>

<style scoped>

</style>