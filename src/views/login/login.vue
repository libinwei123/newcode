<!--&lt;!&ndash;<script setup name="login">&ndash;&gt;-->
<!--import login_img from "@/assets/image/中国化学.png"-->
<!--import {onMounted, reactive, ref} from "vue"-->
<!--import {useAuthStore} from "@/stores/auth"-->
<!--import {useRouter} from "vue-router"-->
<!--import authHttp from "@/api/authHttp"-->
<!--import {ElMessage} from "element-plus"-->
<!--import CryptoJS from "crypto-js";-->
<!--import forge from 'node-forge';-->
<!--import JSEncrypt from 'jsencrypt';-->

<!--let loading = ref(false)-->

<!--const authStore = useAuthStore()-->
<!--const router = useRouter()-->
<!--let form = reactive({-->
<!--account: '',-->
<!--password: ''-->
<!--})-->
<!--let publickey = ref()-->
<!--onMounted(async () => {-->
<!--//获取公钥-->
<!--let data = await authHttp.secret()-->
<!--publickey.value = data.public_key-->
<!--// console.log(publickey.value)-->
<!--}-->
<!--)-->
<!--const Encryption = (content) => {-->
<!--const encrypt = new JSEncrypt()-->
<!--encrypt.setPublicKey(publickey.value)-->
<!--return encrypt.encrypt(content)-->
<!--}-->
<!--// function encryptData(publicKeyPem, data) {-->
<!--//   const publicKey = forge.pki.publicKeyFromPem(publicKeyPem);-->
<!--//   const encrypted = publicKey.encrypt(data, 'RSA-OAEP');-->
<!--//   return forge.util.encode64(encrypted);  // 返回 Base64 编码的加密数据-->
<!--// }-->

<!--const onSubmit = async () => {-->
<!--let pwdRgx = /^[0-9a-zA-Z_-]{6,20}/-->
<!--// let emailRgx = /^([a-zA-Z0-9_-])+@([a-zA-Z0-9_-])+(.[a-zA-Z0-9])+/-->
<!--// if(!(emailRgx.test(form.email))){-->
<!--// alert('邮箱格式不满足！')-->
<!--// ElMessage.info('邮箱格式不满足！')-->
<!--// return;-->
<!--// }-->
<!--if (!(pwdRgx.test(form.password))) {-->
<!--ElMessage.info("密码格式不满足！")-->
<!--return-->
<!--}-->
<!--// console.log(typeof form)-->
<!--let message = {-->
<!--"account": form.account,-->
<!--"password": form.password,-->
<!--}-->
<!--// console.log(message)-->
<!--// 3.  第三个版本：改成了异步调用的方式-->
<!--try {-->
<!--loading.value = true-->
<!--console.log(message)-->
<!--message.account = Encryption(form.account)-->
<!--message.password = Encryption(form.password)-->

<!--let data = await authHttp.login(message);-->
<!--// console.log('data:', data);-->
<!--let token = data.token;-->
<!--let user = data.user;-->
<!--console.log(data.menu)-->
<!--window.sessionStorage.setItem("menuList", JSON.stringify(data.menu));-->
<!--ElMessage.success("登录成功")-->
<!--loading.value = false-->
<!--authStore.setUserToken(user, token);-->
<!--// 跳转到OA系统的首页-->
<!--router.push({name: "home"})-->
<!--} catch (detail) {-->
<!--loading.value = false-->
<!--ElMessage.error(detail)-->
<!--}-->
<!--}-->
<!--// axios-->
<!--// promise-->
<!--// 配置：设置超时时间-->
<!--// url：完整的url-->

<!--// 1. 第一版：直接使用axios-->
<!--// axios.post("http://127.0.0.1:8000/auth/login", {-->
<!--//     email: form.email,-->
<!--//     password: form.password-->
<!--// }).then((res) => {-->
<!--//     // then：代表是成功的情况（在这里，代表返回的状态码是200）-->
<!--//     let data = res.data;-->
<!--//     let token = data.token;-->
<!--//     let user = data.user;-->
<!--//     authStore.setUserToken(user, token);-->
<!--//     // 跳转到OA系统的首页-->
<!--//     router.push({name: "frame"})-->
<!--// }).catch((err) => {-->
<!--//     // catch：代表失败的情况（在这里，代表返回的状态码是非200）-->
<!--//     let detail = err.response.data.detail;-->
<!--//     alert(detail);-->
<!--// })-->

