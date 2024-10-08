import request from '@/axios'
// 福地设置
const LandEnterSet = (data: LandEnterSetType) => {
  return request.post({ url: '/admin/config/landEnterSet', data })
}
// 签到时间段
const signTimeSet = (data: SignTimeSetType) => {
  return request.post({ url: '/admin/config/signTimeSet', data })
}
// 砍树倒计时
const cutTree = (data: CutTreeType) => {
  return request.post({ url: '/admin/config/cutTreeSet', data })
}
// 防作弊
const cheatSet = (data: CheatType) => {
  return request.post({ url: '/admin/config/cheatFlagSet', data })
}
// 重置用户token
const resetToken = (data: { key: string }) => {
  return request.post({ url: '/admin/home/clearToken', data })
}
// 注册短信限制
const toggleSMS = (data: { is_debug: '0' | '1' }) => {
  return request.post({ url: '/admin/config/smsDebugSet', data })
}
// 获取注册短信限制
const getSMS = (data) => {
  return request.post({ url: '/admin/config/getSmsDebug', data })
}
// 短信日志
const getSMSlog = (data) => {
  return request.post({ url: '/admin/sms', data })
}
// 获取短信配置
const getSMSConfig = (data) => {
  return request.post({ url: '/admin/config/getSmsConfig', data })
}
// 设置短信配置
const setSMSConfig = (data: ReSmsConfigType) => {
  return request.post({ url: '/admin/config/smsConfigset', data })
}
// 短信类型下拉
const getSMSType = (data) => {
  return request.post({ url: '/admin/config/getSmsType', data })
}
// 平台使用的短信
const sms = (data: SmsType) => {
  return request.post({ url: '/admin/config/getSmsControl', data })
}
const setting = {
  LandEnterSet,
  signTimeSet,
  cutTree,
  cheatSet,
  resetToken,
  toggleSMS,
  getSMS,
  getSMSlog,
  setSMSConfig,
  getSMSConfig,
  getSMSType,
  sms
}
export default setting
