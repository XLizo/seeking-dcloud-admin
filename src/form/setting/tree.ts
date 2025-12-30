const CutTreeForm: FormType = {
  labelWidth: '200',
  column: [
    {
      label: '普通用户砍树间隔',
      prop: 'timeInterval',
      type: 'number'
    },
    {
      label: '月卡用户砍树间隔',
      prop: 'vipTimeInterval',
      type: 'number'
    },
    {
      label: '广告后砍树倒计时',
      prop: 'adTimeInterval',
      type: 'number'
    }
  ]
}
export default CutTreeForm
