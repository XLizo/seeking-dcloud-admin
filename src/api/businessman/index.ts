import request from '@/axios'
// 服务商列表
export const bList = (data): Promise<IResponse<bListType>> => {
  return request.post({ url: '/admin/trader', data })
}
// 服务商申请列表
export const bApplyList = (data): Promise<IResponse<bListApplyType>> => {
  return request.post({ url: '/admin/trader/apply', data })
}
// 服务商申请拒绝
export const bApplyReject = (data) => {
  return request.post({ url: '/admin/trader/reject', data })
}
// 服务商申请通过
export const bApplyPass = (data) => {
  return request.post({ url: '/admin/trader/pass', data })
}
// 服务商元宝统计
export const bGold = (data: ReqBGoldType) => {
  return request.post({ url: '/admin/trader/fund/summary', data })
}
