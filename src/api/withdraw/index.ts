import request from '@/axios'

// 设置提现开关
export const withdrawConfig = (data) => {
  return request.post({ url: '/admin/config/caseControlSet', data })
}
// 获取提现开关
export const withdrawConfigList = (data) => {
  return request.post({ url: '/admin/config/getCaseControl', data })
}
// 修改提现配置
export const withdrawConfigUpdate = (data) => {
  return request.post({ url: '/admin/cash/caseConfigUpdate', data })
}
// 获取手提现配置
export const withdrawConfigFee = (data) => {
  return request.post({ url: '/admin/cash/caseConfigList', data })
}
// 获取手续费配置
export const withdrawConfigFeeList = (data) => {
  return request.post({ url: '/admin/cash/caseChequesList', data })
}
// 修改手续费配置
export const withdrawConfigFeeUpdate = (data) => {
  return request.post({ url: '/admin/cash/caseChequesUpdate', data })
}
