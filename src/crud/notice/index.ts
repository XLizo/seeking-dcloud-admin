const list: CrudType = {
  menu: true,
  header: false,
  delBtn: false,
  editBtn: false,
  column: [
    {
      label: 'id',
      prop: 'id',
      width: 100,
      align: 'center'
    },
    {
      label: '标题',
      prop: 'title'
    },
    {
      label: '类型',
      prop: 'type',
      type: 'select',
      props: {
        label: 'label',
        value: 'value'
      },
      dicData: [
        {
          value: 'group',
          label: '群发'
        },
        {
          value: 'refer',
          label: '特定用户'
        }
      ]
    },
    {
      label: '内容',
      prop: 'message'
    },
    {
      label: '用户id',
      prop: 'userids'
    },
    {
      label: '是否有效',
      prop: 'state',
      props: {
        label: 'label',
        value: 'value'
      },
      dicData: [
        {
          value: '1',
          label: '是'
        },
        {
          value: '0',
          label: '否'
        }
      ]
    },
    {
      label: '创建时间',
      prop: 'createdAt'
    }
  ]
}
export const noticeCrud = {
  list
}
