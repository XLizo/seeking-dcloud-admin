interface BigDataRes {
  userCount: string //全网注册用户数
  userCountValid: string //全网有效注册用户数
  userRatSum: string // 全网鼠宝数量
  propSum: {
    //道具数量
    [key: string]: string
  }
  condition?: {
    // 配置信息
    propName: {
      [key: string]: string
    }
  }
}
interface ReqAddNoticeType {
  show: string
  state: number
  content: string
}
