import { faker } from '@faker-js/faker/locale/zh_CN'
import {
  TRADER_IDS,
  generateNickname,
  generateMobile,
  generateQQ,
  generateWechat,
  generateTimestamp,
  randomStatus,
  generateOnlineStatus,
  generateStarRating,
  randomPick
} from '../_utils/dataGenerator'

// 服务商列表 (10个)
export const businessmanList = TRADER_IDS.map((traderId, index) => ({
  id: index + 1,
  userId: traderId.toString(),
  traderNickname: generateNickname(),
  createDate: Date.now() - (90 - index * 5) * 24 * 60 * 60 * 1000,
  inviteUserId: traderId > 1005 ? '1001' : '',
  traderLevel: randomPick(['1', '2', '3']), // 1普通 2高级 3顶级
  lastLoginTime: Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000,
  createdAt: generateTimestamp(90),
  updatedAt: generateTimestamp(30),
  star: generateStarRating().toString(),
  qq: generateQQ(),
  wx: generateWechat(),
  mobile: generateMobile(),
  online: generateOnlineStatus(),
  bindState: randomStatus([0.8, 0.2]).toString() // 0未绑定 1已绑定
}))

// 服务商申请列表 (15条)
export const businessmanApplyList = Array.from({ length: 15 }, (_, i) => ({
  id: i + 1,
  userId: (2000 + i).toString(),
  nickname: generateNickname(),
  mobile: generateMobile(),
  traderLevel: randomPick(['1', '2', '3']),
  inviteUserId: randomPick(TRADER_IDS).toString(),
  state: randomStatus([0.4, 0.4, 0.2]), // 0待审核 1已通过 2已拒绝
  createDate: Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000,
  createdAt: generateTimestamp(30),
  updatedAt: generateTimestamp(15),
  rejectReason: ''
})).map((item) => {
  if (item.state === 2) {
    item.rejectReason = randomPick(['资料不全', '不符合条件', '重复申请', '其他原因'])
  }
  return item
})

// 服务商元宝统计
export const businessmanGoldStat = TRADER_IDS.map((traderId) => ({
  userId: traderId.toString(),
  traderNickname: generateNickname(),
  totalIncome: faker.number.int({ min: 50000, max: 1000000 }),
  totalExpense: faker.number.int({ min: 20000, max: 500000 }),
  balance: 0,
  todayIncome: faker.number.int({ min: 500, max: 10000 }),
  week7Income: faker.number.int({ min: 5000, max: 50000 }),
  month30Income: faker.number.int({ min: 20000, max: 200000 })
})).map((item) => {
  item.balance = item.totalIncome - item.totalExpense
  return item
})
