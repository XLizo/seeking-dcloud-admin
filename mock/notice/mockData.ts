import { faker } from '@faker-js/faker/locale/zh_CN'
import { generateTimestamp, randomStatus, generateUserId, randomPick } from '../_utils/dataGenerator'

// 站内信列表 (30条)
export const messageList = Array.from({ length: 30 }, (_, i) => ({
  id: i + 1,
  title: faker.helpers.arrayElement([
    '系统维护通知',
    '活动奖励发放',
    '账号安全提醒',
    '新功能上线通知',
    '充值成功通知',
    '提现审核结果',
    '等级提升奖励',
    '节日祝福',
    '违规警告',
    '好友邀请奖励'
  ]),
  type: randomStatus([0.4, 0.3, 0.3]), // 0系统消息 1活动消息 2个人消息
  message: faker.lorem.paragraph(),
  userids: '', // 用户ID列表，逗号分隔
  state: randomStatus([0.2, 0.8]), // 0草稿 1已发布
  createdAt: generateTimestamp(60),
  updatedAt: generateTimestamp(30),
  readCount: faker.number.int({ min: 0, max: 5000 })
})).map((item) => {
  // 个人消息需要指定用户ID
  if (item.type === 2) {
    const userCount = faker.number.int({ min: 1, max: 5 })
    const userIds = Array.from({ length: userCount }, () => generateUserId())
    item.userids = userIds.join(',')
  }
  return item
})

// 用户搜索数据 (模拟搜索结果)
export function searchUsers(keyword: string) {
  if (!keyword) return []

  return Array.from({ length: 10 }, (_, i) => ({
    userId: generateUserId().toString(),
    nickname: `${keyword}${faker.person.lastName()}`,
    mobile: `138****${faker.string.numeric(4)}`,
    level: faker.number.int({ min: 1, max: 50 })
  }))
}
