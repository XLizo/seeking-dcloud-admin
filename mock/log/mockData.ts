import { faker } from '@faker-js/faker/locale/zh_CN'
import {
  generateUserId,
  generateOrderId,
  generateTimestamp,
  randomStatus,
  PROP_IDS,
  SCENE_MAP
} from '../_utils/dataGenerator'

// 资金日志列表 (200条)
export const fundLogList = Array.from({ length: 200 }, (_, i) => {
  const propId = faker.helpers.arrayElement(Object.keys(PROP_IDS))
  const scene = faker.helpers.arrayElement(Object.keys(SCENE_MAP))
  const operateType = randomStatus([0.6, 0.3, 0.1]) // 0增加，1减少，2清零
  const changeNum = faker.number.int({ min: 1, max: 10000 })
  const beforeNum = faker.number.int({ min: 0, max: 50000 })
  const afterNum = operateType === 0 ? beforeNum + changeNum : operateType === 1 ? Math.max(0, beforeNum - changeNum) : 0

  return {
    id: i + 1,
    userId: generateUserId().toString(),
    propId,
    propName: PROP_IDS[propId],
    scene,
    sceneName: SCENE_MAP[scene],
    operateType,
    operateTypeName: operateType === 0 ? '增加' : operateType === 1 ? '减少' : '清零',
    changeNum,
    beforeNum,
    afterNum,
    orderId: generateOrderId(scene),
    otherId: '',
    remark: '',
    createdAt: generateTimestamp(30)
  }
})

// 资金配置数据 (场景、操作类型、道具名称枚举)
export const fundCondition = {
  scene: SCENE_MAP,
  operateType: {
    0: '增加',
    1: '减少',
    2: '清零'
  },
  propName: PROP_IDS
}
