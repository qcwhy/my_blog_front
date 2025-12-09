<script setup>
import { ref, onMounted } from 'vue'
import { User, Lock, Message, Key } from '@element-plus/icons-vue' // 确保引入了图标
import { userRegisterService, userLoginService } from '@/api/user'
import router from '@/router'
import { v4 } from 'uuid'
// import { ElMessage } from 'element-plus'
// import { ElMessage } from 'element-plus'
const isSignUpMode = ref(false)

const loginFormFile = ref(null)
// 占位函数，防止报错
const handleLogin = async () => {
  await loginFormFile.value.validate()
  loginForm.value.captchaId = captchaId.value
  const res = await userLoginService(loginForm.value)
  if (res.code === 200) {
    loginForm.value = {
      username: '',
      password: '',
      captchaCode: '',
      captchaId: ''
    }
    router.push('/')
  }
  // const res = await userLoginService(loginForm.value)
  // ElMessage.success(res.data.msg)
  // ElMessage.success('6666')
  // const res1 = await userTestService()
  // ElMessage({
  //   message: res1,
  //   type: 'success'
  // })
}
const loginForm = ref({
  username: '',
  password: '',
  captchaCode: '',
  captchaId: ''
})
const registerForm = ref({
  username: '',
  email: '',
  password: '',
  rePassword: '',
  captchaCode: '',
  captchaId: ''
})
const regObj = ref(null)
const handleRegister = async () => {
  registerForm.value.captchaId = captchaId.value
  await regObj.value.validate()
  const res = await userRegisterService(registerForm.value)
  if (res.code === 200) {
    loginForm.value = {
      username: '',
      password: '',
      captchaCode: '',
      captchaId: ''
    }

    isSignUpMode.value = false
  }
  refreshCaptcha()
}
const captchaImg = ref('')

const captchaId = ref('')

// const randomString = (length = 6) => {
//   const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
//   let result = ''

//   for (let i = 0; i < length; i++) {
//     result += chars.charAt(Math.floor(Math.random() * chars.length))
//   }

//   return result
// }

const refreshCaptcha = async () => {
  const newCaptchaId = v4()
  captchaId.value = newCaptchaId

  captchaImg.value =
    'http://localhost:8080/user/captcha' +
    '?captchaId=' +
    captchaId.value +
    '&time=' +
    new Date().getTime()
}
onMounted(() => {
  refreshCaptcha()
})

