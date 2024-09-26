import request from '@/axios'
interface UserPropDataType {
  userId: string
  propId: string
  propNum: string
}
interface BaseList {
  pageSize: number
  page: number
}
// 用户作弊列表
export const userCheat = (data: BaseList) => {
  return request.post({ url: '/admin/cheat/list', data })
}
// 用户封禁
export const userBanUser = (data) => {
  return request.post({ url: '/admin/cheat/ban', data })
}
// 封禁用户列表
export const userBan = (data: { state?: string }) => {
  return request.post({ url: '/admin/freeze/list', data })
}
// 用户道具设置
export const userProp = (data: UserPropDataType) => {
  return request.post({ url: '/admin/prop/incr', data })
}

// 用户10代上级查询
export const userTen = (data: { userId: string }) => {
  return request.post({ url: '/admin/user/upRelation', data })
}

// 用户请求日志
export const userLog = (data: { pageSize: number; page: number; userId: string }) => {
  return request.post({ url: '/admin/user/requestLog', data })
}

// 用户活动日志
export const userActivity = (data: { userId: string; beginTime: string; endTime: string }) => {
  return request.post({ url: '/admin/user/orderLog', data })
}

// 用户道具日志
export const userPropLog = (data: { scene: string; orderId: string }) => {
  return request.post({ url: '/admin/fund/order', data })
}
// 提现列表
export const userWithdraw = (data: BaseList) => {
  return request.post({ url: '/admin/cash', data })
}
// 提现完成
export const userWithdrawFinish = (data) => {
  return request.post({ url: '/admin/cash/pass', data })
}
// 提现驳回
export const userWithdrawReject = (data) => {
  return request.post({ url: '/admin/cash/reject', data })
}
// 用户查询
export const userSearch = (data: { userId: string }) => {
  return request.post({ url: '/admin/user/info', data })
}
// 元宝统计
export const userGold = (data: { userId: string }) => {
  return request.post({ url: '/admin/fund/summary', data })
}
// 设置用户支付宝账号
export const userAlipay = (data: { key: 'alipay_account'; value: any; userId: string }) => {
  return request.post({ url: '/admin/user/renew', data })
}
// 用户解封
export const userUnban = (data) => {
  return request.post({ url: '/admin/freeze/remove', data })
}

// 变更直推
export const changeDirect = (data) => {
  return request.post({ url: '/admin/user/replace/invite', data })
}
// 用户列表
interface UserListForm {
  page: String
  pageSize: String
  userld: String
  inviteCode: String
  mobile: String
  realName: String
  idCard: String
}
export const userList = (data: UserListForm) => {
  return request.post({ url: '/admin/user', data })
}
// 白名单列表

export const whiteList = (data: BaseList) => {
  return request.post({ url: '/admin/battle/white/list', data })
}

// 白名单添加

export const whiteAdd = (data) => {
  return request.post({ url: '/admin/battle/white/add', data })
}

// 白名单删除

export const whiteDelete = (data) => {
  return request.post({ url: '/admin/battle/white/remove', data })
}
