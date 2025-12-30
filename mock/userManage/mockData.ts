import { faker } from '@faker-js/faker/locale/zh_CN'
import {
  USER_IDS,
  generateNickname,
  generateMobile,
  generateIdCard,
  generateTimestamp,
  randomStatus,
  generateInviteCode,
  generateAlipayAccount,
  generateQQ,
  generateWechat,
  generateAmount,
  generateLevel,
  generateIP,
  generateDeviceId,
  generateUserId,
  generateOrderId,
  randomBoolean,
  generatePropNum,
  randomPick,
  generateOnlineStatus,
  generateAvatar,
  generateRealName
} from '../_utils/dataGenerator'

// ==================== 用户列表数据 (51个用户) ====================
export const userList = USER_IDS.map((userId, index) => ({
  id: userId,
  userId: userId.toString(),
  nickname: generateNickname(),
  avatar: generateAvatar(),
  mobile: generateMobile(),
  realName: generateRealName(),
  idCard: generateIdCard(),
  inviteCode: generateInviteCode(userId),
  inviteUserId:
    userId > 1005 ? faker.helpers.arrayElement(USER_IDS.slice(0, 10)).toString() : '',
  state: randomStatus([0.85, 0.15]).toString(), // 0正常 1封禁 (85%正常)
  isReal: randomStatus([0.7, 0.3]).toString(), // 0未实名 1已实名 (70%已实名)
  level: generateLevel(50),
  exp: faker.number.int({ min: 0, max: 99999 }),
  alipayAccount: randomBoolean(0.6) ? generateAlipayAccount() : '',
  qq: randomBoolean(0.4) ? generateQQ() : '',
  wx: randomBoolean(0.5) ? generateWechat() : '',
  online: generateOnlineStatus(), // 0离线 1在线
  lastLoginTime: generateTimestamp(7), // 最近7天内登录
  createdAt: generateTimestamp(90), // 过去90天内注册
  updatedAt: generateTimestamp(30)
}))

// ==================== 提现申请列表 (30条) ====================
export const withdrawList = Array.from({ length: 30 }, (_, i) => ({
  id: i + 1,
  orderId: generateOrderId('1013'),
  userId: generateUserId().toString(),
  nickname: generateNickname(),
  mobile: generateMobile(),
  amount: generateAmount(10, 5000), // 提现金额(元宝)
  realAmount: 0, // 实际到账金额(计算得出)
  fee: 0, // 手续费(计算得出)
  alipayAccount: generateAlipayAccount(),
  state: randomStatus([0.3, 0.5, 0.2]), // 0待审核 1已通过 2已拒绝
  rejectReason: '',
  createdAt: generateTimestamp(15),
  updatedAt: generateTimestamp(10),
  auditTime: generateTimestamp(5) // 审核时间
})).map((item) => {
  // 计算手续费和实际金额
  const feeRate = 0.02 // 2%手续费
  item.fee = Math.floor(item.amount * feeRate)
  item.realAmount = item.amount - item.fee

  // 拒绝原因
  if (item.state === 2) {
    item.rejectReason = randomPick([
      '账号信息不符',
      '提现金额不足',
      '频繁提现',
      '账号异常',
      '支付宝账号错误'
    ])
  }

  return item
})

// ==================== 白名单列表 (40条) ====================
export const whiteList = Array.from({ length: 40 }, (_, i) => ({
  id: i + 1,
  userId: generateUserId().toString(),
  nickname: generateNickname(),
  mobile: generateMobile(),
  type: '试炼白名单',
  createdAt: generateTimestamp(60),
  creator: 'admin'
}))

// ==================== 作弊用户列表 (20条) ====================
export const cheatList = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  userId: generateUserId().toString(),
  nickname: generateNickname(),
  mobile: generateMobile(),
  cheatType: randomPick(['刷单', '外挂', '多开', '脚本', '异常交易']),
  cheatCount: faker.number.int({ min: 1, max: 50 }), // 作弊次数
  lastCheatTime: generateTimestamp(3),
  state: randomStatus([0.6, 0.4]).toString(), // 0未封禁 1已封禁
  createdAt: generateTimestamp(30)
}))

// ==================== 封禁用户列表 (15条) ====================
export const banList = Array.from({ length: 15 }, (_, i) => ({
  id: i + 1,
  userId: generateUserId().toString(),
  nickname: generateNickname(),
  mobile: generateMobile(),
  banReason: randomPick(['作弊', '恶意刷单', '使用外挂', '多次违规', '账号异常']),
  banTime: generateTimestamp(10), // 封禁时间
  banDays: randomPick([7, 30, 365, 99999]), // 封禁天数 (99999表示永久)
  creator: 'admin',
  createdAt: generateTimestamp(30)
}))

