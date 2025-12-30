import { faker } from '@faker-js/faker/locale/zh_CN'
import { AD_CHANNELS, generateTimestamp, randomPick } from '../_utils/dataGenerator'

// 广告位列表 (10个)
export const adList = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  app_id: faker.string.alphanumeric(16),
  type: randomPick(['banner', 'interstitial', 'reward']),
  secret: faker.string.alphanumeric(32),
  channel: randomPick(AD_CHANNELS),
  createdAt: generateTimestamp(90),
  updatedAt: generateTimestamp(30)
}))

// 广告渠道类型
export const adChannelTypes = AD_CHANNELS.map((channel, index) => ({
  id: index + 1,
  name: channel,
  code: channel
}))

// 广告双倍时间配置
export const adDoubleTimeConfig = {
  timeInterval: 180 // 3分钟（180秒）
}
