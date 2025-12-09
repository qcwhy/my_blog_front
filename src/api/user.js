import request from '@/utils/request'
export const userLoginService = (loginData) => {
  return request.post('/user/login', loginData)
}
export const userTestService = () => {
  return request.get('/user/test')
}

export const userRegisterService = (registerData) => {
  return request.post('/user/register', registerData)
}

export const userGetCaptchaService = (data) => {
  return request.get('/user/captcha', {
    params: data,
    responseType: 'blob'
  })
}
