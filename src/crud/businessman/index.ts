// "traderNickname" 商人昵称
// "star" 商人点赞数
// "qq" QQ
// "wx" 微信
// "mobile" 手机号
// "online" 状态：0隐身1在线
// "bindState" 验证器绑定状态 0未绑定1已绑定
const bLIst: CrudType = {
  menu: false,
  header: false,
  column: [
    {
      label: 'ID',
      prop: 'id'
    },
    {
      label: '用户ID',
      prop: 'userId'
    },
    {
      label: '商人昵称',
      prop: 'traderNickname'
    },
    {
      label: 'QQ',
      prop: 'qq'
    },
    {
      label: '微信',
      prop: 'wx'
    },
    {
      label: '手机号',
      prop: 'mobile'
    },
    {
      label: '点赞数',
      prop: 'star'
    },
    {
      label: '状态',
      prop: 'online'
    },
    {
      label: '绑定状态',
      prop: 'bindState'
    },
    {
      label: '最后登录时间',
      prop: 'lastLoginTime'
    },
    {
      label: '推荐人ID',
      prop: 'inviteUserId'
    },
    {
      label: '等级',
      prop: 'traderLevel'
    },
    {
      label: '创建时间',
      prop: 'createdAt'
    }
  ]
}
const bApplyList: CrudType = {
  header: false,
  delBtn: false,
  editBtn: false,
  column: [
    {
      label: 'ID',
      prop: 'id'
    },
    {
      label: '用户ID',
      prop: 'userId'
    },
    {
      label: '等级',
      prop: 'traderLevel'
    },
    {
      label: '邀请人ID',
      prop: 'inviteUserId'
    },
    {
      label: '申请状态',
      prop: 'state'
    },
    {
      label: '申请时间',
      prop: 'createdAt'
    }
  ]
}
const businessmanCrud = {
  bLIst,
  bApplyList
}
export default businessmanCrud
