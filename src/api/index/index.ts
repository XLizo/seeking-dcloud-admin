import request from '@/axios'

export const bigData = (): Promise<IResponse<BigDataRes>> => {
  return request.post({ url: '/admin/home/index' })
}
// 公告列表
export const getNotice = (data: ReqCommonListType) => {
  return request.post({ url: '/admin/notice', data })
}
// 发布公告
export const addNotice = (data: ReqAddNoticeType) => {
  return request.post({ url: '/admin/notice/add', data })
}
// 首页信息
export const getIndexInfo = (data: ReqCommonListType) => {
  return request.post({ url: '/admin/home/newIndex', data })
}