// ==================== 用户请求日志 (100条) ====================
export const userRequestLog = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  userId: generateUserId().toString(),
  nickname: generateNickname(),
  api: randomPick([
    '/api/user/login',
    '/api/user/info',
    '/api/tree/cut',
    '/api/market/buy',
    '/api/battle/fight',
    '/api/cash/apply',
    '/api/treasure/open'
  ]),
  method: 'POST',
  ip: generateIP(),
  deviceId: generateDeviceId(),
  params: '{}',
  response: '{}',
  statusCode: randomStatus([0.95, 0.05]) === 0 ? 200 : 500,
  duration: faker.number.int({ min: 10, max: 3000 }), // 请求耗时(ms)
  createdAt: generateTimestamp(7)
}))

// ==================== 用户活动日志 (100条) ====================
export const userActivityLog = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  userId: generateUserId().toString(),
  nickname: generateNickname(),
  action: randomPick(['登录', '签到', '砍树', '购买', '战斗', '提现', '转增', '升级']),
  scene: randomPick(['1001', '1002', '1003', '1004', '1009', '1010', '1013']),
  detail: '{}',
  ip: generateIP(),
  createdAt: generateTimestamp(7)
}))

// ==================== 元宝统计数据 ====================
export const userGoldStat = Array.from({ length: 30 }, (_, i) => ({
  userId: generateUserId().toString(),
  nickname: generateNickname(),
  totalIncome: faker.number.int({ min: 10000, max: 500000 }), // 总收入
  totalExpense: faker.number.int({ min: 5000, max: 300000 }), // 总支出
  balance: 0, // 余额(计算得出)
  todayIncome: faker.number.int({ min: 100, max: 5000 }),
  todayExpense: faker.number.int({ min: 50, max: 3000 }),
  week7Income: faker.number.int({ min: 1000, max: 30000 }),
  week7Expense: faker.number.int({ min: 500, max: 20000 }),
  month30Income: faker.number.int({ min: 5000, max: 100000 }),
  month30Expense: faker.number.int({ min: 2000, max: 80000 }),
  createdAt: generateTimestamp(0)
})).map((item) => {
  item.balance = item.totalIncome - item.totalExpense
  return item
})

// ==================== 用户直推间推关系 ====================
export function getUserRelation(userId: string) {
  // 直推列表 (5-10个)
  const directCount = faker.number.int({ min: 5, max: 10 })
  const directList = Array.from({ length: directCount }, (_, i) => ({
    userId: (Number(userId) + 100 + i).toString(),
    nickname: generateNickname(),
    mobile: generateMobile(),
    level: generateLevel(30),
    createdAt: generateTimestamp(60),
    type: '直推'
  }))

  // 间推列表 (10-20个)
  const indirectCount = faker.number.int({ min: 10, max: 20 })
  const indirectList = Array.from({ length: indirectCount }, (_, i) => ({
    userId: (Number(userId) + 200 + i).toString(),
    nickname: generateNickname(),
    mobile: generateMobile(),
    level: generateLevel(20),
    createdAt: generateTimestamp(90),
    type: '间推',
    parentUserId: faker.helpers.arrayElement(directList).userId
  }))

  return {
    direct: directList,
    indirect: indirectList,
    total: directCount + indirectCount
  }
}

// ==================== 用户10代上级查询 ====================
export function getUserUpRelation(userId: string) {
  const levels = faker.number.int({ min: 3, max: 10 }) // 随机3-10代
  const upRelationList = Array.from({ length: levels }, (_, i) => ({
    level: i + 1,
    userId: (1000 + i).toString(),
    nickname: generateNickname(),
    mobile: generateMobile(),
    inviteCode: generateInviteCode(1000 + i),
    createdAt: generateTimestamp(90 + i * 30)
  }))

  return upRelationList
}

// ==================== 用户装备道具信息 ====================
export function getUserEquipProp(userId: string) {
  return {
    // 装备信息
    equips: [
      { type: '武器', name: '破天剑', level: 1, quality: 1 },
      { type: '头盔', name: '青云布巾', level: 1, quality: 1 },
      { type: '衣服', name: '青云袍', level: 1, quality: 1 },
      { type: '鞋子', name: '青云靴', level: 1, quality: 1 }
    ],
    // 道具信息
    props: [
      { propId: '100000', propName: '元宝', count: faker.number.int({ min: 1000, max: 50000 }) },
      { propId: '100047', propName: '灵石', count: faker.number.int({ min: 100, max: 10000 }) },
      {
        propId: '100055',
        propName: '神驹令',
        count: faker.number.int({ min: 10, max: 1000 })
      },
      { propId: '100056', propName: '仙玉', count: faker.number.int({ min: 50, max: 5000 }) }
    ]
  }
}
