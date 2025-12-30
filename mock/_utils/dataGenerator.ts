import { faker } from '@faker-js/faker/locale/zh_CN'
import dayjs from 'dayjs'

// 设置固定种子，确保每次生成的数据一致
faker.seed(12345)

// ==================== 全局数据池 ====================

// 全局用户ID池 (1000-1050，共51个用户)
export const USER_IDS = Array.from({ length: 51 }, (_, i) => 1000 + i)

// 服务商ID池 (从用户ID中选取10个)
export const TRADER_IDS = [1001, 1005, 1010, 1015, 1020, 1025, 1030, 1035, 1040, 1045]

// 道具ID映射 (基于游戏业务)
export const PROP_IDS = {
  100000: '元宝',
  100047: '灵石',
  100055: '神驹令',
  100056: '仙玉',
  100057: '灵气',
  100058: '功德',
  100059: '贡献',
  100060: '声望',
  100061: '经验',
  100062: '银两'
}

// 场景码映射 (游戏业务场景)
export const SCENE_MAP = {
  1001: '坊市',
  1002: '砍树',
  1003: '签到',
  1004: '集市',
  1005: '转增',
  1006: '八卦炉',
  1007: '大千阁',
  1008: '福地',
  1009: '乾坤阵',
  1010: '试炼',
  1011: '镖局',
  1012: '商城',
  1013: '提现'
}

// 广告渠道类型
export const AD_CHANNELS = ['广点通', '穿山甲', '优量汇', '快手广告', '百度联盟']

// 短信类型
export const SMS_TYPES = ['注册验证码', '登录验证码', '找回密码', '绑定手机', '修改手机']

// ==================== 数据生成函数 ====================

/**
 * 生成随机用户ID
 */
export function generateUserId(): number {
  return faker.helpers.arrayElement(USER_IDS)
}

/**
 * 生成中国手机号 (13/15/17/18开头)
 */
export function generateMobile(): string {
  const prefix = faker.helpers.arrayElement(['13', '15', '17', '18', '19'])
  const suffix = faker.string.numeric(9)
  return prefix + suffix
}

/**
 * 生成18位身份证号 (简化版，不做严格校验)
 */
