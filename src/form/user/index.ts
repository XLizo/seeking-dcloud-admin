// 用户道具设置
const userPropForm: FormType = {
  column: [
    {
      label: '道具',
      prop: 'propId',
      type: 'select'
    },
    {
      label: '用户ID',
      prop: 'userId',
      type: 'input'
    },
    {
      label: '道具数量',
      prop: 'propNum',
      type: 'number'
    }
  ]
}
// 上级查询
const upRelationForm: FormType = {
  column: [
    {
      label: '用户ID',
      prop: 'userId',
      type: 'input'
    }
  ]
}
// 用户行为表单
const userActionForm: FormType = {
  submitText: '搜索',
  column: [
    {
      label: '用户ID',
      prop: 'userId',
      type: 'input'
    },
    {
      label: '开始时间',
      prop: 'beginTime',
      type: 'datetime',
      valueFormat: 'YYYY-MM-DD HH:mm:ss'
    },
    {
      label: '结束时间',
      prop: 'endTime',
      type: 'datetime',
      valueFormat: 'YYYY-MM-DD HH:mm:ss'
    }
  ]
}
// 设置支付宝信息
const aplipayForm: FormType = {
  column: [
    {
      label: '支付宝账号',
      prop: 'value',
      type: 'input'
    }
  ]
}
const userForm = {
  userPropForm,
  upRelationForm,
  userActionForm,
  aplipayForm
}
export default userForm
