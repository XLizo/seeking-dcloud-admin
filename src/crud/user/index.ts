const commonDate = [
  {
    label: '创建时间',
    prop: 'createdAt'
  },
  {
    label: '更新时间',
    prop: 'updatedAt'
  }
]
// 用户请求日志
const userActionLog: CrudType = {
  menu: false,
  header: false,
  rowKey: 'id',
  expand: true,
  column: [
    {
      label: 'ID',
      prop: 'id'
    },
    {
      label: '用户ID',
      prop: 'userId',
      search: true
    },
    {
      label: '请求路径',
      prop: 'path'
    },
    {
      label: '请求方法',
      prop: 'method'
    },
    {
      label: '请求IP',
      prop: 'ip'
    },
    {
      label: '请求参数',
      prop: 'requestParams'
    },
    // {
    //   label: '响应数据',
    //   prop: 'responseData'
    // },
    ...commonDate
  ]
}
// 坊市
const household: CrudType = {
  menu: false,
  header: false,
  column: [
    {
      label: 'ID',
      prop: 'orderId'
    },
    // {
    //   label: '用户ID',
    //   prop: 'userId'
    // },
    {
      label: '购买商品ID',
      prop: 'goodsId'
    },
    {
      label: '购买商品数量',
      prop: 'goodsNum'
    },
    {
      label: '购买道具',
      prop: 'propId'
    },
    {
      label: '购买道具数量',
      prop: 'propNum'
    },
    ...commonDate
  ]
}
// 砍树
const cutATree: CrudType = {
  menu: false,
  header: false,
  column: [
    {
      label: 'ID',
      prop: 'orderId'
    },
    {
      label: '砍树倒计时',
      prop: 'endTimestamp'
    },
    {
      label: '奖励领取状态',
      prop: 'rewardState'
    },
    {
      label: '领取时间',
      prop: 'createdAt'
    },
    {
      label: '更新时间',
      prop: 'updatedAt'
    }
  ]
}
// 签到
const signIn: CrudType = {
  menu: false,
  header: false,
  column: [
    {
      label: 'ID',
      prop: 'orderId'
    },
    {
      label: '用户ID',
      prop: 'userId'
    },
    {
      label: '签到序号',
      prop: 'signSort'
    },
    {
      label: '奖励领取状态',
      prop: 'rewardState'
    },
    {
      label: '领取时间',
      prop: 'rewardTime'
    },
    {
      label: '创建时间',
      prop: 'createdAt'
    },
    {
      label: '更新时间',
      prop: 'updatedAt'
    }
  ]
}
// 集市
const market: CrudType = {
  menu: false,
  header: false,
  column: [
    {
      label: '订单ID',
      prop: 'orderId'
    },
    {
      label: '购买道具',
      prop: 'propId'
    },
    {
      label: '购买道具数量',
      prop: 'propNum'
    },
    {
      label: '出售用户ID',
      prop: 'pickUid'
    },
    {
      label: '均价',
      prop: 'unitPrice'
    },
    {
      label: '订单价格',
      prop: 'orderPrice'
    },
    {
      label: '订单状态',
      prop: 'orderState'
    },
    {
      label: '创建时间',
      prop: 'createdAt'
    },
    {
      label: '更新时间',
      prop: 'updatedAt'
    }
  ]
}
// 转增
const increase: CrudType = {
  menu: false,
  header: false,
  column: [
    {
      label: '订单ID',
      prop: 'orderId'
    },
    {
      label: '转赠发起人ID',
      prop: 'userId'
    },
    {
      label: '转赠道具ID',
      prop: 'propId'
    },
    {
      label: '转赠道具数量',
      prop: 'propNum'
    },
    {
      label: '转赠接收人ID',
      prop: 'pickUid'
    },
    {
      label: '创建时间',
      prop: 'createdAt'
    },
    {
      label: '更新时间',
      prop: 'updatedAt'
    }
  ]
}
// 八卦炉
const gossip: CrudType = {
  menu: false,
  header: false,
  column: [
    {
      label: 'ID',
      prop: 'orderId'
    },
    {
      label: '分解道具ID',
      prop: 'propId'
    },
    {
      label: '分解道具数量',
      prop: 'propNum'
    },
    {
      label: '创建时间',
      prop: 'createdAt'
    },
    {
      label: '更新时间',
      prop: 'updatedAt'
    }
  ]
}
// 大千阁
const daqiange: CrudType = {
  menu: false,
  header: false,
  column: [
    {
      label: 'ID',
      prop: 'orderId'
    },
    {
      label: '合成道具ID',
      prop: 'propId'
    },
    {
      label: '合成道具数量',
      prop: 'propNum'
    },
    {
      label: '合成数量',
      prop: 'composeNum'
    },
    {
      label: '创建时间',
      prop: 'createdAt'
    },
    {
      label: '更新时间',
      prop: 'updatedAt'
    }
  ]
}
// 福地
const blessing: CrudType = {
  menu: false,
  header: false,
  rowKey: 'orderId',
  expand: true,
  column: [
    {
      label: 'ID',
      prop: 'orderId'
    },
    {
      label: '用户ID',
      prop: 'userId'
    },
    {
      label: '福地主人ID',
      prop: 'ownerId'
    },
    {
      label: '掠夺者ID',
      prop: 'intruderId'
    },
    {
      label: '胜利者ID',
      prop: 'winnerId'
    },
    {
      label: '主人采集老鼠数量',
      prop: 'ownerRat'
    },
    {
      label: '掠夺者老鼠数量',
      prop: 'intruderRat'
    },
    // {
    //   label: '福地奖池道具信息',
    //   prop: 'jackpotProp'
    // },
    {
      label: '福地奖池权重',
      prop: 'jackpotWeight'
    },
    {
      label: '主人空闲老鼠数量',
      prop: 'ratQty'
    },
    {
      label: '订单状态',
      prop: 'orderState'
    },
    {
      label: '创建时间',
      prop: 'createdAt'
    },
    {
      label: '更新时间',
      prop: 'updatedAt'
    }
  ]
}
// 乾坤阵
const lord: CrudType = {
  menu: false,
  header: false,
  column: [
    {
      label: 'ID',
      prop: 'orderId'
    },
    {
      label: '用户ID',
      prop: 'userId'
    },
    {
      label: '乾坤镇主人ID',
      prop: 'userId'
    },
    {
      label: '乾坤阵徒弟ID',
      prop: 'memberUid'
    },
    {
      label: '试炼之地ID',
      prop: 'battleId'
    },
    {
      label: '掉落道具ID',
      prop: 'propId'
    },
    {
      label: '掉落道具数量',
      prop: 'propNum'
    },
    {
      label: '创建时间',
      prop: 'createdAt'
    },
    {
      label: '更新时间',
      prop: 'updatedAt'
    }
  ]
}
// 试炼
const trial: CrudType = {
  menu: false,
  header: false,
  column: [
    {
      label: 'ID',
      prop: 'orderId'
    },
    {
      label: '用户ID',
      prop: 'userId'
    },
    {
      label: '装备部位',
      prop: 'equipType'
    },
    {
      label: '装备等级',
      prop: 'equipLevel'
    },
    {
      label: '试炼获得的道具',
      prop: 'propId'
    },
    {
      label: '试炼怪兽id',
      prop: 'battleId'
    },
    {
      label: '掉入乾坤袋的道具数量',
      prop: 'toMy'
    },
    {
      label: '掉入福地的道具数量',
      prop: 'toLand'
    },
    {
      label: '试炼状态',
      prop: 'rewardState'
    },
    {
      label: '试炼时间',
      prop: 'rewardTime'
    },
    {
      label: '创建时间',
      prop: 'createdAt'
    },
    {
      label: '更新时间',
      prop: 'updatedAt'
    }
  ]
}
// 提现
const withdraw: CrudType = {
  menu: false,
  header: false,
  column: [
    {
      label: 'ID',
      prop: 'orderId'
    },
    {
      label: '用户ID',
      prop: 'userId'
    },
    {
      label: '提现金额',
      prop: 'amount'
    },
    {
      label: '消耗的道具',
      prop: 'propId'
    },
    {
      label: '消耗的道具数量',
      prop: 'propNum'
    },
    {
      label: '订单状态',
      prop: 'orderState'
    },
    {
      label: '创建时间',
      prop: 'createdAt'
    }
  ]
}
// 日志
const userPropLog: CrudType = {
  header: false,
  menu: false,
  column: [
    {
      label: 'ID',
      prop: 'id'
    },
    {
      label: '道具',
      prop: 'propId'
    },
    {
      label: '关联ID',
      prop: 'otherId'
    },
    {
      label: '账户余额',
      prop: 'amount'
    },
    {
      label: '操作ID',
      prop: 'operateId'
    },
    {
      label: '操作(获得/消耗)',
      prop: 'operateType'
    },
    {
      label: '备注',
      prop: 'remark'
    },
    {
      label: '创建时间',
      prop: 'createTime'
    },
    {
      label: '创建IP',
      prop: 'createIp'
    },
    {
      label: '变动',
      prop: 'laterBalance'
    }
  ]
}
// 提现申请
const userWithdraw: CrudType = {
  menu: true,
  delBtn: false,
  editBtn: false,
  header: false,
  column: [
    {
      label: 'ID',
      prop: 'orderId'
    },
    {
      label: '用户ID',
      prop: 'userId'
    },
    {
      label: '用户姓名',
      prop: 'name'
    },
    {
      label: '提现金额',
      prop: 'amount'
    },
    {
      label: '支付宝账号',
      prop: 'alipayAccount'
    },
    {
      label: '提现数量',
      prop: 'propNum'
    },
    {
      label: '提现状态',
      type: 'select',
      search: true,
      props: {
        label: 'label',
        value: 'value'
      },
      dicData: [
        {
          label: '待审核',
          value: 0
        },
        {
          label: '通过',
          value: 1
        },
        {
          label: '拒绝',
          value: 2
        }
      ],
      prop: 'state'
    },
    {
      label: '创建时间',
      prop: 'createdAt'
    }
  ]
}
// 元宝统计
const userStatisticsLog: CrudType = {
  menu: false,
  delBtn: false,
  editBtn: false,
  header: false,
  column: [
    {
      label: '操作类型',
      prop: 'operateType'
    },
    {
      label: '数量',
      prop: 'num'
    }
  ]
}
// 用户列表
const userList = {
  menu: false,
  header: false,
  delBtn: false,
  editBtn: false,
  column: [
    {
      label: 'ID',
      prop: 'id'
    },
    {
      label: '用户ID',
      prop: 'userId',
      width: '100',
      search: true
    },
    {
      label: '昵称',
      prop: 'nickname'
    },
    {
      label: '头像',
      prop: 'avatar'
    },
    {
      label: '手机号',
      prop: 'mobile',
      width: '120',
      search: true
    },
    {
      label: '邀请人ID',
      prop: 'inviteCode',
      width: '100',
      search: true
    },
    {
      label: '邀请人加密ID',
      prop: 'inviteUserId',
      width: '120'
    },
    {
      label: '真实姓名',
      prop: 'realName',
      search: true
    },
    {
      label: '身份证号',
      prop: 'idCard',
      width: '180',
      search: true
    },
    {
      label: '支付宝账号',
      prop: 'alipayAccount',
      width: '120'
    },
    {
      label: '状态',
      prop: 'state',
      search: true,
      type: 'select',
      props: {
        label: 'label',
        value: 'value'
      },
      dicData: [
        {
          value: '0',
          label: '正常'
        },
        {
          value: '1',
          label: '封禁'
        }
      ]
    },
    {
      label: '短信状态',
      prop: 'is_sms',
      props: {
        label: 'label',
        value: 'value'
      },
      dicData: [
        {
          value: 1,
          label: '正常'
        },
        {
          value: 0,
          label: '限制'
        },
        {
          value: 2,
          label: '白名单'
        }
      ]
    },
    {
      label: '妖力',
      prop: 'power'
    },
    {
      label: '等级',
      prop: 'level'
    },
    {
      label: '经验',
      prop: 'exp'
    },
    {
      label: '龙驹数量',
      prop: 'rat'
    },
    {
      label: '新手任务是否完成',
      prop: 'newbie_task'
    },
    {
      label: '实名状态',
      prop: 'alipayValid'
    },
    {
      label: '实名时间',
      prop: 'validAt',
      width: '180'
    },
    {
      label: 'QQ',
      prop: 'qq'
    },
    {
      label: '微信',
      prop: 'wx'
    },
    {
      label: '上次登录时间',
      prop: 'lastLoginTime',
      width: '180'
    },
    {
      label: '创建时间',
      prop: 'createdAt',
      width: '180'
    }
  ]
}
// 白名单
const whiteList = {
  menu: true,
  editBtn: false,
  column: [
    {
      label: '用户ID',
      prop: 'userId'
    },
    {
      label: '试炼等级',
      prop: 'BattleLevel'
    }
  ]
}
const userCurd = {
  userList,
  whiteList,
  userStatisticsLog,
  userWithdraw,
  userActionLog,
  userPropLog,
  1001: household,
  1002: cutATree,
  1003: signIn,
  1004: market,
  1005: increase,
  1006: gossip,
  1007: daqiange,
  1008: blessing,
  1009: lord,
  1010: trial,
  1013: withdraw
}
export default userCurd