<!--// 2. 第二个版本：对axios进行了一层封装-->
<!--// authHttp.login(form.email, form.password).then(res => {-->
<!--//     let data = res.data;-->
<!--//     let token = data.token;-->
<!--//     let user = data.user;-->
<!--//     authStore.setUserToken(user, token);-->
<!--//     // 跳转到OA系统的首页-->
<!--//     router.push({name: "frame"})-->
<!--// }).catch((err) => {-->
<!--//     // catch：代表失败的情况（在这里，代表返回的状态码是非200）-->
<!--//     let detail = err.response.data.detail;-->
<!--//     alert(detail);-->
<!--// })-->

<!--// 3. 第三个版本：改成了异步调用的方式-->
<!--//   try {-->
<!--//     let data = await authHttp.login(form.email, form.password)-->
<!--//     console.log('data:', data);-->
<!--//     let token = data.token;-->
<!--//     let user = data.user;-->
<!--//     authStore.setUserToken(user, token);-->
<!--//     // 跳转到OA系统的首页-->
<!--//     router.push({name: "home"})-->
<!--//   } catch (detail) {-->
<!--//     // alert(detail)-->
<!--//     ElMessage.error(detail)-->
<!--//   }-->
<!--// }-->
<!--&lt;!&ndash;</script>&ndash;&gt;-->

<!--&lt;!&ndash;<template>&ndash;&gt;-->
<!--&lt;!&ndash;  <div v-loading.fullscreen.lock="loading"/>&ndash;&gt;-->
<!--&lt;!&ndash;  <div class="dowebok">&ndash;&gt;-->
<!--&lt;!&ndash;    <div class="container-login100">&ndash;&gt;-->
<!--&lt;!&ndash;      <div class="wrap-login100">&ndash;&gt;-->
<!--&lt;!&ndash;        <div class="login100-pic js-tilt" data-tilt>&ndash;&gt;-->
<!--&lt;!&ndash;          <img :src="login_img" alt="IMG"/>&ndash;&gt;-->
<!--&lt;!&ndash;        </div>&ndash;&gt;-->

<!--&lt;!&ndash;        <div class="login100-form validate-form">&ndash;&gt;-->
<!--&lt;!&ndash;          <span class="login100-form-title"> 欢迎回来 </span>&ndash;&gt;-->

<!--&lt;!&ndash;          <div class="wrap-input100 validate-input">&ndash;&gt;-->
<!--&lt;!&ndash;            <input class="input100" type="text" placeholder="账号" v-model="form.account" @keydown.enter="onSubmit"/>&ndash;&gt;-->
<!--&lt;!&ndash;            <span class="focus-input100"></span>&ndash;&gt;-->
<!--&lt;!&ndash;            <span class="symbol-input100">&ndash;&gt;-->
<!--&lt;!&ndash;                            <i class="iconfont icon-fa-envelope" aria-hidden="true"></i>&ndash;&gt;-->
<!--&lt;!&ndash;                        </span>&ndash;&gt;-->
<!--&lt;!&ndash;          </div>&ndash;&gt;-->

<!--&lt;!&ndash;          <div class="wrap-input100 validate-input">&ndash;&gt;-->
<!--&lt;!&ndash;            <input class="input100" type="password" name="password" placeholder="密码" v-model="form.password"&ndash;&gt;-->
<!--&lt;!&ndash;                   @keydown.enter="onSubmit"/>&ndash;&gt;-->
<!--&lt;!&ndash;            <span class="focus-input100"></span>&ndash;&gt;-->
<!--&lt;!&ndash;            <span class="symbol-input100">&ndash;&gt;-->
<!--&lt;!&ndash;                            <i class="iconfont icon-fa-lock" aria-hidden="true"></i>&ndash;&gt;-->
<!--&lt;!&ndash;                        </span>&ndash;&gt;-->
<!--&lt;!&ndash;          </div>&ndash;&gt;-->

