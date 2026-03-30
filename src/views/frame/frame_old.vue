<script setup name="frame">
import {useRouter} from "vue-router"
import {defineProps, onMounted, ref} from "vue"
import {ArrowLeft, CirclePlusFilled, Setting} from '@element-plus/icons-vue'
import {useAuthStore} from "@/stores/auth"
// import {useRouter} from "vue-router";
import {ElMessage} from "element-plus";

const authStore = useAuthStore()
let realname = ref()
// onMounted = () => {
//   console.log(authStore.user)
// }


onMounted(() => {
  // console.log(authStore.user)
  // console.log(typeof authStore.user)
  realname.value = authStore.user.realname
  // console.log(realname)
})
const router = useRouter()
const remove = () => {
  authStore.RemoveUserToken()
  router.push({name: "login"})
  ElMessage.success('已注销')
}
const goBack = () => {
  router.go(-1)
}

let props = defineProps({
  content: ""
})

const onSettingButton = async () => {
  await router.push({name: 'setting'})
}
</script>

<template>
  <el-container class="container">
    <el-aside width="200px" class="aside">
      <router-link to="/" class="brand"><strong>内业资料管理系统</strong></router-link>
      <el-menu :router="true" active-text-color="#ffd04b" background-color="#324157" class="el-menu-vertical-demo"
               default-active="1" text-color="#fff" :collapse-transition="false">
        <el-menu-item index="1" :route="{name: 'home'}">
          <el-icon>
            <HomeFilled/>
          </el-icon>
          <span>首页</span>
        </el-menu-item>
        <el-sub-menu index="2">
          <template #title>
            <el-icon>
              <Checked/>
            </el-icon>
            <span>员工管理</span>
          </template>
          <el-menu-item index="2-1" :route="{name: 'stafflist'}">
            <el-icon>
              <UserFilled/>
            </el-icon>
            <span>员工列表</span>
          </el-menu-item>
          <el-menu-item index="2-2" :route="{name: 'staffadd'}">
            <el-icon>
              <UserFilled/>
            </el-icon>
            <span>新增员工</span>
          </el-menu-item>
        </el-sub-menu>
        <el-sub-menu index="3">
          <template #title>
            <el-icon>
              <BellFilled/>
            </el-icon>
            <span>作业票管理</span>
          </template>
          <el-menu-item index="3-1" :route="{name: 'inform_publish'}">
            <el-icon>
              <CirclePlusFilled/>
            </el-icon>
            <span>作业票办理</span>
          </el-menu-item>
          <el-menu-item index="3-2" :route="{name: 'inform_list'}">
            <el-icon>
              <List/>
            </el-icon>
            <span>作业票列表</span>
          </el-menu-item>
        </el-sub-menu>
        <el-sub-menu index="4">
          <template #title>
            <el-icon>
              <Avatar/>
            </el-icon>
            <span>用户管理</span>
          </template>
          <el-menu-item index="4-1" :route="{name: 'staff_add'}">
            <el-icon>
              <CirclePlusFilled/>
            </el-icon>
            <span>新增用户</span>
          </el-menu-item>
          <el-menu-item index="4-2" :route="{name: 'staff_list'}">
            <el-icon>
              <List/>
            </el-icon>
            <span>用户列表</span>
          </el-menu-item>
        </el-sub-menu>
        <el-sub-menu index="5">
          <template #title>
            <el-icon>
              <setting/>
            </el-icon>
            <span>系统设置</span>
          </template>
          <el-menu-item index="5-1" :route="{name: 'unit'}">
            <el-icon>
              <List/>
            </el-icon>
            <span>单位维护</span>
          </el-menu-item>
          <el-menu-item index="5-2" :route="{name: 'team'}">
            <el-icon>
              <List/>
            </el-icon>
            <span>班组维护</span>
          </el-menu-item>
          <el-menu-item index="5-3" :route="{name: 'violation'}">
            <el-icon>
              <List/>
            </el-icon>
            <span>违章种类维护</span>
          </el-menu-item>
          <el-menu-item index="5-4" :route="{name: 'station'}">
            <el-icon>
              <List/>
            </el-icon>
            <span>岗位</span>
          </el-menu-item>
          <el-menu-item index="5-5" :route="{name: 'responsibility'}">
            <el-icon>
              <List/>
            </el-icon>
            <span>责任书</span>
          </el-menu-item>
          <el-menu-item index="5-6" :route="{name: 'risk'}">
            <el-icon>
              <List/>
            </el-icon>
            <span>风险告知卡</span>
          </el-menu-item>
        </el-sub-menu>

      </el-menu>
    </el-aside>
    <el-container>
      <el-header class="header">
        <el-page-header icon="ArrowLeft" @click="goBack">
          <template #content>
            <span class="text-large font-400 mr-3"> 返回 </span>
          </template>
        </el-page-header>
        <el-dropdown>
    <span class="el-dropdown-link">
      {{ realname }}
      <el-icon class="el-icon--right">
        <arrow-down/>
      </el-icon>
    </span>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item>修改密码</el-dropdown-item>
              <el-dropdown-item @click="onSettingButton">
                <el-icon>
                  <Setting/>
                </el-icon>
                设置
              </el-dropdown-item>
              <!--              <el-dropdown-item>Action 2</el-dropdown-item>-->
              <!--              <el-dropdown-item>Action 3</el-dropdown-item>-->
              <!--              <el-dropdown-item disabled>Action 4</el-dropdown-item>-->
              <el-dropdown-item divided @click="remove">注销</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </el-header>
      <el-main>
        <RouterView></RouterView>
      </el-main>
      <el-footer>
        <div class="footer">
          <p>ICP备案号：<a href="https://beian.miit.gov.cn/" target="_blank">渝ICP备2024035859号</a></p>
          <!--          <p>版权所有 &copy; 2024 中国化学工程第七建设有限公司泸州污水处理厂项目</p>-->
        </div>
      </el-footer>
    </el-container>
  </el-container>
</template>

<style scoped>
.footer {
  background-color: #f1f1f1;
  text-align: center;
  padding: 10px;
  position: fixed;
  bottom: 0;
  width: 100%;
  font-size: 14px;
  color: #666;
}

.header {
  height: 60px;
  background-color: #fff;
  border-bottom: 1px solid #e6e6e6;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.container {
  height: 100vh;
}

.brand {
  color: white;
  text-decoration: none;
  border-bottom: 1px solid;
  background-color: #242f42;
  height: 60px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 20px;
}

.aside {
  background-color: #324157;
  box-shadow: 0 14px 28px rgba(0, 0, 0, .25), 0 10px 10px rgba(0, 0, 0, .22) !important;
}
</style>