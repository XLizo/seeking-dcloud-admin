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
// 设置平台短信
const setSms = (data) => {
  return request.post({ url: '/admin/config/smsControlSet', data })
}
//  仙树等级列表
const getTreeLevelList = (data) => {
  return request.post({ url: '/admin/tree', data })
}
// 保存仙树等级设置
const saveTreeLevel = (data) => {
  return request.post({ url: '/admin/tree/update', data })
}
// 奖金池列表
const poolList = (data: { page: number; limit: number }) => {
  return request.post({ url: '/admin/pool', data })
}
// 添加奖金池配置
const addPool = (data) => {
  return request.post({ url: '/admin/pool/add', data })
}
// 奖金池配置详情
const poolDetail = (data: { id: number }) => {
  return request.post({ url: '/admin/pool/detail', data })
}
// 修改奖金池配置
const editPool = (data) => {
  return request.post({ url: '/admin/pool/update', data })
}
// 删除奖金池配置
const delPool = (data: { id: number }) => {
  return request.post({ url: '/admin/pool/destroy', data })
}
// 奖金池道具配置
const poolItem = (data: { id: number }) => {
  return request.post({ url: '/admin/pool/getPropType', data })
}
// 在线礼包
const giftList = (data) => {
  return request.post({ url: '/admin/receive', data })
}
// 编辑礼包
const editGift = (data) => {
  return request.post({ url: '/admin/receive/update', data })
}
const setting = {
  poolList,
  addPool,
  poolDetail,
  editPool,
  delPool,
  poolItem,
  getTreeLevelList,
  saveTreeLevel,
  setSms,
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
  sms,
  giftList,
  editGift
}
export default setting