<!--&lt;!&ndash;          <div class="container-login100-form-btn">&ndash;&gt;-->
<!--&lt;!&ndash;            <button class="login100-form-btn" @click="onSubmit">&ndash;&gt;-->
<!--&lt;!&ndash;              登陆&ndash;&gt;-->
<!--&lt;!&ndash;            </button>&ndash;&gt;-->
<!--&lt;!&ndash;          </div>&ndash;&gt;-->
<!--&lt;!&ndash;        </div>&ndash;&gt;-->
<!--&lt;!&ndash;      </div>&ndash;&gt;-->
<!--&lt;!&ndash;    </div>&ndash;&gt;-->
<!--&lt;!&ndash;  </div>&ndash;&gt;-->
<!--&lt;!&ndash;</template>&ndash;&gt;-->

<!--&lt;!&ndash;<style scoped src="@/assets/css/login.css"></style>&ndash;&gt;-->
<!--&lt;!&ndash;<style scoped src="@/assets/iconfont/iconfont.css"></style>&ndash;&gt;-->
<!--<script setup name="login">-->
<!--import login_img from "@/assets/image/中国化学.png"-->
<!--import {onMounted, reactive, ref} from "vue"-->
<!--import {useAuthStore} from "@/stores/auth"-->
<!--import {useRouter} from "vue-router"-->
<!--import authHttp from "@/api/authHttp"-->
<!--import {ElMessage} from "element-plus"-->
<!--import CryptoJS from "crypto-js";-->
<!--import forge from 'node-forge';-->
<!--import JSEncrypt from 'jsencrypt';-->

<!--let loading = ref(false)-->

<!--const authStore = useAuthStore()-->
<!--const router = useRouter()-->
<!--let form = reactive({-->
<!--  account: '',-->
<!--  password: '',-->
<!--  capthca: ""-->
<!--})-->
<!--let publickey = ref()-->
<!--onMounted(async () => {-->
<!--      //获取公钥-->
<!--      let data = await authHttp.secret()-->
<!--      publickey.value = data.public_key-->
<!--      // console.log(publickey.value)-->
<!--    }-->
<!--)-->
<!--const Encryption = (content) => {-->
<!--  const encrypt = new JSEncrypt()-->
<!--  encrypt.setPublicKey(publickey.value)-->
<!--  return encrypt.encrypt(content)-->
<!--}-->
<!--// function encryptData(publicKeyPem, data) {-->
<!--//   const publicKey = forge.pki.publicKeyFromPem(publicKeyPem);-->
<!--//   const encrypted = publicKey.encrypt(data, 'RSA-OAEP');-->
<!--//   return forge.util.encode64(encrypted);  // 返回 Base64 编码的加密数据-->
<!--// }-->

<!--const onSubmit = async () => {-->
<!--  let pwdRgx = /^[0-9a-zA-Z_-]{6,20}/-->
<!--  // let emailRgx = /^([a-zA-Z0-9_-])+@([a-zA-Z0-9_-])+(.[a-zA-Z0-9])+/-->
<!--  // if(!(emailRgx.test(form.email))){-->
<!--  // alert('邮箱格式不满足！')-->
<!--  // ElMessage.info('邮箱格式不满足！')-->
<!--  // return;-->
<!--  // }-->
<!--  if (!(pwdRgx.test(form.password))) {-->
<!--    ElMessage.info("密码格式不满足！")-->
<!--    return-->
<!--  }-->
<!--  // console.log(typeof form)-->
<!--  let message = {-->
<!--    "account": form.account,-->
<!--    "password": form.password,-->
<!--  }-->
<!--  // console.log(message)-->
<!--  // 3.  第三个版本：改成了异步调用的方式-->
<!--  try {-->
<!--    loading.value = true-->
<!--    console.log(message)-->
<!--    message.account = Encryption(form.account)-->
<!--    message.password = Encryption(form.password)-->

<!--    let data = await authHttp.login(message);-->
<!--    // console.log('data:', data);-->
<!--    let token = data.token;-->
<!--    let user = data.user;-->
<!--    let menu = data.menu-->
<!--    let paths = data.paths-->
<!--    console.log("data.menu", data.paths)-->
<!--    window.sessionStorage.setItem("menuList", JSON.stringify(data.menu));-->
<!--    ElMessage.success("登录成功")-->
<!--    loading.value = false-->
<!--    authStore.setUserToken(user, token, menu, paths);-->
<!--    // 跳转到OA系统的首页-->
<!--    router.push({name: "home"})-->
<!--  } catch (detail) {-->
<!--    loading.value = false-->
<!--    ElMessage.error(detail)-->
<!--  }-->
<!--}-->
<!--// axios-->
<!--// promise-->
<!--// 配置：设置超时时间-->
<!--// url：完整的url-->

