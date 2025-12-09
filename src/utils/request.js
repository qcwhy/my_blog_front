import axios from 'axios'
import { useUserStore } from '../stores'

const baseURL = 'http://127.0.0.1:8080'

const instance = axios.create({
  // TODO 1. 基础地址，超时时间
  baseURL,
  timeout: 10000
})

instance.interceptors.request.use(
  (config) => {
    // TODO 2. 携带token
    const userStore = useUserStore()
    config.headers.token = userStore.token
    return config
  },
  (err) => Promise.reject(err)
)

// instance.interceptors.response.use(
//   (res) => {
//     // TODO 3. 处理业务失败
//     if (res.data.code !== 200) {
//       ElMessage.error(res.data.msg)
//       return Promise.reject(res.data)
//     }
//     // TODO 4. 摘取核心响应数据
//     console.log('响应成功内容：', res)
//     ElMessage.success(res.data.msg)
//     return res.data
//   },
//   (err) => {
//     // TODO 5. 处理401错误
//     console.log('响应错误：', err)
//     ElMessage.error(res.data.msg)
//     return Promise.reject(err.response.data.msg)
//   }
// )
// utils/request.js 或 service.js
instance.interceptors.response.use(
  // 1. HTTP 成功（2xx），但业务可能失败
  (response) => {
    const res = response.data // 后端统一返回 {code, msg, data}

    // 业务成功：什么都不弹，直接把 data 透传给业务代码
    if (res.code === 200 || res.code === 0) {
      // 有些项目用 0 表示成功
      ElMessage.success(res.msg || '操作成功')
      return res.data ?? res // 优先返回 data 字段，没的话返回整个 res
    }

    // 业务失败：统一提示 + reject，让业务代码走 catch
    ElMessage.error(res.msg || '操作失败')

    // 重要：抛出错误，方便需要特殊处理的接口单独 catch
    const error = new Error(res.msg || '业务错误')
    error.code = res.code
    error.response = response
    return Promise.reject({
      isBizError: true,
      ...res
    })
  },

  // 2. HTTP 失败（网络错误、404、500、超时等）
  (error) => {
    // 如果是业务 reject，不再次提示
    if (error.isBizError) {
      return Promise.reject(error)
    }

    let msg = '网络异常，请稍后重试'

    if (error.response) {
      const status = error.response.status
      if (status === 401) msg = '登录已过期，请重新登录'
      else if (status === 404) msg = '接口不存在(404)'
      else if (status >= 500) msg = '服务器异常(500+)'
    }

    // HTTP 错误 —— 只在这里提示一次
    ElMessage.error(msg)

    return Promise.reject(error)
  }
)
export default instance
