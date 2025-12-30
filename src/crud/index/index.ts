const noticeCrud: CrudType = {
  menu: false,
  header: false,
  column: [
    {
      label: '公告内容',
      prop: 'content',
      width: 200
    },
    {
      label: '阅览次数',
      prop: 'read',
      width: 200
    },
    {
      label: '公告状态',
      prop: 'state'
    },
    {
      label: '公告类型',
      prop: 'show'
    },
    {
      label: '创建时间',
      prop: 'createdAt'
    }
  ]
}
const IndexCrud = {
  noticeCrud
}
export default IndexCrud
