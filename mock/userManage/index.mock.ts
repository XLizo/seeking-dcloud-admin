import type { MockMethod } from 'vite-plugin-mock'
import {
  userList,
  withdrawList,
  whiteList,
  cheatList,
  banList,
  userRequestLog,
  userActivityLog,
  userGoldStat,
  getUserRelation,
  getUserUpRelation,
  getUserEquipProp
} from './mockData'
import {
  successResponse,
  listResponse,
  operationResponse,
  detailResponse,
  errorResponse
} from '../_utils/responseWrapper'
import { filterAndPaginate, findById } from '../_utils/mockHelper'

const timeout = 1000

export default [
  // 1. 用户列表
  {
    url: '/admin/user',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { page = 1, pageSize = 10, userId, mobile, realName, idCard, inviteCode } = body

      const query: any = { page, pageSize }
      if (userId) query.userId = userId
      if (mobile) query.mobile = mobile
      if (realName) query.realName = realName
      if (idCard) query.idCard = idCard
      if (inviteCode) query.inviteCode = inviteCode

      const result = filterAndPaginate([...userList], query)
      return listResponse(result.list, result.total, result.currentPage, result.pageSize)
    }
  },

  // 2. 用户详情/查询
  {
    url: '/admin/user/info',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { userId } = body
      const user = findById(userList, userId, 'userId')

      if (!user) {
        return errorResponse('用户不存在', 404)
      }

      // 附加装备道具信息
      const equipProp = getUserEquipProp(userId)

      return successResponse({
        ...user,
        ...equipProp
      })
    }
  },

  // 3. 获取直推间推关系
  {
    url: '/admin/user/getRelation',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { userId } = body
      const relation = getUserRelation(userId)
      return successResponse(relation)
    }
  },

  // 4. 用户10代上级查询
  {
    url: '/admin/user/upRelation',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { userId } = body
      const upRelation = getUserUpRelation(userId)
      return successResponse({ list: upRelation, total: upRelation.length })
    }
  },

  // 5. 提现列表
  {
    url: '/admin/cash',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { page = 1, pageSize = 10, userId, state, orderId } = body

      const query: any = { page, pageSize }
      if (userId) query.userId = userId
      if (state !== undefined && state !== '') query.state = state
      if (orderId) query.orderId = orderId

      const result = filterAndPaginate([...withdrawList], query)
      return listResponse(result.list, result.total, result.currentPage, result.pageSize)
    }
  },

  // 6. 提现通过
  {
    url: '/admin/cash/pass',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { id } = body
      const withdraw = findById(withdrawList, id)

      if (!withdraw) {
        return errorResponse('提现记录不存在', 404)
      }

      withdraw.state = 1
      withdraw.auditTime = new Date().toLocaleString('zh-CN')

      return operationResponse('审核通过')
    }
  },

  // 7. 提现驳回
  {
    url: '/admin/cash/reject',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { id, rejectReason = '审核不通过' } = body
      const withdraw = findById(withdrawList, id)

      if (!withdraw) {
        return errorResponse('提现记录不存在', 404)
      }

      withdraw.state = 2
      withdraw.rejectReason = rejectReason
      withdraw.auditTime = new Date().toLocaleString('zh-CN')

      return operationResponse('已驳回')
    }
  },

  // 8. 作弊用户列表
  {
    url: '/admin/cheat/list',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { page = 1, pageSize = 10, userId, cheatType } = body

      const query: any = { page, pageSize }
      if (userId) query.userId = userId
      if (cheatType) query.cheatType = cheatType

      const result = filterAndPaginate([...cheatList], query)
      return listResponse(result.list, result.total, result.currentPage, result.pageSize)
    }
  },

  // 9. 封禁用户
  {
    url: '/admin/cheat/ban',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { userId, banDays = 7, banReason = '违规操作' } = body

      const user = findById(userList, userId, 'userId')
      if (!user) {
        return errorResponse('用户不存在', 404)
      }

      user.state = '1' // 封禁状态

      // 添加到封禁列表
      banList.unshift({
        id: banList.length + 1,
        userId,
        nickname: user.nickname,
        mobile: user.mobile,
        banReason,
        banTime: new Date().toLocaleString('zh-CN'),
        banDays,
        creator: 'admin',
        createdAt: new Date().toLocaleString('zh-CN')
      })

      return operationResponse('封禁成功')
    }
  },

  // 10. 封禁用户列表
  {
    url: '/admin/freeze/list',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { page = 1, pageSize = 10, userId } = body

      const query: any = { page, pageSize }
      if (userId) query.userId = userId

      const result = filterAndPaginate([...banList], query)
      return listResponse(result.list, result.total, result.currentPage, result.pageSize)
    }
  },

  // 11. 用户解封
  {
    url: '/admin/freeze/remove',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { userId } = body

      const user = findById(userList, userId, 'userId')
      if (!user) {
        return errorResponse('用户不存在', 404)
      }

      user.state = '0' // 正常状态

      // 从封禁列表移除
      const banIndex = banList.findIndex((item) => item.userId === userId)
      if (banIndex !== -1) {
        banList.splice(banIndex, 1)
      }

      return operationResponse('解封成功')
    }
  },

  // 12. 白名单列表
  {
    url: '/admin/battle/white/list',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { page = 1, pageSize = 10, userId } = body

      const query: any = { page, pageSize }
      if (userId) query.userId = userId

      const result = filterAndPaginate([...whiteList], query)
      return listResponse(result.list, result.total, result.currentPage, result.pageSize)
    }
  },

  // 13. 白名单添加
  {
    url: '/admin/battle/white/add',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { userId } = body

      const user = findById(userList, userId, 'userId')
      if (!user) {
        return errorResponse('用户不存在', 404)
      }

      // 检查是否已在白名单
      const exists = whiteList.some((item) => item.userId === userId)
      if (exists) {
        return errorResponse('该用户已在白名单中', 400)
      }

      whiteList.unshift({
        id: whiteList.length + 1,
        userId,
        nickname: user.nickname,
        mobile: user.mobile,
        type: '试炼白名单',
        createdAt: new Date().toLocaleString('zh-CN'),
        creator: 'admin'
      })

      return operationResponse('添加成功')
    }
  },

  // 14. 白名单删除
  {
    url: '/admin/battle/white/remove',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { id } = body

      const index = whiteList.findIndex((item) => item.id === id)
      if (index === -1) {
        return errorResponse('白名单记录不存在', 404)
      }

      whiteList.splice(index, 1)

      return operationResponse('删除成功')
    }
  },

  // 15. 用户请求日志
  {
    url: '/admin/user/requestLog',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { page = 1, pageSize = 10, userId } = body

      const query: any = { page, pageSize }
      if (userId) query.userId = userId

      const result = filterAndPaginate([...userRequestLog], query)
      return listResponse(result.list, result.total, result.currentPage, result.pageSize)
    }
  },

  // 16. 用户活动日志
  {
    url: '/admin/user/orderLog',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { page = 1, pageSize = 10, userId, beginTime, endTime } = body

      const query: any = { page, pageSize }
      if (userId) query.userId = userId

      const result = filterAndPaginate([...userActivityLog], query)
      return listResponse(result.list, result.total, result.currentPage, result.pageSize)
    }
  },

  // 17. 元宝统计
  {
    url: '/admin/fund/summary',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { page = 1, pageSize = 10, userId } = body

      const query: any = { page, pageSize }
      if (userId) query.userId = userId

      const result = filterAndPaginate([...userGoldStat], query)
      return listResponse(result.list, result.total, result.currentPage, result.pageSize)
    }
  },

  // 18. 道具设置 (增减道具)
  {
    url: '/admin/prop/incr',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { userId, propId, propNum } = body

      if (!userId || !propId || !propNum) {
        return errorResponse('参数错误', 400)
      }

      return operationResponse('道具设置成功')
    }
  },

  // 19. 设置用户支付宝账号
  {
    url: '/admin/user/renew',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { userId, key, value } = body

      const user = findById(userList, userId, 'userId')
      if (!user) {
        return errorResponse('用户不存在', 404)
      }

      if (key === 'alipay_account') {
        user.alipayAccount = value
      }

      return operationResponse('设置成功')
    }
  },

  // 20. 变更直推
  {
    url: '/admin/user/replace/invite',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { userId, newInviteUserId } = body

      const user = findById(userList, userId, 'userId')
      if (!user) {
        return errorResponse('用户不存在', 404)
      }

      user.inviteUserId = newInviteUserId

      return operationResponse('变更成功')
    }
  },

  // 21. 一键实名
  {
    url: '/admin/user/setReal',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { userId } = body

      const user = findById(userList, userId, 'userId')
      if (!user) {
        return errorResponse('用户不存在', 404)
      }

      user.isReal = '1'

      return operationResponse('实名成功')
    }
  },

  // 22. 取消短信限制
  {
    url: '/admin/user/cancelSms',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { userId } = body

      if (!userId) {
        return errorResponse('参数错误', 400)
      }

      return operationResponse('取消短信限制成功')
    }
  },

  // 23. 广告奖励翻倍
  {
    url: '/admin/user/setCount',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { userId, count } = body

      if (!userId) {
        return errorResponse('参数错误', 400)
      }

      return operationResponse('设置成功')
    }
  },

  // 24. 用户道具日志
  {
    url: '/admin/fund/order',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { page = 1, pageSize = 10, scene, orderId } = body

      const query: any = { page, pageSize }
      if (scene) query.scene = scene
      if (orderId) query.orderId = orderId

      // 返回空列表 (具体数据在log模块中)
      return listResponse([], 0, page, pageSize)
    }
  }
] as MockMethod[]
