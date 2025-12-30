interface CrudType {
  selection?: Boolean // 是否多选
  simplePage?: Boolean // 隐藏分页
  menu?: Boolean // 隐藏操作
  header?: Boolean // 隐藏头部
  column: Array<crudColumnType>
  expand?: boolean // 是否展开
  rowKey?: string // 唯一标识
  addBtn?: boolean // 添加按钮
  delBtn?: boolean
  editBtn?: boolean
  data?: Array<any>
}
type crudColumnType = {
  label: string
  prop: string
  search?: Boolean
  hidden?: Boolean
  searchRules?: Array<any>
  width?: number
  render?: Function
}
// 页码
interface PageType {
  pageSize: number
  currentPage: number
  total: number
}
// 发送给后台页码
interface PageDataType {
  pageSize: number
  page: number
}