<!--// 1. 第一版：直接使用axios-->
<!--// axios.post("http://127.0.0.1:8000/auth/login", {-->
<!--//     email: form.email,-->
<!--//     password: form.password-->
<!--// }).then((res) => {-->
<!--//     // then：代表是成功的情况（在这里，代表返回的状态码是200）-->
<!--//     let data = res.data;-->
<!--//     let token = data.token;-->
<!--//     let user = data.user;-->
<!--//     authStore.setUserToken(user, token);-->
<!--//     // 跳转到OA系统的首页-->
<!--//     router.push({name: "frame"})-->
<!--// }).catch((err) => {-->
<!--//     // catch：代表失败的情况（在这里，代表返回的状态码是非200）-->
<!--//     let detail = err.response.data.detail;-->
<!--//     alert(detail);-->
<!--// })-->

<!--// 2. 第二个版本：对axios进行了一层封装-->
<!--// authHttp.login(form.email, form.password).then(res => {-->
<!--//     let data = res.data;-->
<!--//     let token = data.token;-->
<!--//     let user = data.user;-->
<!--//     authStore.setUserToken(user, token);-->
<!--//     // 跳转到OA系统的首页-->
<!--//     router.push({name: "frame"})-->
<!--// }).catch((err) => {-->
<!--//     // catch：代表失败的情况（在这里，代表返回的状态码是非200）-->
<!--//     let detail = err.response.data.detail;-->
<!--//     alert(detail);-->
<!--// })-->

<!--// 3. 第三个版本：改成了异步调用的方式-->
<!--//   try {-->
<!--//     let data = await authHttp.login(form.email, form.password)-->
<!--//     console.log('data:', data);-->
<!--//     let token = data.token;-->
<!--//     let user = data.user;-->
<!--//     authStore.setUserToken(user, token);-->
<!--//     // 跳转到OA系统的首页-->
<!--//     router.push({name: "home"})-->
<!--//   } catch (detail) {-->
<!--//     // alert(detail)-->
<!--//     ElMessage.error(detail)-->
<!--//   }-->
<!--// }-->
<!--import axios from 'axios';-->

<!--// 验证码文本（Base64图片或文本）-->
<!--const captcha = ref('');-->
<!--// 用户输入-->
<!--const userInput = ref('');-->

<!--// 初始化时获取验证码-->
<!--onMounted(() => refreshCaptcha());-->

<!--const captchaImage = ref('')-->
<!--const captchaCode = ref('')-->
<!--const captchaUUID = ref('')-->

<!--// 获取验证码-->
<!--const refreshCaptcha = async () => {-->
<!--  try {-->
<!--    const response = await authHttp.getcapthca()-->
<!--    console.log(response)-->
<!--    captchaImage.value = response.image-->
<!--    // console.log('captchaImage', captchaImage.value)-->
<!--    captchaUUID.value = response.uuid-->
<!--  } catch (error) {-->
<!--    console.log(error)-->
<!--    console.error('验证码获取失败')-->
<!--  }-->
<!--}-->

<!--// 初始化时获取验证码-->
<!--// refreshCaptcha()-->
<!--</script>-->

