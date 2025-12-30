// 用户列表
interface UserListForm {
  page: String
  pageSize: String
  userId: String
  inviteCode: String
  mobile: String
  realName: String
  idCard: String
}
// 用户道具设置
interface UserPropDataType {
  userId: string
  propId: string
  propNum: string
}
// 用户请求日志
interface ReqUserLog {
  pageSize: number
  page: number
  userId: string
}
// 用户活动日志
interface ReqUserActivity {
  userId: string
  beginTime: string
  endTime: string
}
// 用户道具日志
interface UserPropLog {
  scene: string
  orderId: string
}
// 设置用户支付宝账号
interface ReqUserAlipay {
  key: 'alipay_account'
  value: any
  userId: string
}
