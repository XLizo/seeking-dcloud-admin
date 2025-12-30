import { faker } from '@faker-js/faker/locale/zh_CN'
import { generateTimestamp, PROP_IDS, generateNickname, USER_IDS } from '../_utils/dataGenerator'

// 设置固定种子确保数据一致性
faker.seed(12345)

// 首页大数据统计
export const homeIndexData = {
  userCount: '12580', // 全网注册用户数
  userCountValid: '8960', // 有效用户数
  userRatSum: '45000', // 神驹令总数
  propSum: {
    100000: '1250000', // 元宝总数
    100047: '89000', // 灵石总数
    100055: '45000', // 神驹令总数
    100056: '32000', // 仙玉总数
    100057: '156000', // 灵气总数
    100058: '98000', // 功德总数
    100059: '67000', // 贡献总数
    100060: '43000' // 声望总数
  },
  condition: {
    propName: PROP_IDS
  }
}

// 生成排行榜数据
function generateRankingData(count: number = 10) {
  return Array.from({ length: count }, (_, i) => ({
    user_id: faker.helpers.arrayElement(USER_IDS),
    name: generateNickname(),
    count: faker.number.int({ min: 10, max: 500 - i * 20 }) // 递减排序
  }))
}

// 首页新版统计数据
export const homeNewIndexData = {
  // 神驹令总数
  Jackpot: '45678',

  // 用户注册数据
  user: {
    today_user_register: 156,
    yesterday_user_register: 142,
    total_user_register: 12580,
    user_data: [4850, 5120, 4650, 5380, 5210, 5640, 5320] // 7天注册趋势
  },

  // 实名认证数据
  auth: {
    today_auth: 98,
    yesterday_auth: 112,
    total_auth: 8960,
    user_data: [3420, 3680, 3290, 3850, 3720, 4020, 3890] // 7天实名趋势
  },

  // 作弊用户数据
  cheat: {
    total_cheat: 235,
    today_user_cheat: 8,
    yesterday_user_cheat: 12
  },

  // 团队排行榜数据
  Relation: {
    // 昨日直推排行
    yesterdayRanking: generateRankingData(10),
    // 昨日间推排行
    yesterdayRanking_jian: generateRankingData(10),
    // 总直推排行
    totalRanking: generateRankingData(10),
    // 总间推排行
    totalRanking_jian: generateRankingData(10),
    // 今日直推排行
    todayRanking: generateRankingData(10),
    // 今日间推排行
    todayRanking_jian: generateRankingData(10)
  },

  // 广告日志数据
  adverLog: {
    yesterday_adverLog: 10100,
    total_adverLog: 10000,
    today_adverLog: 10800,
    error_adver: 850,
    success_adver: 9850,
    final_adver: 9320
  },

  // 道具总数数据
  prop: [
    { id: '100000', name: '元宝', num: 1250000 },
    { id: '105040', name: '灵纹石', num: 89450 },
    { id: '100047', name: '玄冰铁', num: 67820 },
    { id: '100055', name: '五灵石', num: 45680 },
    { id: '105022', name: '龙鳞玉', num: 38920 },
    { id: '105016', name: '紫灵晶', num: 52340 },
    { id: '105029', name: '赤炎晶', num: 41560 },
    { id: '100007', name: '灵叶', num: 73280 },
    { id: '100049', name: '金莲', num: 29870 },
    { id: '100016', name: '灵册', num: 36450 }
  ],

  // 道具收入数据（今日和昨日的变化）
  income: [
    { today_income: 12800, yesterday_income: 11200 }, // 元宝
    { today_income: 980, yesterday_income: 856 }, // 灵纹石
    { today_income: 756, yesterday_income: 823 }, // 玄冰铁
    { today_income: 534, yesterday_income: 492 }, // 五灵石
    { today_income: 421, yesterday_income: 398 }, // 龙鳞玉
    { today_income: 598, yesterday_income: 612 }, // 紫灵晶
    { today_income: 476, yesterday_income: 445 }, // 赤炎晶
    { today_income: 823, yesterday_income: 789 }, // 灵叶
    { today_income: 334, yesterday_income: 367 }, // 金莲
    { today_income: 412, yesterday_income: 398 } // 灵册
  ],

  // 用户等级分布数据
  level: [
    { user_count: 4850 },
    { user_count: 5120 },
    { user_count: 4650 },
    { user_count: 5380 },
    { user_count: 5210 },
    { user_count: 5640 },
    { user_count: 5320 },
    { user_count: 4980 },
    { user_count: 5450 },
    { user_count: 4720 },
    { user_count: 5280 }
  ],

  // 登录数据
  login: {
    today_user_login: 6580,
    yesterday_user_login: 6234
  }
}

// 公告列表数据 (20条)
export const noticeList = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  content: faker.helpers.arrayElement([
    '欢迎来到仙侠世界，一起修仙，共创辉煌！',
    '系统将于今晚23:00-24:00进行维护升级，请提前做好准备。',
    '新版本上线：全新福地玩法，更多奖励等你来拿！',
    '限时活动：充值元宝送神驹令，数量有限，先到先得！',
    '温馨提示：请勿使用外挂，一经发现永久封号处理。',
    '恭喜玩家【逍遥真人】成功渡劫，突破至元婴期！',
    '系统通知：镖局活动即将开启，敬请期待。',
    '更新公告：优化仙树系统，修复部分已知问题。',
    '活动预告：周末双倍经验活动，不容错过！',
    '安全提醒：请妥善保管账号密码，勿泄露给他人。'
  ]),
  read: faker.number.int({ min: 500, max: 5000 }), // 阅读数
  state: faker.helpers.arrayElement([0, 1]), // 0草稿 1已发布
  show: faker.helpers.arrayElement(['0', '1']), // 0不展示 1展示
  createdAt: generateTimestamp(30),
  updatedAt: generateTimestamp(15)
}))

// 公告详情 (用于添加公告后的返回)
export function createNoticeDetail(content: string, state: number, show: string) {
  return {
    id: faker.number.int({ min: 100, max: 999 }),
    content,
    read: 0,
    state,
    show,
    createdAt: generateTimestamp(0), // 当前时间
    updatedAt: generateTimestamp(0)
  }
}
