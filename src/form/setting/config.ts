const sms: FormType = {
  labelWidth: '150',
  column: [
    {
      label: '是否开启',
      prop: 'is_debug',
      type: 'switch'
    }
  ]
}
const settingConfigForm = {
  sms
}
export default settingConfigForm
