import { useAdConfig } from '@/store/modules/adConfig'

const adConfig = useAdConfig()
console.log(adConfig.getAdChannel)
// 列表内容
const ad: CrudType = {
  menu: true,
  addBtn: false,
  editBtn: false,
  column: [
    {
      label: 'ID',
      prop: 'id'
    },
    {
      label: 'adpid',
      prop: 'app_id',
      search: true
    },
    {
      label: '广告类型',
      prop: 'type',
      render: ({ row }) => {
        return adConfig.getAdType.filter((i) => row.type === i.type)[0].title
      }
    },
    {
      label: '渠道',
      prop: 'channel',
      render: ({ row }) => {
        return adConfig.getAdChannel.filter((i) => row.channel === i.type)[0].title
      }
    },
    {
      label: 'secret',
      prop: 'secret',
      search: true
    },
    {
      label: '添加时间',
      prop: 'createdAt'
    }
  ]
}
// 短信日志
const sms: CrudType = {
  menu: false,
  header: false,
  column: [
    {
      label: 'ID',
      prop: 'id'
    },
    {
      label: '手机号',
      prop: 'mobile',
      search: true
    },
    {
      label: '来源',
      prop: 'source',
      // search: true,
      // type: 'select',
      props: {
        label: 'label',
        value: 'value'
      },
      dicData: [
        {
          value: '1',
          label: '注册'
        },
        {
          value: '2',
          label: '重置密码'
        },
        {
          value: '3',
          label: '商人登录'
        }
      ]
    },
    {
      label: '有效性',
      prop: 'status',
      props: {
        label: 'label',
        value: 'value'
      },
      dicData: [
        {
          value: 0,
          label: '无效'
        },
        {
          value: 1,
          label: '有效'
        }
      ]
    },
    {
      label: '发送时间',
      prop: 'createdAt'
    }
  ]
}
// 仙树等级
const treeLevel: CrudType = {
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
      label: '等级',
      prop: 'tree_level'
    },
    {
      label: '升级所得元宝',
      prop: 'yb_sum',
      cell: true,
      rules: [{ required: true, message: '请输入升级所得元宝', trigger: 'blur' }]
    },
    {
      label: '砍树所得晶石',
      prop: 'spar_sum',
      cell: true,
      rules: [{ required: true, message: '请输入砍树所得晶石', trigger: 'blur' }]
    },
    {
      label: '特殊奖励概率',
      prop: 'bonus_odds',
      cell: true,
      rules: [{ required: true, message: '请输入特殊奖励概率', trigger: 'blur' }]
    }
  ]
}
const settingCrud = {
  ad,
  sms,
  treeLevel
}
export default settingCrud