const rules = {
  username: [
    {
      required: true,
      message: '请输入用户名',
      trigger: 'blur'
    },
    {
      pattern: /^[a-zA-Z0-9_]+$/,
      message: '用户名只能包含字母、数字和下划线',
      trigger: 'blur'
    },
    {
      min: 3,
      max: 20,
      message: '长度在 6 到 20 个字符',
      trigger: 'blur'
    },
    {
      validate: (value, callback) => {
        if (!value) {
          callback(new Error('请输入用户名'))
        } else {
          callback()
        }
      }
    }
  ],
  password: [
    {
      required: true,
      message: '请输入密码',
      trigger: 'blur'
    },
    {
      pattern: /^[a-zA-Z0-9_.]+$/,
      message: '用户名只能包含字母、数字和下划线',
      trigger: 'blur'
    },
    {
      validate: (value, callback) => {
        if (!value) {
          callback(new Error('请输入密码'))
        } else {
          callback()
        }
      }
    }
  ],
  captcha: [
    {
      validate: (value, callback) => {
        if (!value) {
          callback(new Error('请输入验证码'))
        } else {
          callback()
        }
      }
    }
  ]
}
const goLoginBut = () => {
  loginForm.value = {
    username: '',
    password: '',
    captchaCode: '',
    captchaId: ''
  }

  refreshCaptcha()
  isSignUpMode.value = false
}
const goRegisterBut = () => {
  registerForm.value = {
    username: '',
    email: '',
    password: '',
    rePassword: '',
    captchaCode: '',
    captchaId: ''
  }
  isSignUpMode.value = true
  refreshCaptcha()
}
const registerRules = {
  username: [
    {
      required: true,
      message: '请输入用户名',
      trigger: 'blur'
    },
    {
      pattern: /^[a-zA-Z0-9_]+$/,
      message: '用户名只能包含字母、数字和下划线',
      trigger: 'blur'
    },
    {
      min: 3,
      max: 20,
      message: '长度在 6 到 20 个字符',
      trigger: 'blur'
    },
    {
      validate: (value, callback) => {
        if (!value) {
          callback(new Error('请输入用户名'))
        } else {
          callback()
        }
      }
    }
  ],
  password: [
    {
      required: true,
      message: '请输入密码',
      trigger: 'blur'
    },
    {
      pattern: /^[a-zA-Z0-9_.]+$/,
      message: '密码只能包含字母、数字和下划线',
      trigger: 'blur'
    },
    {
      validate: (value, callback) => {
        if (!value) {
          callback(new Error('请输入密码'))
        } else {
          callback()
        }
      }
    },
    {
      min: 6,
      max: 20,
      message: '长度在 6 到 20 个字符',
      trigger: 'blur'
    }
  ],
  rePassword: [
    {
      required: true,
      message: '请再次输入密码',
      trigger: 'blur'
    },
    {
      pattern: /^[a-zA-Z0-9_.]+$/,

      message: '密码只能包含字母、数字和下划线',
      trigger: 'blur'
    },
    {
      validator: (rules, value, callback) => {
        if (value !== registerForm.value.password) {
          callback(new Error('两次输入的密码不一致'))
        } else {
          callback()
        }
      }
    }
  ],
  email: [
    {
      required: true,
      message: '请输入邮箱',
      trigger: 'blur'
    },
    {
      type: 'email',
      message: '请输入正确的邮箱格式',
      trigger: 'blur'
    }
  ],
  captcha: [
    {
      validate: (value, callback) => {
        if (!value) {
          callback(new Error('请输入验证码'))
        } else {
          callback()
        }
      }
    }
  ]
}
</script>
<template>
  <div class="login-container">
    <div class="circle circle-1 hidden-on-mobile"></div>
    <div class="circle circle-2 hidden-on-mobile"></div>

    <div
      class="container"
      :class="{ 'sign-up-mode': isSignUpMode }"
    >
      <div class="forms-container">
        <div class="signin-signup">
          <el-form
            ref="loginFormFile"
            class="sign-in-form"
            @submit.prevent
            :model="loginForm"
            :rules="rules"
          >
            <h2 class="title">欢迎回来</h2>
            <el-form-item prop="username">
              <el-input
                v-model="loginForm.username"
                placeholder="用户名"
                :prefix-icon="User"
                size="large"
                :formatter="(value) => value.replace(/[^a-zA-Z0-9]/g, '')"
              />
            </el-form-item>
            <el-form-item prop="password">
              <el-input
                v-model="loginForm.password"
                placeholder="密码"
                :prefix-icon="Lock"
                show-password
                size="large"
                :formatter="(value) => value.replace(/[^a-zA-Z0-9_.]/g, '')"
              />
            </el-form-item>
            <!-- 验证码行：输入框 + 图片 并排显示 -->
            <el-form-item prop="captcha">
              <div class="captcha-row">
                <!-- 输入框占满剩余宽度 -->
                <el-input
                  v-model="loginForm.captchaCode"
                  placeholder="请输入验证码"
                  size="large"
                  style="flex: 1"
                  :prefix-icon="Key"
                  :formatter="(value) => value.replace(/[^a-zA-Z0-9]/g, '')"
                />
                <!-- 验证码图片：点击刷新 -->
                <el-image
                  v-if="captchaImg"
                  :src="captchaImg"
                  @click="refreshCaptcha"
                  class="captcha-image"
                  fit="contain"
                />
                <!-- 如果你希望图片加载前占位，也可以显示一个空div或spinner -->
              </div>
            </el-form-item>

            <el-button
              type="primary"
              class="btn"
              :loading="false"
              @click="handleLogin"
            >
              立即登录
            </el-button>
            <!-- <p class="social-text">或使用社交账号登录</p>
            <div class="social-media">
              <div class="social-icon">G</div>
              <div class="social-icon">W</div>
            </div> -->
          </el-form>

          <el-form
            :rules="registerRules"
            class="sign-up-form"
            @submit.prevent
            :model="registerForm"
            ref="regObj"
          >
            <h2 class="title">创建账户</h2>
            <el-form-item prop="username">
              <el-input
                v-model="registerForm.username"
                placeholder="用户名"
                :prefix-icon="User"
                size="large"
                :formatter="(value) => value.replace(/[^a-zA-Z0-9]/g, '')"
              />
            </el-form-item>
            <el-form-item prop="email">
              <el-input
                v-model="registerForm.email"
                placeholder="电子邮箱"
                :prefix-icon="Message"
                size="large"
                :formatter="(value) => value.replace(/[^a-zA-Z0-9@_.]/g, '')"
              />
            </el-form-item>
            <el-form-item prop="password">
              <el-input
                v-model="registerForm.password"
                placeholder="设置密码"
                :prefix-icon="Lock"
                show-password
                size="large"
                :formatter="(value) => value.replace(/[^a-zA-Z0-9._]/g, '')"
              />
            </el-form-item>
            <el-form-item prop="rePassword">
              <el-input
                v-model="registerForm.rePassword"
                placeholder="确认密码"
                :prefix-icon="Lock"
                show-password
                size="large"
                :formatter="(value) => value.replace(/[^a-zA-Z0-9._]/g, '')"
              />
            </el-form-item>
            <!-- 验证码行：输入框 + 图片 并排显示 -->
            <el-form-item prop="captcha">
              <div class="captcha-row">
                <!-- 输入框占满剩余宽度 -->
                <el-input
                  v-model="registerForm.captchaCode"
                  placeholder="请输入验证码"
                  size="large"
                  style="flex: 1"
                  :prefix-icon="Key"
                  :formatter="(value) => value.replace(/[^a-zA-Z0-9]/g, '')"
                />
                <!-- 注册验证码图片：点击刷新 -->
                <el-image
                  v-if="captchaImg"
                  :src="captchaImg"
                  @click="refreshCaptcha"
                  class="captcha-image"
                  fit="contain"
                />
                <!-- 如果你希望图片加载前占位，也可以显示一个空div或spinner -->
              </div>
            </el-form-item>
            <el-button
              type="primary"
              class="btn"
              @click="handleRegister"
            >
              立即注册
            </el-button>
          </el-form>
        </div>
      </div>

      <div class="panels-container">
        <div class="panel left-panel">
          <div class="content">
            <h3>新朋友?</h3>
            <p>输入您的个人详细信息，开始与我们的旅程。</p>
            <button
              class="btn transparent"
              @click="goRegisterBut"
            >
              去注册
            </button>
          </div>
          <img
            src="https://undraw.co/api/illustrations/random?tag=login"
            class="image hidden-on-mobile"
            alt=""
          />
        </div>
        <div class="panel right-panel">
          <div class="content">
            <h3>已有账号?</h3>
            <p>请登录您的个人信息以保持与我们的连接。</p>
            <button
              class="btn transparent"
              @click="goLoginBut"
            >
              去登录
            </button>
          </div>
          <img
            src="https://undraw.co/api/illustrations/random?tag=joy"
            class="image hidden-on-mobile"
            alt=""
          />
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
// 变量定义
$primary-color: #4481eb;
$secondary-color: #04befe;
$bg-gradient: linear-gradient(to right, #4481eb, #04befe);
$hover-color: #3b70cd;

:global(html),
:global(body) {
  overflow: hidden;
}
// 验证码
.captcha-row {
  display: flex;
  align-items: center;
  gap: 10px; /* 输入框与图片间距 */
  width: 100%;
}

/* 按需调整图片大小 */
.captcha-image {
  width: 120px;
  height: 40px;
  cursor: pointer;
  border-radius: 6px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}

.login-container {
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background: #f0f2f5;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;

  // 动态漂浮背景圆圈
  .circle {
    position: absolute;
    border-radius: 50%;
    background: linear-gradient(to right, $primary-color, $secondary-color);
    opacity: 0.1;
    z-index: 0;
  }
  .circle-1 {
    top: -10%;
    left: -10%;
    width: 500px;
    height: 500px;
    animation: float 8s ease-in-out infinite;
  }
  .circle-2 {
    bottom: -10%;
    right: -5%;
    width: 400px;
    height: 400px;
    animation: float 6s ease-in-out infinite reverse;
  }
}

// 主容器
.container {
  position: relative;
  width: 1000px;
  min-height: 600px;
  background: #fff;
  border-radius: 20px;
  box-shadow:
    0 14px 28px rgba(0, 0, 0, 0.1),
    0 10px 10px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  z-index: 1;
}

// 表单区域布局
.forms-container {
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
}

.signin-signup {
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  left: 75%;
  width: 50%;
  transition: 1s 0.7s ease-in-out;
  display: grid;
  grid-template-columns: 1fr;
  z-index: 5;
}

// Element Plus 样式覆写 (让表单更好看)
:deep(.el-form) {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  padding: 0 5rem;
  transition: all 0.2s 0.7s;
  overflow: hidden;
  grid-column: 1 / 2;
  grid-row: 1 / 2;

  .title {
    font-size: 2.2rem;
    color: #444;
    margin-bottom: 10px;
    font-weight: 700;
  }

  .el-input__wrapper {
    background-color: #f0f0f0;
    border-radius: 55px;
    padding: 5px 15px;
    box-shadow: none !important;
    border: none;
  }

  .el-form-item {
    width: 100%;
    max-width: 380px;
    margin-bottom: 20px;
  }

  .btn {
    width: 150px;
    background-color: $primary-color;
    border: none;
    outline: none;
    height: 49px;
    border-radius: 49px;
    color: #fff;
    text-transform: uppercase;
    font-weight: 600;
    margin: 10px 0;
    cursor: pointer;
    transition: 0.5s;
    background-image: $bg-gradient;

    &:hover {
      transform: scale(1.05);
      opacity: 0.9;
    }
  }
}

.social-text {
  padding: 0.7rem 0;
  font-size: 1rem;
}

.social-media {
  display: flex;
  justify-content: center;
}

.social-icon {
  height: 46px;
  width: 46px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 0 0.45rem;
  color: #333;
  border-radius: 50%;
  border: 1px solid #333;
  text-decoration: none;
  font-size: 1.1rem;
  transition: 0.3s;
  cursor: pointer;

  &:hover {
    color: $primary-color;
    border-color: $primary-color;
  }
}

// 两个表单的可见性控制
.sign-in-form {
  z-index: 2;
}
.sign-up-form {
  opacity: 0;
  z-index: 1;
}

// 左右切换面板 (覆盖层)
.panels-container {
  position: absolute;
  height: 100%;
  width: 100%;
  top: 0;
  left: 0;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
}

.panel {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: space-around;
  text-align: center;
  z-index: 6;

  .content {
    color: #fff;
    transition: transform 0.9s ease-in-out;
    transition-delay: 0.6s;
    width: 80%;
    margin: 0 auto;
  }

  h3 {
    font-weight: 600;
    line-height: 1;
    font-size: 1.5rem;
  }

  p {
    font-size: 0.95rem;
    padding: 0.7rem 0;
  }

  .btn.transparent {
    margin: 0;
    background: none;
    border: 2px solid #fff;
    width: 130px;
    height: 41px;
    font-weight: 600;
    font-size: 0.8rem;
    border-radius: 50px;
    color: #fff;
    cursor: pointer;
    transition: 0.3s;

    &:hover {
      background: #fff;
      color: $primary-color;
    }
  }

  .image {
    width: 100%;
    max-width: 250px; // 调小一点图片避免遮挡
    transition: transform 1.1s ease-in-out;
    transition-delay: 0.4s;
  }
}

.left-panel {
  pointer-events: all;
  padding: 3rem 17% 2rem 12%;
}

.right-panel {
  pointer-events: none;
  padding: 3rem 12% 2rem 17%;

  .image,
  .content {
    transform: translateX(800px);
  }
}

/* 动画逻辑：蓝色遮罩层 */
.container::before {
  content: '';
  position: absolute;
  height: 2000px;
  width: 2000px;
  top: -10%;
  right: 48%;
  transform: translateY(-50%);
  background-image: $bg-gradient;
  transition: 1.8s ease-in-out;
  border-radius: 50%;
  z-index: 6;
}

/* --- 状态切换时的动画 (桌面端) --- */
.container.sign-up-mode {
  &::before {
    transform: translate(100%, -50%);
    right: 52%;
  }

  .signin-signup {
    left: 25%;
  }

  .sign-up-form {
    opacity: 1;
    z-index: 2;
  }

  .sign-in-form {
    opacity: 0;
    z-index: 1;
  }

  .left-panel {
    pointer-events: none;
    .image,
    .content {
      transform: translateX(-800px);
    }
  }

  .right-panel {
    pointer-events: all;
    .image,
    .content {
      transform: translateX(0%);
    }
  }
}

@keyframes float {
  0% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
  100% {
    transform: translateY(0px);
  }
}

/* =========================================
   📱 移动端适配核心代码 (Max-width: 768px)
   ========================================= */
@media (max-width: 768px) {
  // 1. 隐藏不需要的装饰元素
  .hidden-on-mobile {
    display: none !important;
  }

  .login-container {
    height: auto;
    min-height: 100vh;
    padding: 20px;
  }

  // 2. 重置主容器：去掉固定宽高，改为垂直堆叠
  .container {
    width: 100%;
    max-width: 450px; // 限制最大宽度以免平板上太宽
    min-height: auto;
    height: auto;
    display: flex;
    flex-direction: column;
    // 重新定义蓝色背景遮罩，不再是圆形，而是底部的色块
    &::before {
      width: 100%;
      height: 180px; // 底部面板的高度
      top: initial;
      bottom: 0;
      right: initial;
      left: 0;
      border-radius: 0 0 20px 20px; // 只有底部有圆角
      transform: none !important; // 禁用桌面端的位移动画
    }
  }

  // 3. 重置表单容器：取消绝对定位，放在顶部
  .forms-container {
    position: relative;
    width: 100%;
    height: auto;
    top: initial;
    left: initial;
    padding: 2rem 1rem;
    background: #fff;
    border-radius: 20px 20px 0 0;
    z-index: 10; // 确保在蓝色背景之上
  }

  .signin-signup {
    position: relative;
    top: initial;
    left: initial;
    transform: none !important;
    width: 100%;
    display: block; // 取消 grid
  }

  // 4. 调整表单内部样式
  :deep(.el-form) {
    padding: 0 1rem; // 大幅减小水平内边距
    .title {
      font-size: 1.8rem; // 稍微减小标题字号
    }
    .btn {
      width: 100%; // 按钮全宽
    }
  }

  // 5. 重置面板容器：取消绝对定位，放在底部
  .panels-container {
    position: relative;
    height: 180px; // 和 ::before 的高度一致
    width: 100%;
    top: initial;
    left: initial;
    grid-template-columns: 1fr; // 改为单列
    z-index: 15; // 确保内容在背景之上
  }

  .panel {
    flex-direction: row; // 内容水平排列
    justify-content: center;
    align-items: center;
    padding: 1rem;
    // 手机端不再需要通过 transform 隐藏内容
    .content {
      padding: 0;
      width: auto;
      transform: none !important;
      text-align: center;
      h3 {
        font-size: 1.2rem;
        margin-bottom: 0.5rem;
      }
      p {
        font-size: 0.85rem;
        padding: 0.3rem 0;
        margin-bottom: 0.5rem;
      }
    }
  }

  // 6. 手机端的切换逻辑：利用 display 控制显示哪个面板
  // 桌面端的 .sign-up-mode 类名逻辑在这里被覆盖
  .container.sign-up-mode {
    // 注册模式下：显示注册表单，显示去登录面板
    .sign-in-form {
      display: none;
    }
    .sign-up-form {
      display: flex;
      opacity: 1;
    }
    .left-panel {
      display: none;
    }
    .right-panel {
      display: flex;
      pointer-events: all;
    }
    // 覆盖桌面端的动画样式，防止冲突
    .signin-signup,
    .image,
    .content,
    &::before {
      transform: none !important;
      left: initial !important;
      right: initial !important;
    }
  }

  // 默认（登录）模式下：显示登录表单，显示去注册面板
  .container:not(.sign-up-mode) {
    .sign-in-form {
      display: flex;
    }
    .sign-up-form {
      display: none;
    }
    .left-panel {
      display: flex;
      pointer-events: all;
    }
    .right-panel {
      display: none;
    }
  }

  // 清除桌面端针对左右面板的特殊 padding
  .left-panel,
  .right-panel {
    padding: 1rem;
  }
}
</style>
