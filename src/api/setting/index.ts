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

const setting = {
  LandEnterSet,
  signTimeSet,
  cutTree,
  cheatSet,
  resetToken
}
export default setting