<!--<template>-->
<!--  <div v-loading.fullscreen.lock="loading" element-loading-text="正在验证..."-->
<!--       element-loading-background="rgba(255, 255, 255, 0.8)"/>-->
<!--  <div class="modern-login-wrap">-->
<!--    <div class="login-container">-->
<!--      <div class="animated-card">-->
<!--        <div class="brand-section">-->
<!--          &lt;!&ndash;          <img :src="login_img" alt="中国化学" class="brand-logo"/>&ndash;&gt;-->
<!--          <h1 class="brand-title">泸州污水处理厂项目</h1>-->
<!--          <h1 class="brand-title">安全内业资料管理系统</h1>-->
<!--        </div>-->

<!--        <div class="form-container">-->
<!--          <div class="form-header">-->
<!--            <h2>欢迎回来</h2>-->
<!--            <p>请输入您的账号密码登录系统</p>-->
<!--          </div>-->

<!--          <div class="input-group">-->
<!--            <label>账号</label>-->
<!--            <div class="input-field">-->
<!--              <i class="iconfont icon-fa-envelope input-icon"></i>-->
<!--              <input-->
<!--                  v-model="form.account"-->
<!--                  type="text"-->
<!--                  placeholder="请输入账号"-->
<!--                  class="modern-input"-->
<!--                  @keydown.enter="onSubmit"-->
<!--              />-->
<!--            </div>-->
<!--          </div>-->

<!--          <div class="input-group">-->
<!--            <label>密码</label>-->
<!--            <div class="input-field">-->
<!--              <i class="iconfont icon-fa-lock input-icon"></i>-->
<!--              <input-->
<!--                  v-model="form.password"-->
<!--                  type="password"-->
<!--                  placeholder="请输入密码"-->
<!--                  class="modern-input"-->
<!--              />-->
<!--            </div>-->
<!--          </div>-->
<!--          <div class="input-group">-->
<!--            <label>验证码</label>-->
<!--            <div class="input-field">-->
<!--              <i class="iconfont icon-fa-envelope input-icon"></i>-->
<!--              <input-->
<!--                  v-model="form.capthca"-->
<!--                  type="password"-->
<!--                  placeholder="请输入验证码"-->
<!--                  class="modern-input"-->
<!--                  @keydown.enter="onSubmit"-->
<!--              />-->
<!--              <img :src="captchaImage" @click="refreshCaptcha" class="captcha-img"/>-->
<!--            </div>-->

<!--          </div>-->

<!--          <button-->
<!--              class="login-btn"-->
<!--              :class="{ loading }"-->
<!--              @click="onSubmit"-->
<!--              :disabled="loading"-->
<!--          >-->
<!--            <span v-if="!loading">立即登录</span>-->
<!--            <div v-else class="loader"></div>-->
<!--          </button>-->
<!--        </div>-->
<!--      </div>-->
<!--    </div>-->
<!--  </div>-->
<!--</template>-->

<!--<style scoped>-->
<!--/* 现代渐变背景 */-->
<!--.modern-login-wrap {-->
<!--  min-height: 100vh;-->
<!--  background: linear-gradient(135deg, #6B73FF 0%, #000DFF 100%);-->
<!--  display: flex;-->
<!--  align-items: center;-->
<!--  justify-content: center;-->
<!--  padding: 2rem;-->
<!--}-->

<!--.login-container {-->
<!--  background: rgba(255, 255, 255, 0.95);-->
<!--  border-radius: 1.5rem;-->
<!--  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);-->
<!--  overflow: hidden;-->
<!--  width: 100%;-->
<!--  max-width: 800px;-->
<!--}-->

<!--.animated-card {-->
<!--  display: flex;-->
<!--  min-height: 500px;-->
<!--}-->

