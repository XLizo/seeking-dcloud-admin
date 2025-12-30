import type { MockMethod } from 'vite-plugin-mock'
import { treeLevelList, poolList, giftList, smsLogList, systemConfig } from './mockData'
import {
  successResponse,
  listResponse,
  updateResponse,
  createResponse,
  deleteResponse,
  errorResponse,
  operationResponse
} from '../_utils/responseWrapper'
import { filterAndPaginate, findById } from '../_utils/mockHelper'

const timeout = 1000

export default [
  // 福地设置
  {
    url: '/admin/config/landEnterSet',
    method: 'post',
    timeout,
    response: ({ body }) => {
      Object.assign(systemConfig.landEnter, body)
      return operationResponse('设置成功')
    }
  },

  // 签到时间段
  {
    url: '/admin/config/signTimeSet',
    method: 'post',
    timeout,
    response: ({ body }) => {
      if (Array.isArray(body)) {
        systemConfig.signTime = body
      }
      return operationResponse('设置成功')
    }
  },

  // 砍树倒计时
  {
    url: '/admin/config/cutTreeSet',
    method: 'post',
    timeout,
    response: ({ body }) => {
      Object.assign(systemConfig.cutTree, body)
      return operationResponse('设置成功')
    }
  },

  // 防作弊
  {
    url: '/admin/config/cheatFlagSet',
    method: 'post',
    timeout,
    response: ({ body }) => {
      Object.assign(systemConfig.cheatFlag, body)
      return operationResponse('设置成功')
    }
  },

  // 重置用户token
  {
    url: '/admin/home/clearToken',
    method: 'post',
    timeout,
    response: () => {
      return operationResponse('Token已重置')
    }
  },

  // 短信日志
  {
    url: '/admin/sms',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { page = 1, pageSize = 10, mobile } = body
      const query: any = { page, pageSize }
      if (mobile) query.mobile = mobile
      const result = filterAndPaginate([...smsLogList], query)
      return listResponse(result.list, result.total, result.currentPage, result.pageSize)
    }
  },

  // 获取短信配置
  {
    url: '/admin/config/getSmsConfig',
    method: 'post',
    timeout,
    response: () => {
      return successResponse(systemConfig.smsConfig)
    }
  },

  // 设置短信配置
  {
    url: '/admin/config/smsConfigset',
    method: 'post',
    timeout,
    response: ({ body }) => {
      Object.assign(systemConfig.smsConfig, body)
      return operationResponse('设置成功')
    }
  },

  // 短信类型下拉
  {
    url: '/admin/config/getSmsType',
    method: 'post',
    timeout,
    response: () => {
      return successResponse({ list: systemConfig.smsType })
    }
  },

  // 仙树等级列表
  {
    url: '/admin/tree',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { page = 1, pageSize = 30 } = body
      return listResponse(treeLevelList, treeLevelList.length, page, pageSize)
    }
  },

  // 保存仙树等级设置
  {
    url: '/admin/tree/update',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { level, needExp, reward, time } = body
      const tree = treeLevelList.find((item) => item.level === level)
      if (tree) {
        if (needExp) tree.needExp = needExp
        if (reward) tree.reward = reward
        if (time) tree.time = time
      }
      return updateResponse()
    }
  },

  // 奖金池列表
  {
    url: '/admin/pool',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { page = 1, pageSize = 10 } = body
      return listResponse(poolList, poolList.length, page, pageSize)
    }
  },

  // 添加奖金池配置
  {
    url: '/admin/pool/add',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { name, propId, propName, amount, probability } = body
      const newPool = {
        id: poolList.length + 1,
        name,
        propId,
        propName,
        amount,
        probability,
        createdAt: new Date().toLocaleString('zh-CN')
      }
      poolList.unshift(newPool)
      return createResponse(newPool.id)
    }
  },

  // 奖金池详情
  {
    url: '/admin/pool/detail',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { id } = body
      const pool = findById(poolList, id)
      if (!pool) return errorResponse('奖金池不存在', 404)
      return successResponse(pool)
    }
  },

  // 修改奖金池配置
  {
    url: '/admin/pool/update',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { id, name, propId, propName, amount, probability } = body
      const pool = findById(poolList, id)
      if (!pool) return errorResponse('奖金池不存在', 404)
      if (name) pool.name = name
      if (propId) pool.propId = propId
      if (propName) pool.propName = propName
      if (amount) pool.amount = amount
      if (probability) pool.probability = probability
      return updateResponse()
    }
  },

  // 删除奖金池配置
  {
    url: '/admin/pool/destroy',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { id } = body
      const index = poolList.findIndex((item) => item.id === id)
      if (index === -1) return errorResponse('奖金池不存在', 404)
      poolList.splice(index, 1)
      return deleteResponse()
    }
  },

  // 奖金池道具配置
  {
    url: '/admin/pool/getPropType',
    method: 'post',
    timeout,
    response: () => {
      return successResponse({
        list: [
          { id: '100000', name: '元宝' },
          { id: '100047', name: '灵石' },
          { id: '100055', name: '神驹令' }
        ]
      })
    }
  },

  // 在线礼包列表
  {
    url: '/admin/receive',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { page = 1, pageSize = 10 } = body
      return listResponse(giftList, giftList.length, page, pageSize)
    }
  },

  // 编辑礼包
  {
    url: '/admin/receive/update',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { id, duration, propId, propName, amount } = body
      const gift = findById(giftList, id)
      if (!gift) return errorResponse('礼包不存在', 404)
      if (duration) gift.duration = duration
      if (propId) gift.propId = propId
      if (propName) gift.propName = propName
      if (amount) gift.amount = amount
      return updateResponse()
    }
  }
] as MockMethod[]
