const fund: CrudType = {
  menu: false,
  header: false,
  column: [
    {
      label: 'ID',
      prop: 'id'
    },
    {
      label: '用户ID',
      prop: 'userId',
      search: true,
      searchRules: [
        {
          required: true,
          message: '请输入用户ID',
          trigger: 'blur'
        }
      ]
    },
    {
      label: '关联id',
      prop: 'otherId',
      search: true
    },
    {
      label: '场景',
      prop: 'scene',
      search: true
    },
    {
      label: '方向',
      prop: 'operateType'
    },
    {
      label: '物品信息',
      prop: 'remark'
    },
    {
      label: '物品',
      prop: 'propId'
    },
    {
      label: '变化库存',
      prop: 'amount'
    },
    {
      label: '附加信息',
      prop: 'meta'
    },
    {
      label: '创建时间',
      prop: 'createTime'
    }
  ]
}

const cheat: CrudType = {
  selection: true,
  addBtn: false,
  delBtn: true,
  header: true,
  column: [
    {
      label: '用户ID',
      prop: 'userId'
    },
    {
      label: '请求地址',
      prop: 'path'
    },
    {
      label: 'IP',
      prop: 'ip'
    },
    {
      label: '原因',
      prop: 'reason'
    },
    {
      label: '创建时间',
      prop: 'createdAt'
    }
  ]
}

const ban: CrudType = {
  menu: false,
  header: false,
  column: [
    {
      label: '用户ID',
      prop: 'userId'
    },
    {
      label: '手机号',
      prop: 'mobile'
    },
    {
      label: '创建时间',
      prop: 'createdAt'
    }
  ]
}
export const logCrud = {
  fund,
  cheat,
  ban
}