<!--.brand-section {-->
<!--  flex: 1;-->
<!--  background: linear-gradient(45deg, #3A40FF, #575CFF);-->
<!--  padding: 3rem;-->
<!--  display: flex;-->
<!--  flex-direction: column;-->
<!--  align-items: center;-->
<!--  justify-content: center;-->
<!--  color: white;-->
<!--}-->

<!--.brand-logo {-->
<!--  width: 120px;-->
<!--  margin-bottom: 2rem;-->
<!--}-->

<!--.brand-title {-->
<!--  font-size: 1.8rem;-->
<!--  font-weight: 600;-->
<!--  text-align: center;-->
<!--  margin-top: 1rem;-->
<!--}-->

<!--.form-container {-->
<!--  flex: 1;-->
<!--  padding: 4rem 3rem;-->
<!--}-->

<!--.form-header {-->
<!--  margin-bottom: 2.5rem;-->
<!--  text-align: center;-->
<!--}-->

<!--.form-header h2 {-->
<!--  font-size: 2rem;-->
<!--  color: #1a1a1a;-->
<!--  margin-bottom: 0.5rem;-->
<!--}-->

<!--.form-header p {-->
<!--  color: #666;-->
<!--}-->

<!--.input-group {-->
<!--  margin-bottom: 1.5rem;-->
<!--}-->

<!--.input-group label {-->
<!--  display: block;-->
<!--  margin-bottom: 0.5rem;-->
<!--  color: #444;-->
<!--  font-weight: 500;-->
<!--}-->

<!--.input-field {-->
<!--  position: relative;-->
<!--}-->

<!--.input-icon {-->
<!--  position: absolute;-->
<!--  left: 1rem;-->
<!--  top: 50%;-->
<!--  transform: translateY(-50%);-->
<!--  color: #999;-->
<!--  z-index: 1;-->
<!--}-->

<!--.modern-input {-->
<!--  width: 80%;-->
<!--  height: 48px;-->
<!--  padding: 0 1rem 0 2.5rem;-->
<!--  border: 2px solid #e0e0e0;-->
<!--  border-radius: 0.8rem;-->
<!--  font-size: 1rem;-->
<!--  transition: all 0.3s ease;-->
<!--}-->

<!--.modern-input:focus {-->
<!--  border-color: #3A40FF;-->
<!--  box-shadow: 0 0 0 3px rgba(58, 64, 255, 0.2);-->
<!--  outline: none;-->
<!--}-->

<!--.login-btn {-->
<!--  width: 100%;-->
<!--  height: 48px;-->
<!--  background: linear-gradient(45deg, #3A40FF, #575CFF);-->
<!--  color: white;-->
<!--  border: none;-->
<!--  border-radius: 0.8rem;-->
<!--  font-size: 1rem;-->
<!--  font-weight: 600;-->
<!--  cursor: pointer;-->
<!--  transition: all 0.3s ease;-->
<!--  margin-top: 1rem;-->
<!--}-->

<!--.login-btn:hover {-->
<!--  opacity: 0.9;-->
<!--  transform: translateY(-1px);-->
<!--  box-shadow: 0 5px 15px rgba(58, 64, 255, 0.3);-->
<!--}-->

<!--.login-btn:disabled {-->
<!--  background: #ddd;-->
<!--  cursor: not-allowed;-->
<!--  transform: none;-->
<!--  box-shadow: none;-->
<!--}-->

<!--.loader {-->
<!--  width: 24px;-->
<!--  height: 24px;-->
<!--  border: 3px solid #fff;-->
<!--  border-bottom-color: transparent;-->
<!--  border-radius: 50%;-->
<!--  animation: rotation 1s linear infinite;-->
<!--  margin: 0 auto;-->
<!--}-->

<!--@keyframes rotation {-->
<!--  0% {-->
<!--    transform: rotate(0deg);-->
<!--  }-->
<!--  100% {-->
<!--    transform: rotate(360deg);-->
<!--  }-->
<!--}-->

<!--@media (max-width: 768px) {-->
<!--  .animated-card {-->
<!--    flex-direction: column;-->
<!--  }-->

<!--  .brand-section {-->
<!--    padding: 2rem;-->
<!--  }-->

<!--  .form-container {-->
<!--    padding: 2rem;-->
<!--  }-->
<!--}-->
<!--</style>-->

<!--<style scoped src="@/assets/iconfont/iconfont.css"></style>-->
<script setup>
import {ref, reactive, onMounted} from 'vue'
import {useRouter} from 'vue-router'
import {ElMessage} from 'element-plus'
import JSEncrypt from 'jsencrypt'
import authHttp from '@/api/authHttp'
import {useAuthStore} from '@/stores/auth'
import login_img from '@/assets/image/中国化学.png'

const router = useRouter()
const authStore = useAuthStore()

// 响应式状态
const loading = ref(false)
const publickey = ref('')
const captchaImage = ref('')
const captchaUUID = ref('')

const form = reactive({
  account: '',
  password: '',
  captcha: ''
})

// 生命周期钩子
onMounted(async () => {
  await Promise.all([getPublicKey(), refreshCaptcha()])
})

// 获取公钥
const getPublicKey = async () => {
  try {
    const data = await authHttp.secret()
    publickey.value = data.public_key
  } catch (error) {
    ElMessage.error('公钥获取失败')
  }
}

// 获取验证码
const refreshCaptcha = async () => {
  try {
    const response = await authHttp.getcapthca()
    captchaImage.value = response.image
    captchaUUID.value = response.uuid
  } catch (error) {
    ElMessage.error('验证码获取失败')
  }
}

// RSA加密方法
const rsaEncrypt = (content) => {
  const encrypt = new JSEncrypt()
  encrypt.setPublicKey(publickey.value)
  return encrypt.encrypt(content)
}

// 表单提交处理
const onSubmit = async () => {
  try {
    // 表单验证
    if (!formValidate()) return

    loading.value = true

    // 准备加密数据
    const encryptedData = {
      account: rsaEncrypt(form.account),
      password: rsaEncrypt(form.password),
      captcha: form.captcha,
      uuid: captchaUUID.value
    }

    // 登录请求
    const {token, user, menu, paths} = await authHttp.login(encryptedData)

    // 存储数据
    window.sessionStorage.setItem("menuList", JSON.stringify(menu))
    authStore.setUserToken(user, token, menu, paths)

    // 跳转首页
    ElMessage.success("登录成功")
    router.push({name: "home"})
  } catch (error) {
    // console.log('111')
    ElMessage.error( extractChineseMessage(error) || '登录失败')
    await refreshCaptcha()
  } finally {
    loading.value = false
  }
}
function extractChineseMessage(jsonString) {
  try {
    // 解析外层JSON
    const parsedData = JSON.parse(jsonString);

    // 提取detail字段并处理内部JSON格式
    const detailStr = parsedData.detail;
    // 移除多余的单引号并解析内部JSON
    const cleanedDetailStr = detailStr.replace(/'/g, '"').replace('ErrorDetail(string=', '').replace('code=invalid)', '');
    const errorData = JSON.parse(cleanedDetailStr);

    // 提取错误信息中的中文文本
    const messages = errorData.non_field_errors.map(error => error.string);

    // 过滤出中文文本
    const chineseMessages = messages.filter(message => /[\u4e00-\u9fa5]/.test(message));

    return chineseMessages;
  } catch (error) {
    console.error('解析JSON失败:', error);
    return [];
  }
}
// 表单验证逻辑
const formValidate = () => {
  const validations = [
    {
      condition: form.account.trim().length < 3,
      message: "账号不能少于3个字符"
    },
    {
      condition: !/^[\w-]{6,20}$/.test(form.password),
      message: "密码需为6-20位字母、数字或下划线"
    },
    {
      condition: form.captcha.length !== 4,
      message: "验证码必须为4位字符"
    }
  ]

  for (const {condition, message} of validations) {
    if (condition) {
      ElMessage.warning(message)
      return false
    }
  }
  return true
}
</script>

<template>
  <div class="modern-login-wrap">
    <div class="login-container">
      <div class="animated-card">
        <div class="brand-section">
          <!--          <img :src="login_img" alt="企业Logo" class="brand-logo" />-->
          <h1 class="brand-title">15万吨／年高端无机精细化学品项目（一期水滑石）项目</h1>
          <h1 class="brand-title">安全内业资料管理系统</h1>
        </div>

        <div class="form-container">
          <div class="form-header">
            <h2>欢迎回来</h2>
            <p>请输入您的账号密码登录系统</p>
          </div>

          <form @submit.prevent="onSubmit">
            <div class="input-group">
              <label>账号</label>
              <div class="input-field">
                <i class="iconfont icon-fa-envelope input-icon"></i>
                <input
                    v-model.trim="form.account"
                    type="text"
                    placeholder="请输入账号"
                    class="modern-input"
                    maxlength="20"
                />
              </div>
            </div>

            <div class="input-group">
              <label>密码</label>
              <div class="input-field">
                <i class="iconfont icon-fa-lock input-icon"></i>
                <input
                    v-model.trim="form.password"
                    type="password"
                    placeholder="请输入密码"
                    class="modern-input"
                    maxlength="20"

                />
              </div>
            </div>

            <div class="input-group">
              <label>验证码</label>
              <div class="input-field captcha-field">
                <i class="iconfont icon-fa-lock input-icon"></i>
                <input
                    v-model.trim="form.captcha"
                    type="text"
                    placeholder="请输入验证码"
                    class="modern-input"
                    maxlength="4"
                />
                <img
                    :src="captchaImage"
                    @click="refreshCaptcha"
                    class="captcha-img"
                    alt="验证码"
                />
              </div>
            </div>

            <button
                class="login-btn"
                :disabled="loading"
                type="submit"
            >
              <span v-if="!loading">立即登录</span>
              <div v-else class="loader"></div>
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.modern-login-wrap {
  min-height: 100vh;
  background: linear-gradient(135deg, #6B73FF 0%, #000DFF 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}

.login-container {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 1.5rem;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  width: 100%;
  max-width: 800px;
}

.animated-card {
  display: flex;
  min-height: 500px;
}

.brand-section {
  flex: 1;
  background: linear-gradient(45deg, #3A40FF, #575CFF);
  padding: 3rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: white;
  text-align: center;
}

.brand-logo {
  width: 120px;
  margin-bottom: 2rem;
}

.brand-title {
  font-size: 1.8rem;
  font-weight: 600;
  margin: 0.5rem 0;
}

.form-container {
  flex: 1;
  padding: 4rem 3rem;
}

.form-header {
  margin-bottom: 2.5rem;
  text-align: center;
}

.form-header h2 {
  font-size: 2rem;
  color: #1a1a1a;
  margin-bottom: 0.5rem;
}

.form-header p {
  color: #666;
}

.input-group {
  margin-bottom: 1.5rem;
}

.input-group label {
  display: block;
  margin-bottom: 0.5rem;
  color: #444;
  font-weight: 500;
}

.input-field {
  position: relative;
}

.input-icon {
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: #999;
  z-index: 1;
}

.modern-input {
  width: 100%;
  height: 48px;
  padding: 0 1rem 0 2.5rem;
  border: 2px solid #e0e0e0;
  border-radius: 0.8rem;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.modern-input:focus {
  border-color: #3A40FF;
  box-shadow: 0 0 0 3px rgba(58, 64, 255, 0.2);
  outline: none;
}

.captcha-field {
  display: flex;
  gap: 1rem;
}

.captcha-img {
  height: 48px;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: opacity 0.3s;
}

.captcha-img:hover {
  opacity: 0.8;
}

.login-btn {
  width: 100%;
  height: 48px;
  background: linear-gradient(45deg, #3A40FF, #575CFF);
  color: white;
  border: none;
  border-radius: 0.8rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 1.5rem;
}

.login-btn:hover {
  opacity: 0.9;
  transform: translateY(-1px);
  box-shadow: 0 5px 15px rgba(58, 64, 255, 0.3);
}

.login-btn:disabled {
  background: #ddd;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.loader {
  width: 24px;
  height: 24px;
  border: 3px solid #fff;
  border-bottom-color: transparent;
  border-radius: 50%;
  animation: rotation 1s linear infinite;
  margin: 0 auto;
}

.parent-box {
  display: flex;
  width: 100%;
}

input {
  box-sizing: border-box; /* 关键属性 */
  width: 100%;
  padding: 8px;
  border: 1px solid #ccc;
}

@keyframes rotation {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

@media (max-width: 768px) {
  .animated-card {
    flex-direction: column;
  }

  .brand-section {
    padding: 2rem 1rem;
  }

  .brand-title {
    font-size: 1.5rem;
  }

  .form-container {
    padding: 2rem 1.5rem;
  }

  .modern-input {
    padding-left: 2.2rem;
  }
}
</style>
<style scoped src="@/assets/iconfont/iconfont.css"></style>
