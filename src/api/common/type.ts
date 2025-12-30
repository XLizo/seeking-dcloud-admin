type AppConfigType =
  | 'landEnterSet' // 福地时间
  | 'signTime' //签到
  | 'cutTree' // 砍树
  | 'cheatFlagSet' // 镖局
  | 'clearUserTokenTimestamp' // 清除用户token时间
// App配置
interface ReqAppConfigType {
  key: AppConfigType
}
