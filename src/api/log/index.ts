import request from '@/axios'
import { FoundLog, fundConfigType } from '@/api/log/type'

export const fundLog = (data: FoundLog) => {
  return request.post({ url: '/admin/fund/log', data })
}
export const fundConfig = (): Promise<IResponse<{ condition: fundConfigType }>> => {
  return request.post({ url: '/admin/fund/condition' })
}
