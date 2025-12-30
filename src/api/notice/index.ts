import request from '@/axios'

// 添加站内信息
export const addNoticeApi = (data: any) => {
  return request.post({ url: '/admin/message/add', data })
}
// 站内信息列表
export const noticeListApi = (data: any) => {
  return request.post({ url: '/admin/message', data })
}
// 站内信息详情
export const noticeDetailApi = (data: any) => {
  return request.post({ url: '/admin/message/detail', data })
}
// 修改站内信息
export const editNoticeApi = (data: any) => {
  return request.post({ url: '/admin/message/update', data })
}
// 删除站内信息
export const delNoticeApi = (data: any) => {
  return request.post({ url: '/admin/message/destroy', data })
}
// 根据关键字寻找用户
export const searchUserApi = (data: any) => {
  return request.post({ url: '/admin/massage/getUserData', data })
}
// 搜索用户
export const searchUserByKeyApi = (data: any) => {
  return request.post({ url: '/admin/message/getUserData', data })
}
