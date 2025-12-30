import type { MockMethod } from 'vite-plugin-mock'
import { fundLogList, fundCondition } from './mockData'
import { successResponse, listResponse } from '../_utils/responseWrapper'
import { filterAndPaginate } from '../_utils/mockHelper'

const timeout = 1000

export default [
  // 资金日志
  {
    url: '/admin/fund/log',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { page = 1, pageSize = 10, userId, scene, operateType, propId, orderId } = body

      const query: any = { page, pageSize }
      if (userId) query.userId = userId
      if (scene) query.scene = scene
      if (operateType !== undefined && operateType !== '') query.operateType = operateType
      if (propId) query.propId = propId
      if (orderId) query.orderId = orderId

      const result = filterAndPaginate([...fundLogList], query)
      return listResponse(result.list, result.total, result.currentPage, result.pageSize)
    }
  },

  // 资金配置（枚举数据）
  {
    url: '/admin/fund/condition',
    method: 'post',
    timeout,
    response: () => {
      return successResponse({ condition: fundCondition })
    }
  }
] as MockMethod[]
