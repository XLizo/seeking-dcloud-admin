import request from '@/axios'
// 广告位列表
export const adList = (data) => {
  return request.post({ url: '/admin/adver', data })
}
// 渠道类型
export const getAdverType = (data: ReqCommonListType) => {
  return request.post({ url: '/admin/adver/getAdverType', data })
}
// 新增广告位
export const addAdType = (data: ReqAddAType) => {
  return request.post({ url: '/admin/adver/add', data })
}
// 编辑广告位信息
export const editAdInfo = (data: ReqeditAdInfoType) => {
  return request.post({ url: '/admin/adver/update', data })
}
// 删除广告位
export const delAd = (data: { id: string }) => {
  return request.post({ url: '/admin/adver/destroy', data })
}
// 广告位详情
export const adDetail = (data: { id: string }) => {
  return request.post({ url: '/admin/adver/detail', data })
}
// 获取双倍间隔时间
export const getDoubleTime = (data) => {
  return request.post({ url: '/admin/config/getDoubleTime', data })
}
// 设置双倍间隔时间
export const setDoubleTime = (data) => {
  return request.post({ url: '/admin/config/doubleTimeSet', data })
}
