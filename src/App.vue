<script setup>
import {RouterView} from 'vue-router'
import {onMounted} from "vue";
onMounted(() => {
  console.log('加载')
})
</script>

<template>
  <RouterView/>
</template>

<style>
* {
  margin: 0;
  padding: 0;
}
</style>
