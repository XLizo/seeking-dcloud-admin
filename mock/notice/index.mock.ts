import type { MockMethod } from 'vite-plugin-mock'
import { messageList, searchUsers } from './mockData'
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
  // 站内信列表
  {
    url: '/admin/message',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { page = 1, pageSize = 10, type, state } = body
      const query: any = { page, pageSize }
      if (type !== undefined && type !== '') query.type = type
      if (state !== undefined && state !== '') query.state = state
      const result = filterAndPaginate([...messageList], query)
      return listResponse(result.list, result.total, result.currentPage, result.pageSize)
    }
  },

  // 添加站内信
  {
    url: '/admin/message/add',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { title, type, message, userids, state = 1 } = body
      if (!title || !message) {
        return errorResponse('标题和内容不能为空', 400)
      }
      const newMessage = {
        id: messageList.length + 1,
        title,
        type,
        message,
        userids: userids || '',
        state,
        createdAt: new Date().toLocaleString('zh-CN'),
        updatedAt: new Date().toLocaleString('zh-CN'),
        readCount: 0
      }
      messageList.unshift(newMessage)
      return createResponse(newMessage.id)
    }
  },

  // 站内信详情
  {
    url: '/admin/message/detail',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { id } = body
      const message = findById(messageList, id)
      if (!message) return errorResponse('消息不存在', 404)
      return successResponse(message)
    }
  },

  // 修改站内信
  {
    url: '/admin/message/update',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { id, title, type, message, userids, state } = body
      const msg = findById(messageList, id)
      if (!msg) return errorResponse('消息不存在', 404)
      if (title) msg.title = title
      if (type !== undefined) msg.type = type
      if (message) msg.message = message
      if (userids !== undefined) msg.userids = userids
      if (state !== undefined) msg.state = state
      msg.updatedAt = new Date().toLocaleString('zh-CN')
      return updateResponse()
    }
  },

  // 删除站内信
  {
    url: '/admin/message/destroy',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { id } = body
      const index = messageList.findIndex((item) => item.id === id)
      if (index === -1) return errorResponse('消息不存在', 404)
      messageList.splice(index, 1)
      return deleteResponse()
    }
  },

  // 搜索用户
  {
    url: '/admin/message/getUserData',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { keyword = '' } = body
      const users = searchUsers(keyword)
      return successResponse({ list: users, total: users.length })
    }
  }
] as MockMethod[]
