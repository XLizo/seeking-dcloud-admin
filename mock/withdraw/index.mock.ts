import type { MockMethod } from 'vite-plugin-mock'
import { withdrawConfigList, withdrawFeeList, withdrawControl } from './mockData'
import {
  successResponse,
  listResponse,
  updateResponse,
  operationResponse
} from '../_utils/responseWrapper'

const timeout = 1000

export default [
  // 设置提现开关
  {
    url: '/admin/config/caseControlSet',
    method: 'post',
    timeout,
    response: ({ body }) => {
      Object.assign(withdrawControl, body)
      return operationResponse('设置成功')
    }
  },

  // 获取提现开关
  {
    url: '/admin/config/getCaseControl',
    method: 'post',
    timeout,
    response: () => {
      return successResponse(withdrawControl)
    }
  },

  // 修改提现配置
  {
    url: '/admin/cash/caseConfigUpdate',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { id, price, yb_sum } = body
      const config = withdrawConfigList.find((item) => item.id === id)
      if (config) {
        if (price) config.price = price
        if (yb_sum) config.yb_sum = yb_sum
      }
      return updateResponse()
    }
  },

  // 获取提现配置
  {
    url: '/admin/cash/caseConfigList',
    method: 'post',
    timeout,
    response: () => {
      return listResponse(withdrawConfigList, withdrawConfigList.length, 1, 10)
    }
  },

  // 获取手续费配置
  {
    url: '/admin/cash/caseChequesList',
    method: 'post',
    timeout,
    response: () => {
      return listResponse(withdrawFeeList, withdrawFeeList.length, 1, 10)
    }
  },

  // 修改手续费配置
  {
    url: '/admin/cash/caseChequesUpdate',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { id, cheques } = body
      const fee = withdrawFeeList.find((item) => item.id === id)
      if (fee && cheques) {
        fee.cheques = cheques
      }
      return updateResponse()
    }
  }
] as MockMethod[]