export function generateIdCard(): string {
  // 地区码
  const areaCode = faker.helpers.arrayElement(['110101', '310101', '440101', '500101', '120101'])
  // 出生日期 (1980-2000年)
  const birthYear = faker.number.int({ min: 1980, max: 2000 }).toString()
  const birthMonth = faker.number.int({ min: 1, max: 12 }).toString().padStart(2, '0')
  const birthDay = faker.number.int({ min: 1, max: 28 }).toString().padStart(2, '0')
  // 顺序码
  const sequence = faker.string.numeric(3)
  // 校验码
  const checkCode = faker.helpers.arrayElement(['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'X'])

  return areaCode + birthYear + birthMonth + birthDay + sequence + checkCode
}

/**
 * 生成订单ID
 * @param scene 场景码 (如 '1001')
 */
export function generateOrderId(scene: string): string {
  const timestamp = Date.now().toString()
  const random = faker.string.numeric(6)
  return scene + timestamp + random
}

/**
 * 生成过去N天内的随机时间戳
 * @param daysAgo 过去的天数
 * @returns 格式化的时间字符串 YYYY-MM-DD HH:mm:ss
 */
export function generateTimestamp(daysAgo: number): string {
  const now = new Date()
  const pastTime = new Date(now.getTime() - Math.random() * daysAgo * 24 * 60 * 60 * 1000)
  return dayjs(pastTime).format('YYYY-MM-DD HH:mm:ss')
}

/**
 * 按权重随机生成状态值
 * @param weights 权重数组，如 [0.7, 0.2, 0.1] 表示 70%概率返回0，20%概率返回1，10%概率返回2
 * @returns 状态索引 (0, 1, 2...)
 */
export function randomStatus(weights: number[]): number {
  const random = Math.random()
  let sum = 0
  for (let i = 0; i < weights.length; i++) {
    sum += weights[i]
    if (random <= sum) {
      return i
    }
  }
  return weights.length - 1
}

/**
 * 生成中文昵称
 */
export function generateNickname(): string {
  const prefixes = ['仙道', '逍遥', '玄天', '紫霄', '青云', '天罡', '北冥', '太虚', '混元', '无极']
  const suffixes = ['真人', '散仙', '道长', '居士', '子', '公', '仙子', '道友', '真君', '上仙']
  const prefix = faker.helpers.arrayElement(prefixes)
  const middle = faker.person.lastName()
  const suffix = faker.helpers.arrayElement(suffixes)
  return prefix + middle + suffix
}

/**
 * 生成邀请码
 * @param userId 用户ID
 */
export function generateInviteCode(userId: number): string {
  return `INV${userId}`
}

/**
 * 生成支付宝账号 (使用手机号或邮箱)
 */
export function generateAlipayAccount(): string {
  const useEmail = faker.datatype.boolean()
  if (useEmail) {
    return faker.internet.email()
  } else {
    return generateMobile()
  }
}

/**
 * 生成QQ号
 */
export function generateQQ(): string {
  return faker.string.numeric(9)
}

/**
 * 生成微信号
 */
export function generateWechat(): string {
  return 'wx_' + faker.string.alphanumeric(12)
}

/**
 * 生成金额 (元宝数量)
 * @param min 最小值
 * @param max 最大值
 */
export function generateAmount(min: number = 10, max: number = 50000): number {
  return faker.number.int({ min, max })
}

/**
 * 生成道具数量
 * @param min 最小值
 * @param max 最大值
 */
export function generatePropNum(min: number = 1, max: number = 10000): number {
  return faker.number.int({ min, max })
}

/**
 * 生成等级
 * @param max 最大等级
 */
export function generateLevel(max: number = 100): number {
  return faker.number.int({ min: 1, max })
}

/**
 * 生成IP地址
 */
export function generateIP(): string {
  return faker.internet.ipv4()
}

/**
 * 生成设备ID
 */
export function generateDeviceId(): string {
  return faker.string.uuid()
}

/**
 * 生成App版本号
 */
export function generateAppVersion(): string {
  const major = faker.number.int({ min: 1, max: 3 })
  const minor = faker.number.int({ min: 0, max: 20 })
  const patch = faker.number.int({ min: 0, max: 99 })
  return `${major}.${minor}.${patch}`
}

/**
 * 生成随机布尔值
 * @param trueWeight 返回true的概率 (0-1之间)
 */
export function randomBoolean(trueWeight: number = 0.5): boolean {
  return Math.random() < trueWeight
}

/**
 * 从数组中随机选择一个元素
 */
export function randomPick<T>(arr: T[]): T {
  return faker.helpers.arrayElement(arr)
}

/**
 * 从数组中随机选择多个元素
 */
export function randomPickMulti<T>(arr: T[], count: number): T[] {
  return faker.helpers.arrayElements(arr, count)
}

/**
 * 生成星级评分 (1-5星)
 */
export function generateStarRating(): number {
  return faker.number.int({ min: 1, max: 5 })
}

/**
 * 生成在线状态 (0离线，1在线)
 */
export function generateOnlineStatus(): string {
  return randomStatus([0.6, 0.4]).toString()
}

/**
 * 生成随机真实姓名
 */
export function generateRealName(): string {
  return faker.person.fullName()
}

/**
 * 生成随机头像URL
 */
export function generateAvatar(): string {
  return faker.image.avatar()
}

/**
 * 生成随机省份
 */
export function generateProvince(): string {
  const provinces = ['北京', '上海', '广东', '浙江', '江苏', '四川', '湖北', '湖南', '河南', '山东']
  return randomPick(provinces)
}

/**
 * 生成随机城市
 */
export function generateCity(): string {
  const cities = ['北京', '上海', '广州', '深圳', '杭州', '南京', '成都', '武汉', '长沙', '郑州']
  return randomPick(cities)
}
