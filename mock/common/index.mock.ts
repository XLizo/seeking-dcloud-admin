import type { MockMethod } from 'vite-plugin-mock'
import { successResponse } from '../_utils/responseWrapper'
import { systemConfig } from '../setting/mockData'

const timeout = 1000

export default [
  // 获取App配置 (根据key返回不同配置)
  {
    url: '/admin/config/get',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { key } = body

      const configMap = {
        landEnterSet: systemConfig.landEnter,
        signTime: systemConfig.signTime,
        cutTree: systemConfig.cutTree,
        cheatFlagSet: systemConfig.cheatFlag,
        clearUserTokenTimestamp: Date.now()
      }

      const config = configMap[key] || {}

      return successResponse(config)
    }
  }
] as MockMethod[]
