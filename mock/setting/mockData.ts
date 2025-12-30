import { faker } from '@faker-js/faker/locale/zh_CN'
import { generateTimestamp, SMS_TYPES } from '../_utils/dataGenerator'

// 仙树等级配置 (30级)
export const treeLevelList = Array.from({ length: 30 }, (_, i) => {
  const level = i + 1
  return {
    id: level,
    level,
    needExp: level * 1000,
    reward: level * 100,
    time: level * 60
  }
})

// 奖金池配置 (5个)
export const poolList = Array.from({ length: 5 }, (_, i) => ({
  id: i + 1,
  name: `奖金池${i + 1}`,
  propId: '100000',
  propName: '元宝',
  amount: faker.number.int({ min: 10000, max: 100000 }),
  probability: faker.number.float({ min: 0.01, max: 0.1, precision: 0.01 }),
  createdAt: generateTimestamp(90)
}))

// 在线礼包配置 (10个)
export const giftList = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  duration: (i + 1) * 5, // 5分钟、10分钟、15分钟...
  propId: '100000',
  propName: '元宝',
  amount: (i + 1) * 100,
  createdAt: generateTimestamp(60)
}))

// 短信日志 (50条)
export const smsLogList = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  mobile: `13${faker.string.numeric(9)}`,
  type: faker.helpers.arrayElement(SMS_TYPES),
  code: faker.string.numeric(6),
  content: `您的验证码是${faker.string.numeric(6)}，5分钟内有效`,
  status: faker.helpers.arrayElement(['成功', '失败']),
  createdAt: generateTimestamp(7)
}))

// 系统配置
export const systemConfig = {
  // 福地设置
  landEnter: {
    beginH: '09:00',
    endH: '22:00'
  },
  // 签到时间段
  signTime: [
    { sort: 1, beginH: '08:00', endH: '12:00' },
    { sort: 2, beginH: '14:00', endH: '18:00' },
    { sort: 3, beginH: '19:00', endH: '23:00' }
  ],
  // 砍树倒计时
  cutTree: {
    timeInterval: 300, // 5分钟
    vipTimeInterval: 180, // VIP 3分钟
    adTimeInterval: 60 // 广告 1分钟
  },
  // 防作弊
  cheatFlag: {
    appVersion: '1.0.0',
    cocosabbr: 'v1.0',
    cheatOpen: true
  },
  // 短信配置
  smsConfig: {
    key: 'aliyun',
    user_name: '',
    api_key: '',
    api_url: 'https://dysmsapi.aliyuncs.com',
    access_key: '',
    access_secret: '',
    sign_name: '仙侠游戏',
    template_code: 'SMS_123456'
  },
  // 短信类型下拉
  smsType: SMS_TYPES.map((type, index) => ({
    id: index + 1,
    name: type,
    code: type
  }))
}
