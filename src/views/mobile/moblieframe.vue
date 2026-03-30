<!--<script setup name="moblielist">-->
<!--import {onMounted, ref, computed, onBeforeMount} from 'vue'-->
<!--import staffhttp from "@/api/staffhttp.js";-->
<!--import {ElMessage} from "element-plus";-->


<!--const lableData = ref()-->
<!--onBeforeMount(async () => {-->
<!--  console.log(111)-->
<!--  // onMounted(async () => {-->
<!--  let url = window.location.href-->
<!--  console.log(url)-->
<!--  const regex = /\?(.*)$/;-->
<!--  const matches = url.match(regex);-->

<!--  if (matches) {-->
<!--    let queryString = matches[1];-->
<!--    try {-->
<!--      lableData.value = await staffhttp.mobile(queryString)-->
<!--      console.log(lableData.value)-->
<!--    } catch (detail) {-->
<!--      ElMessage.error(detail)-->
<!--    }-->
<!--  } else {-->
<!--    ElMessage.error('No query string found.')-->
<!--  }-->
<!--})-->
<!--</script>-->


<!--<template>-->
<!--  <el-container>-->
<!--    &lt;!&ndash; 头部 &ndash;&gt;-->
<!--    <el-header class="header">-->
<!--      <div class="avatar">-->
<!--        <el-avatar size="large"> {{ lableData[0].name }}</el-avatar>-->
<!--      </div>-->
<!--    </el-header>-->

<!--    &lt;!&ndash; 主体内容 &ndash;&gt;-->
<!--    <el-main>-->
<!--    </el-main>-->
<!--  </el-container>-->
<!--</template>-->

<!--<style scoped>-->

<!--</style>-->
<script setup name="moblielist">
import {onMounted, ref} from 'vue'
import staffhttp from "@/api/staffhttp.js";
import {ElMessage} from "element-plus";

const lableData = ref([]); // 初始化为空数组

onMounted(async () => {
  let url = window.location.href;
  // console.log(url);
  const regex = /\?(.*)$/;
  const matches = url.match(regex);

  if (matches) {
    let queryString = matches[1];
    try {
      lableData.value = await staffhttp.mobile(queryString);
      // console.log(lableData.value);
    } catch (error) {
      ElMessage.error(error.message || '发生错误');
    }
  } else {
    ElMessage.error('未找到查询字符串。');
  }
});
</script>

<template>
  <el-container>
    <!-- 头部 -->
    <el-header class="header">
      <div class="avatar" v-if="lableData.length > 0">
        <el-avatar size="large"> {{ lableData[0].name }}</el-avatar>
      </div>
    </el-header>

    <!-- 主体内容 -->
    <el-main>
    </el-main>
  </el-container>
</template>

<style scoped>
</style>