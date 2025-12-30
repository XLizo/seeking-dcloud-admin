import request from '@/axios'
// app配置
const appConfig = (data: ReqAppConfigType) => {
  return request.post({ url: '/admin/config/get', data })
}
export default appConfig
