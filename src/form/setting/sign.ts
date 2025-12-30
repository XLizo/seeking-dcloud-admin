const SignFrom: FormType = {
  column: [
    {
      label: '签到序号',
      prop: 'sort',
      type: 'input',
      disabled: true
    },
    {
      label: '开始时间',
      prop: 'beginH',
      type: 'number',
      min: 0
    },
    {
      label: '结束时间',
      prop: 'endH',
      type: 'number',
      min: 0
    }
  ]
}
export default SignFrom
