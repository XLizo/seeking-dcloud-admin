// 提现配置
const withdrawConfig: CrudType = {
  header: false,
  menuWidth: 250,
  cellBtn: true,
  delBtn: false,
  column: [
    {
      label: 'ID',
      prop: 'id'
    },
    {
      label: '标题',
      prop: 'title'
    },
    {
      label: '人民币(元)',
      prop: 'price',
      cell: true,
      rules: [{ required: true, message: '请输入人民币(元)', trigger: 'blur' }]
    },
    {
      label: '元宝数',
      prop: 'yb_sum',
      cell: true,
      rules: [{ required: true, message: '请输入元宝数', trigger: 'blur' }]
    }
  ]
}
// 手续费配置
const handleFee: CrudType = {
  header: false,
  cellBtn: true,
  delBtn: false,
  menuWidth: 250,
  column: [
    {
      label: 'ID',
      prop: 'id'
    },
    {
      label: '标题',
      prop: 'title'
    },
    {
      label: '手续费(单位%)',
      prop: 'cheques',
      type: 'number',
      cell: true,
      rules: [{ required: true, message: '请输入手续费', trigger: 'blur' }]
    }
  ]
}
export const withdrawCrud = {
  withdrawConfig,
  handleFee
}
