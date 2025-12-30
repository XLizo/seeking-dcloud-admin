type type = 'input' | 'number' | 'select' | 'datetime' | 'switch'
interface BaseForm {
  label: string
  prop: string
  type: type
  span?: number
  disabled?: Boolean
  min?: number
  valueFormat?: string
}
interface FormType {
  submitText?: string
  labelWidth?: string
  column: Array<BaseForm>
}
