// 服务商列表
interface bListType {
  currentPage: number
  total: number
  pageSize: number
  list: Array<bListItemType>
}
// 服务商信息
interface bListItemType {
  id: string
  userId: string
  traderNickname: string
  createDate: number
  inviteUserId: string
  traderLevel: string
  lastLoginTime: number
  createdAt: string
  updatedAt: string
  star: string
  qq: string
  wx: string
  mobile: string
  online: string
  bindState: string
}
// 服务商申请列表
interface bListApplyType {
  currentPage: number
  total: number
  pageSize: number
  list: Array<bListApplyItemType>
}
// 服务商申请信息
interface bListApplyItemType {
  id: number
  userId: number
  traderLevel: number
  inviteUserId: number
  state: number
  createDate: number
  createdAt: string
  updatedAt: string
}
// 服务商元宝统计
interface ReqBGoldType {
  userId: string
  beginTime?: string
  endTime?: string
}
