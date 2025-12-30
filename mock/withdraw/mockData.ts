import { faker } from '@faker-js/faker/locale/zh_CN'

// 提现配置数据 (5档)
export const withdrawConfigList = [
  { id: 1, title: '低档提现', price: 10, yb_sum: 1000 },
  { id: 2, title: '中档提现', price: 50, yb_sum: 5000 },
  { id: 3, title: '高档提现', price: 100, yb_sum: 10000 },
  { id: 4, title: '超高档提现', price: 500, yb_sum: 50000 },
  { id: 5, title: '顶级提现', price: 1000, yb_sum: 100000 }
]

// 手续费配置数据 (5档)
export const withdrawFeeList = [
  { id: 1, title: '10-100元宝', cheques: '2' }, // 2%
  { id: 2, title: '100-1000元宝', cheques: '1.5' },
  { id: 3, title: '1000-10000元宝', cheques: '1' },
  { id: 4, title: '10000-50000元宝', cheques: '0.5' },
  { id: 5, title: '50000以上', cheques: '0.3' }
]

// 提现开关配置
export const withdrawControl = {
  enable: true, // 是否启用提现
  minAmount: 10, // 最小提现金额
  maxAmount: 10000, // 最大提现金额
  dailyLimit: 3, // 每日提现次数限制
  needReal: true, // 是否需要实名
  needBind: true, // 是否需要绑定支付宝
  autoAudit: false, // 是否自动审核
  auditAmount: 1000 // 自动审核金额阈值
}
