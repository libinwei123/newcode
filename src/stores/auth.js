// import {ref, computed, reactive} from 'vue'
// import {defineStore} from 'pinia'
//
// const USER_KEY = "JOB_USER_KEY"
// const TOKEN_KEY = "JOB_TOKEN_KEY"
// const MENU_KEY = "JOB_MENU_KEY"
// const PATHS_KEY = "JOB_PATHS_KEY"
// export const useAuthStore = defineStore('auth', () => {
//     let _user = ref({})
//     let _token = ref("")
//     let _menu = ref([])
//     let _paths = ref([])
//
//     function setUserToken(user, token, menu, paths) {
//         //保存到对象上,到内存中
//         _token.value = token
//         _user.value = user
//         _menu.value = menu
//         _paths.value = paths
//
//         //存储到浏览器,localStorge中(硬盘上)
//         sessionStorage.setItem(TOKEN_KEY, token)
//         sessionStorage.setItem(USER_KEY, JSON.stringify(user))
//         sessionStorage.setItem(MENU_KEY, JSON.stringify(menu))
//         sessionStorage.setItem(PATHS_KEY, JSON.stringify(paths))
//     }
//
//     function RemoveUserToken() {
//         _token.value = ""
//         _user.value = {}
//         _menu.value = []
//         _paths.value = []
//
//         sessionStorage.removeItem(TOKEN_KEY)
//         sessionStorage.removeItem(USER_KEY)
//         sessionStorage.removeItem(MENU_KEY)
//         sessionStorage.removeItem(PATHS_KEY)
//     }
//
//     //计算属性
//     let user = computed(() => {
//         if (Object.keys(_user.value).length === 0) {
//             //如果_user是一个空对象，那么就试图从localStorge中读取
//             let user_str = sessionStorage.getItem(USER_KEY)
//             if (user_str) {
//                 _user.value = JSON.parse(user_str)
//             }
//         }
//         return _user.value
//     })
//     let menu = computed(() => {
//         if (Object.keys(_menu.value).length === 0) {
//             //如果_user是一个空对象，那么就试图从localStorge中读取
//             let menu_str = sessionStorage.getItem(MENU_KEY)
//             if (menu_str) {
//                 _menu.value = JSON.parse(menu_str)
//             }
//         }
//         return _menu.value
//     })
//     let paths = computed(() => {
//         if (Object.keys(_paths.value).length === 0) {
//             //如果_user是一个空对象，那么就试图从localStorge中读取
//             let paths_str = sessionStorage.getItem(PATHS_KEY)
//             if (paths_str) {
//                 _paths.value = JSON.parse(paths_str)
//             }
//         }
//         return _paths.value
//     })
//     let token = computed(() => {
//         if (!_token.value) {
//             //如果_user是一个空对象，那么就试图从localStorge中读取
//             let token_str = sessionStorage.getItem(TOKEN_KEY)
//             if (token_str) {
//                 _token.value = token_str
//             }
//         }
//         return _token.value
//     })
//     let is_logined = computed(() => {
//         return !!(Object.keys(user.value).length > 0 && token.value);
//     })
//
//
//     //想要让外面访问到的就必须返回
//     return {setUserToken, user, token, is_logined, RemoveUserToken, menu, paths}
// })
import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import CryptoJS from 'crypto-js'

const SECRET_KEY = import.meta.env.VITE_APP_SECRET_KEY // 推荐使用环境变量
const USER_KEY = "JOB_USER_KEY"
const TOKEN_KEY = "JOB_TOKEN_KEY"
const MENU_KEY = "JOB_MENU_KEY"
const PATHS_KEY = "JOB_PATHS_KEY"

// 加密存储函数（修正版）
const setEncryptedItem = (key, data) => {
    try {
        const ciphertext = CryptoJS.AES.encrypt(
            JSON.stringify(data), // 统一序列化处理
            SECRET_KEY
        ).toString()
        localStorage.setItem(key, ciphertext)
    } catch (error) {
        console.error('加密存储失败:', error)
    }
}

// 解密读取函数（修正版）
const getDecryptedItem = (key) => {
    try {
        const ciphertext = localStorage.getItem(key)
        if (!ciphertext) return null

        const bytes = CryptoJS.AES.decrypt(ciphertext, SECRET_KEY)
        const decrypted = bytes.toString(CryptoJS.enc.Utf8)
        return JSON.parse(decrypted)
    } catch (error) {
        console.error('解密失败:', error)
        return null
    }
}

export const useAuthStore = defineStore('auth', () => {
    // 响应式状态
    const _user = ref(getDecryptedItem(USER_KEY) || {})
    const _token = ref(getDecryptedItem(TOKEN_KEY) || "")
    const _menu = ref(getDecryptedItem(MENU_KEY) || [])
    const _paths = ref(getDecryptedItem(PATHS_KEY) || [])

    // 设置用户凭证方法（修正版）
    const setUserToken = (user, token, menu, paths) => {
        // 更新内存状态
        _user.value = user
        _token.value = token
        _menu.value = menu
        _paths.value = paths

        // 同步存储到localStorage
        setEncryptedItem(USER_KEY, user)
        setEncryptedItem(TOKEN_KEY, token)
        setEncryptedItem(MENU_KEY, menu)
        setEncryptedItem(PATHS_KEY, paths)
    }

    // 清除凭证方法
    const removeUserToken = () => {
        _user.value = {}
        _token.value = ""
        _menu.value = []
        _paths.value = []

        localStorage.removeItem(USER_KEY)
        localStorage.removeItem(TOKEN_KEY)
        localStorage.removeItem(MENU_KEY)
        localStorage.removeItem(PATHS_KEY)
    }

    // 计算属性（优化版）
    const user = computed(() => _user.value)
    const token = computed(() => _token.value)
    const menu = computed(() => _menu.value)
    const paths = computed(() => _paths.value)
    const is_logined = computed(() => {
        return !!(
            _token.value &&
            Object.keys(_user.value).length > 0
        )
    })

    return {
        setUserToken,
        removeUserToken,
        user,
        token,
        menu,
        paths,
        is_logined
    }
})