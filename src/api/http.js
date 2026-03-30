import axios from "axios"
import {useAuthStore} from "@/stores/auth";
import {ElMessage} from "element-plus";
import router from '../router';

class Http {
    constructor() {
        this.instance = axios.create({
            baseURL: import.meta.env.VITE_BASE_URL,
            timeout: 6000
        });

        // 请求拦截器
        this.instance.interceptors.request.use((config) => {
            const authStore = useAuthStore()
            const token = authStore.token
            if (token) {
                config.headers.Authorization = "JWT " + token
            }
            // config.headers.Referer = window.location.href; // 当前页面完整 URL（含 # 后的路由）
            config.headers['X-Frontend-Path'] = window.location.href;

            // console.log('config', config)
            return config
        }, (error) => {
            // 处理请求拦截器的错误
            return Promise.reject(error);
        });

        // 响应拦截器
        this.instance.interceptors.response.use(
            (response) => {
                // 2xx 范围内的状态码都会触发该函数
                // console.log("response", response)
                return response;
            },
            (error) => {
                // 超出 2xx 范围的状态码都会触发该函数
                // console.log("error response", error.response);

                // 处理401未授权错误
                if (error.response && error.response.status === 401) {
                    // console.log('token过期或未授权');
                    const authStore = useAuthStore();
                    authStore.removeUserToken(); // 清除无效token
                    router.push('/login');
                    ElMessage.error('您的登录已过期，请重新登录');
                }

                // 处理403权限不足错误
                if (error.response && error.response.status === 403) {
                    // console.log('没有权限');
                    ElMessage.error('权限不足，无法访问');
                }

                // 处理500服务器错误
                if (error.response && error.response.status === 500) {
                    ElMessage.error('服务器内部错误，请稍后再试');
                }

                return Promise.reject(error);
            }
        );
    }

    // 各种请求方法保持不变
    post(path, data, config) {
        return new Promise(async (resolve, reject) => {
            try {
                let result = await this.instance.post(path, data, config)
                resolve(result.data);
            } catch (err) {
                try {
                    let detail = err.response?.data?.detail;
                    reject(detail || '请求失败');
                } catch {
                    reject('服务器错误！')
                }
            }
        })
    }

    get(path, params) {
        return new Promise(async (resolve, reject) => {
            try {
                let result = await this.instance.get(path, {params})
                resolve(result.data)
            } catch (err) {
                let detail = err.response?.data?.detail;
                reject(detail || '请求失败');
            }
        })
    }

    // 其他方法保持不变...
    getfile(path, params) {
        return new Promise(async (resolve, reject) => {
            try {
                let result = await this.instance.get(path, {params, responseType: 'blob'})
                resolve(result.data)
            } catch (err) {
                reject(err);
            }
        })
    }

    put(path, data) {
        return new Promise(async (resolve, reject) => {
            try {
                let result = await this.instance.put(path, data)
                resolve(result.data);
            } catch (err) {
                let detail = err.response?.data?.detail;
                reject(detail || '请求失败');
            }
        })
    }

    delete(path) {
        return new Promise(async (resolve, reject) => {
            try {
                let result = await this.instance.delete(path)
                resolve(result);
            } catch (err) {
                let detail = err.response?.data?.detail;
                reject(detail || '请求失败');
            }
        })
    }

    downloadFile(path, params) {
        return new Promise(async (resolve, reject) => {
            try {
                let result = await this.instance.get(path, {
                    params,
                    responseType: "blob"
                })
                resolve(result)
            } catch (err) {
                let detail = err.response?.data?.detail;
                reject(detail || '请求失败');
            }
        })
    }
}

export default new Http()
