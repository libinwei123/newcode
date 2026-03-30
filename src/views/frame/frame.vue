<script setup>
import {ref, onMounted} from 'vue'
import {useRouter, useRoute} from 'vue-router'
import {
  HomeFilled,
  Avatar,
  DCaret,
  Menu,
  Setting,
  ArrowRight,
  ArrowDown
} from '@element-plus/icons-vue'
import {ElMessage} from 'element-plus'
import {useAuthStore} from "@/stores/auth"
import authHttp from "@/api/authHttp.js"

// 图标映射表
// const icons = {
//   HomeFilled,
//   Avatar,
//   DCaret,
//   Menu,
//   Setting
// }

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

// 响应式数据
const menuList = ref([])
const realname = ref('')

// 获取并处理菜单数据
const fetchMenuData = async () => {
  try {
    // console.log('authStore', authStore.menu)
    const res = authStore.menu
    menuList.value = res
        .filter(item => item.menu_type === 'M') // 过滤目录级菜单
        .sort((a, b) => a.order_num - b.order_num) // 按排序号排序
    realname.value = authStore.user.realname
  } catch (error) {
    ElMessage.error('菜单加载失败')
    console.error('菜单加载错误:', error)
  }
}

// 生命周期
onMounted(() => {
  fetchMenuData()
})

// 注销方法
const logout = () => {
  authStore.removeUserToken()
  router.push({name: "login"})
  ElMessage.success('已注销')
}

// 跳转设置
const goToSettings = async () => {
  await router.push({name: 'setting'})
}
</script>

<template>
<!--  <el-icon>-->
<!--    <component :is="Apple"/>-->
<!--  </el-icon>-->
  <el-container class="container">
    <el-aside width="220px" class="aside">
      <router-link to="/" class="brand">
        <strong>内业资料管理系统</strong>
      </router-link>

      <el-menu
          :default-active="route.path"
          active-text-color="#ffd04b"
          background-color="#2d3a4b"
          text-color="#fff"
          router
          class="custom-menu"
      >
        <template v-for="item in menuList" :key="item.id">
          <!-- 有子菜单的情况 -->
          <el-sub-menu
              v-if="item.children?.length"
              :index="item.path"
          >
            <template #title>
              <el-icon>
                <component :is="item.icon"/>
              </el-icon>
              <span class="menu-title">{{ item.name }}</span>
            </template>
            <el-menu-item
                v-for="child in item.children"
                :key="child.id"
                :index="child.path"
            >
              <el-icon>
                <component :is="child.icon"/>
              </el-icon>
              <span>{{ child.name }}</span>
            </el-menu-item>
          </el-sub-menu>

          <el-menu-item
              v-else
              :index="item.path"
          >
            <el-icon>
              <component :is="item.icon"/>
            </el-icon>
            <span class="menu-title">{{ item.name }}</span>
          </el-menu-item>
        </template>
      </el-menu>
    </el-aside>

    <el-container>
      <el-header class="header">
        <el-breadcrumb :separator-icon="ArrowRight">
          <el-breadcrumb-item
              v-for="(item, index) in $route.matched"
              :key="index"
          >
            {{ item.meta?.text || '' }}
          </el-breadcrumb-item>
        </el-breadcrumb>

        <el-dropdown>
          <span class="user-info">
            <el-avatar :size="28" class="user-avatar"/>
            <span class="user-name">{{ realname }}</span>
            <el-icon class="arrow-icon"><arrow-down/></el-icon>
          </span>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item @click="goToSettings">
                <el-icon>
                  <setting/>
                </el-icon>
                个人设置
              </el-dropdown-item>
              <el-dropdown-item divided @click="logout">
                <el-icon>
                  <circle-plus-filled/>
                </el-icon>
                退出登录
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </el-header>

      <el-main class="main-content">
        <router-view/>
      </el-main>
    </el-container>
  </el-container>
</template>

<style scoped>
.container {
  height: 100vh;
  background: #f0f2f5;
}

.aside {
  background-color: #2d3a4b;
  transition: width 0.3s;
}

.brand {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 60px;
  color: #fff;
  font-size: 18px;
  text-decoration: none;
  border-bottom: 1px solid #344050;
}

.custom-menu {
  border-right: none;
}

.menu-title {
  margin-left: 8px;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 60px;
  padding: 0 24px;
  background: #fff;
  box-shadow: 0 1px 4px rgba(0, 21, 41, .08);
}

.user-info {
  display: flex;
  align-items: center;
  cursor: pointer;
  transition: all 0.3s;
}

.user-avatar {
  margin-right: 12px;
  background-color: #1890ff;
}

.user-name {
  margin-right: 8px;
  font-weight: 500;
}

.arrow-icon {
  font-size: 12px;
  margin-left: 4px;
}

.main-content {
  padding: 20px;
  min-height: calc(100vh - 60px);
}

.el-menu-item.is-active {
  background-color: #1890ff !important;
}

.el-menu-item:hover,
.el-sub-menu__title:hover {
  background-color: rgba(24, 144, 255, 0.1) !important;
}
</style>