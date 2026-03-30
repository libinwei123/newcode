import {createRouter, createWebHashHistory} from 'vue-router'
import {useAuthStore} from "@/stores/auth.js";
import {ElMessage} from 'element-plus';

import frame_routes from "@/router/frame"
import login_routes from "@/router/login"

const router = createRouter({
    history: createWebHashHistory(import.meta.env.BASE_URL), routes: frame_routes.concat(login_routes).concat()
})
const whiteList = ['/login', '/notfound', '/jobsite/hotwork'] // 根据实际路由路径填写
router.beforeEach((to, from, next) => {
    //判断用户是否登录，如果没有登录，并且访问的页面不是登录页面，就跳转登录页面
    const authStore = useAuthStore()
    // console.log(to.meta)
    if (!to.meta.requiresAuth) {
        next()
        return
    }
    if (to.fullPath.includes('token')) {
        // console.log(to.query.token)
        // console.log('存在')
        return
    }
    if (!authStore.is_logined && to.name !== 'login') {
        ElMessage.error("请先登陆后进行操作")
        return {name: "login"}
    }
    if (authStore.is_logined && to.name === 'login') {
        ElMessage.error("您已登录，请勿前往登录页面！")
        return {name: "home"}
    }
    if (authStore.is_logined && !whiteList.includes(to.path)) {
        if (!authStore.paths.includes(to.path)) {
            ElMessage.error("页面走丢咯！")
            return {name: "notfound"}
        }
    }
    // console.log("前往fullPath", to.fullPath)
    // console.log(to)
    // console.log("前往path", to.path)
    // 1. 先处理白名单路径
    // if (whiteList.includes(to.path)) {
    //     return next() // 直接放行
    // }
    // if (!authStore.paths.includes(to.path)) {
    //     ElMessage.error("您没有权限访问该页面！")
    //     return {name: "notfound"}
    // }
})

export default router
