import type { MockMethod } from 'vite-plugin-mock'
import { adList, adChannelTypes, adDoubleTimeConfig } from './mockData'
import {
  listResponse,
  successResponse,
  createResponse,
  updateResponse,
  deleteResponse,
  errorResponse
} from '../_utils/responseWrapper'
import { filterAndPaginate, findById } from '../_utils/mockHelper'

const timeout = 1000

export default [
  // 广告位列表
  {
    url: '/admin/adver',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { page = 1, pageSize = 10, channel, type } = body
      const query: any = { page, pageSize }
      if (channel) query.channel = channel
      if (type) query.type = type
      const result = filterAndPaginate([...adList], query)
      return listResponse(result.list, result.total, result.currentPage, result.pageSize)
    }
  },

  // 获取渠道类型
  {
    url: '/admin/adver/getAdverType',
    method: 'post',
    timeout,
    response: () => {
      return successResponse({ list: adChannelTypes })
    }
  },

  // 新增广告位
  {
    url: '/admin/adver/add',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { app_id, type, secret, channel } = body
      if (!app_id || !type || !secret || !channel) {
        return errorResponse('参数不完整', 400)
      }
      const newAd = {
        id: adList.length + 1,
        app_id,
        type,
        secret,
        channel,
        createdAt: new Date().toLocaleString('zh-CN'),
        updatedAt: new Date().toLocaleString('zh-CN')
      }
      adList.unshift(newAd)
      return createResponse(newAd.id)
    }
  },

  // 编辑广告位信息
  {
    url: '/admin/adver/update',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { id, app_id, type, secret, channel } = body
      const ad = findById(adList, id)
      if (!ad) return errorResponse('广告位不存在', 404)
      if (app_id) ad.app_id = app_id
      if (type) ad.type = type
      if (secret) ad.secret = secret
      if (channel) ad.channel = channel
      ad.updatedAt = new Date().toLocaleString('zh-CN')
      return updateResponse()
    }
  },

  // 删除广告位
  {
    url: '/admin/adver/destroy',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { id } = body
      const index = adList.findIndex((item) => item.id === id)
      if (index === -1) return errorResponse('广告位不存在', 404)
      adList.splice(index, 1)
      return deleteResponse()
    }
  },

  // 广告位详情
  {
    url: '/admin/adver/detail',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { id } = body
      const ad = findById(adList, id)
      if (!ad) return errorResponse('广告位不存在', 404)
      return successResponse(ad)
    }
  },

  // 获取双倍间隔时间
  {
    url: '/admin/config/getDoubleTime',
    method: 'post',
    timeout,
    response: () => {
      return successResponse(adDoubleTimeConfig)
    }
  },

  // 设置双倍间隔时间
  {
    url: '/admin/config/doubleTimeSet',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { timeInterval } = body
      if (timeInterval !== undefined) {
        adDoubleTimeConfig.timeInterval = timeInterval
      }
      return updateResponse()
    }
  }
] as MockMethod[]
