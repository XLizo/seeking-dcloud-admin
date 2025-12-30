interface tableProps<LT> {
  data: Array<LT>
}
// 接收数据
interface resDataType {
  list: Array<Object>
  currentPage: number
  pageSize: number
  total: number
}
// 封装数据
interface dataType {
  list?: Array<Object>
  page: PageType
}
