<!--&lt;!&ndash; NotFound.vue &ndash;&gt;-->
<!--<template>-->
<!--  <div class="not-found-container">-->
<!--    <div class="content">-->
<!--      <h1 class="status-code">404</h1>-->
<!--      <h2 class="message">页面不存在或已丢失</h2>-->
<!--      <div class="button-group">-->
<!--        <button @click="goBack" class="back-button">返回上一页</button>-->
<!--        <button @click="goHome" class="home-button">返回首页</button>-->
<!--      </div>-->
<!--    </div>-->
<!--  </div>-->
<!--</template>-->

<!--<script setup>-->
<!--import { useRouter } from 'vue-router'-->

<!--const router = useRouter()-->

<!--const goBack = () => {-->
<!--  if (window.history.state?.back) {-->
<!--    router.go(-1)-->
<!--  } else {-->
<!--    // 如果没有历史记录，则返回首页-->
<!--    router.push('/')-->
<!--  }-->
<!--}-->

<!--const goHome = () => {-->
<!--  router.push('/')-->
<!--}-->
<!--</script>-->

<!--<style scoped>-->
<!--.not-found-container {-->
<!--  height: 100vh;-->
<!--  display: flex;-->
<!--  align-items: center;-->
<!--  justify-content: center;-->
<!--  background-color: #f8f9fa;-->
<!--}-->

<!--.content {-->
<!--  text-align: center;-->
<!--  padding: 2rem;-->
<!--  max-width: 600px;-->
<!--}-->

<!--.status-code {-->
<!--  font-size: 8rem;-->
<!--  color: #6c757d;-->
<!--  margin: 0;-->
<!--  line-height: 1;-->
<!--}-->

<!--.message {-->
<!--  color: #343a40;-->
<!--  margin: 1rem 0 2rem;-->
<!--}-->

<!--.button-group {-->
<!--  display: flex;-->
<!--  gap: 1rem;-->
<!--  justify-content: center;-->
<!--}-->

<!--button {-->
<!--  padding: 0.75rem 1.5rem;-->
<!--  border: none;-->
<!--  border-radius: 0.375rem;-->
<!--  cursor: pointer;-->
<!--  font-size: 1rem;-->
<!--  transition: all 0.2s;-->
<!--}-->

<!--.back-button {-->
<!--  background-color: #6c757d;-->
<!--  color: white;-->
<!--}-->

<!--.back-button:hover {-->
<!--  background-color: #5a6268;-->
<!--}-->

<!--.home-button {-->
<!--  background-color: #0d6efd;-->
<!--  color: white;-->
<!--}-->

<!--.home-button:hover {-->
<!--  background-color: #0b5ed7;-->
<!--}-->
<!--</style>-->
<template>
  <div class="not-found-container">
    <div class="content">
      <h1 class="status-code">404</h1>
      <p class="message">Oops! 页面不存在或已丢失...</p>

      <div class="button-group">
        <button
            class="btn home-btn"
            @click="goToHome"
        >
          返回首页
        </button>

        <button
            class="btn back-btn"
            @click="goBack"
        >
          返回上一页
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const goToHome = () => {
  // 替换 'home' 为你的首页路由名称或路径
  router.push({ name: 'home' })
}

const goBack = () => {
  // 返回浏览历史中的上一页
  router.go(-1)
}
</script>

<style scoped>
.not-found-container {
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f8f9fa;
}

.content {
  text-align: center;
  padding: 2rem;
  max-width: 600px;
}

.status-code {
  font-size: 8rem;
  color: #343a40;
  margin: 0;
  line-height: 1;
}

.message {
  font-size: 1.5rem;
  color: #6c757d;
  margin: 1rem 0 2rem;
}

.button-group {
  display: flex;
  gap: 1rem;
  justify-content: center;
}

.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 0.375rem;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.home-btn {
  background-color: #007bff;
  color: white;
}

.home-btn:hover {
  background-color: #0056b3;
}

.back-btn {
  background-color: #6c757d;
  color: white;
}

.back-btn:hover {
  background-color: #5a6268;
}
</style>