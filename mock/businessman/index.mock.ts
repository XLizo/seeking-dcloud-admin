import type { MockMethod } from 'vite-plugin-mock'
import { businessmanList, businessmanApplyList, businessmanGoldStat } from './mockData'
import { listResponse, operationResponse, errorResponse } from '../_utils/responseWrapper'
import { filterAndPaginate, findById } from '../_utils/mockHelper'

const timeout = 1000

export default [
  // 服务商列表
  {
    url: '/admin/trader',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { page = 1, pageSize = 10, userId, traderLevel } = body
      const query: any = { page, pageSize }
      if (userId) query.userId = userId
      if (traderLevel) query.traderLevel = traderLevel
      const result = filterAndPaginate([...businessmanList], query)
      return listResponse(result.list, result.total, result.currentPage, result.pageSize)
    }
  },

  // 服务商申请列表
  {
    url: '/admin/trader/apply',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { page = 1, pageSize = 10, userId, state } = body
      const query: any = { page, pageSize }
      if (userId) query.userId = userId
      if (state !== undefined && state !== '') query.state = state
      const result = filterAndPaginate([...businessmanApplyList], query)
      return listResponse(result.list, result.total, result.currentPage, result.pageSize)
    }
  },

  // 服务商申请通过
  {
    url: '/admin/trader/pass',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { id } = body
      const apply = findById(businessmanApplyList, id)
      if (!apply) return errorResponse('申请记录不存在', 404)
      apply.state = 1
      return operationResponse('审核通过')
    }
  },

  // 服务商申请拒绝
  {
    url: '/admin/trader/reject',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { id, rejectReason = '不符合条件' } = body
      const apply = findById(businessmanApplyList, id)
      if (!apply) return errorResponse('申请记录不存在', 404)
      apply.state = 2
      apply.rejectReason = rejectReason
      return operationResponse('已拒绝')
    }
  },

  // 服务商元宝统计
  {
    url: '/admin/trader/fund/summary',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { page = 1, pageSize = 10, userId } = body
      const query: any = { page, pageSize }
      if (userId) query.userId = userId
      const result = filterAndPaginate([...businessmanGoldStat], query)
      return listResponse(result.list, result.total, result.currentPage, result.pageSize)
    }
  }
] as MockMethod[]
