<!--<template>-->
<!--  <div class="app-container">-->
<!--    &lt;!&ndash; 主体模块 &ndash;&gt;-->
<!--    <el-main>-->
<!--      <el-row :gutter="20">-->
<!--        &lt;!&ndash; 循环生成部门卡片 &ndash;&gt;-->
<!--        <el-col-->
<!--            v-for="(module, index) in modules"-->
<!--            :key="index"-->
<!--            :xs="24" :sm="12" :md="8" :lg="6"-->
<!--        >-->
<!--          <el-card-->
<!--              class="module-card"-->
<!--              :style="{ borderLeft: `4px solid ${module.color}` }"-->
<!--          >-->
<!--            &lt;!&ndash; 卡片标题 &ndash;&gt;-->
<!--            <div slot="header" class="module-header">-->
<!--              <i :class="module.icon" :style="{ color: module.color }"></i>-->
<!--              <span>{{ module.title }}</span>-->
<!--            </div>-->

<!--            &lt;!&ndash; 功能列表 &ndash;&gt;-->
<!--            <div class="function-list">-->
<!--              <router-link-->
<!--                  v-for="(item, i) in module.items"-->
<!--                  :key="i"-->
<!--                  :to="item.route"-->
<!--                  target="_blank"-->
<!--                  class="function-item"-->
<!--              >-->
<!--                <i class="el-icon-document"></i>-->
<!--                <span class="item-text">{{ item.label }}</span>-->
<!--              </router-link>-->
<!--            </div>-->
<!--          </el-card>-->
<!--        </el-col>-->
<!--      </el-row>-->
<!--    </el-main>-->
<!--  </div>-->
<!--</template>-->

<!--<script>-->
<!--export default {-->
<!--  data() {-->
<!--    return {-->
<!--      modules: [-->
<!--        {-->
<!--          title: '新建作业票',-->
<!--          color: '#409EFF',-->
<!--          icon: 'el-icon-office-building',-->
<!--          items: [-->
<!--            {label: '动火作业许可证', route: '/jobsite/hotwork'},-->
<!--            {label: '高处作业许可证', route: '/admin/report'},-->
<!--            {label: '吊装作业许可证', route: '/admin/archive'},-->
<!--            {label: '受限空间作业许可证', route: '/admin/archive'},-->
<!--          ]-->
<!--        },-->
<!--      ]-->
<!--    }-->
<!--  }-->
<!--}-->
<!--</script>-->

<!--<style scoped>-->
<!--.app-container {-->
<!--  background: #f5f7fa;-->
<!--  min-height: 100vh;-->
<!--}-->

<!--.header {-->
<!--  display: flex;-->
<!--  justify-content: space-between;-->
<!--  align-items: center;-->
<!--  background: #fff;-->
<!--  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);-->
<!--  padding: 0 30px;-->
<!--}-->

<!--.system-title {-->
<!--  font-size: 20px;-->
<!--  font-weight: 600;-->
<!--  margin-right: 30px;-->
<!--}-->

<!--.date {-->
<!--  color: #666;-->
<!--}-->

<!--.module-card {-->
<!--  margin-bottom: 20px;-->
<!--  transition: all 0.3s;-->
<!--}-->

<!--.module-card:hover {-->
<!--  transform: translateY(-5px);-->
<!--}-->

<!--.module-header {-->
<!--  display: flex;-->
<!--  align-items: center;-->
<!--  font-weight: 500;-->
<!--  padding: 15px 20px !important;-->
<!--}-->

<!--.module-header i {-->
<!--  font-size: 20px;-->
<!--  margin-right: 10px;-->
<!--}-->

<!--.function-list {-->
<!--  padding: 10px 0;-->
<!--}-->

<!--.function-item {-->
<!--  display: flex;-->
<!--  align-items: center;-->
<!--  padding: 12px 20px;-->
<!--  margin: 8px 0;-->
<!--  border-radius: 4px;-->
<!--  transition: all 0.2s;-->
<!--  text-decoration: none;-->
<!--  color: #333;-->
<!--}-->

<!--.function-item:hover {-->
<!--  background: #f0f4ff;-->
<!--  cursor: pointer;-->
<!--}-->

<!--.function-item i {-->
<!--  margin-right: 12px;-->
<!--  color: #666;-->
<!--}-->

<!--.item-text {-->
<!--  flex: 1;-->
<!--  margin-right: 10px;-->
<!--}-->

<!--.el-tag {-->
<!--  margin-left: auto;-->
<!--  font-size: 12px;-->
<!--  padding: 4px 8px;-->
<!--}-->
<!--</style>-->
<template>
  <div class="app-container">
    <!-- 主体模块 -->
    <el-main>
      <el-row :gutter="20">
        <!-- 循环生成部门卡片 -->
        <el-col
            v-for="(module, index) in modules"
            :key="index"
            :xs="24" :sm="12" :md="8" :lg="6"
        >
          <el-card
              class="module-card"
              :style="{ borderLeft: `4px solid ${module.color}` }"
          >
            <!-- 卡片标题 -->
            <div slot="header" class="module-header">
              <i :class="module.icon" :style="{ color: module.color }"></i>
              <span>{{ module.title }}</span>
            </div>

            <!-- 功能列表 -->
            <div class="function-list">
              <router-link
                  v-for="(item, i) in module.items"
                  :key="i"
                  :to="item.route"
                  target="_blank"
                  class="function-item"
              >
                <i class="el-icon-document"></i>
                <span class="item-text">{{ item.label }}</span>
              </router-link>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </el-main>
  </div>
</template>

<script setup>
import {ref} from 'vue';
import {useRoute} from "vue-router";

const route = useRoute()
// console.log(route.fullPath)
// console.log(route.matched)
const modules = ref([
  {
    title: '新建作业票',
    color: '#409EFF',
    icon: 'el-icon-office-building',
    items: [
      {label: '动火作业许可证', route: '/jobsite/hotwork'},
      {label: '高处作业许可证', route: '/admin/report'},
      {label: '吊装作业许可证', route: '/admin/archive'},
      {label: '受限空间作业许可证', route: '/admin/archive'},
    ]
  },
]);
</script>

<style scoped>
.app-container {
  background: #f5f7fa;
  min-height: 100vh;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #fff;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  padding: 0 30px;
}

.system-title {
  font-size: 20px;
  font-weight: 600;
  margin-right: 30px;
}

.date {
  color: #666;
}

.module-card {
  margin-bottom: 20px;
  transition: all 0.3s;
}

.module-card:hover {
  transform: translateY(-5px);
}

.module-header {
  display: flex;
  align-items: center;
  font-weight: 500;
  padding: 15px 20px !important;
}

.module-header i {
  font-size: 20px;
  margin-right: 10px;
}

.function-list {
  padding: 10px 0;
}

.function-item {
  display: flex;
  align-items: center;
  padding: 12px 20px;
  margin: 8px 0;
  border-radius: 4px;
  transition: all 0.2s;
  text-decoration: none;
  color: #333;
}

.function-item:hover {
  background: #f0f4ff;
  cursor: pointer;
}

.function-item i {
  margin-right: 12px;
  color: #666;
}

.item-text {
  flex: 1;
  margin-right: 10px;
}

.el-tag {
  margin-left: auto;
  font-size: 12px;
  padding: 4px 8px;
}
</style>