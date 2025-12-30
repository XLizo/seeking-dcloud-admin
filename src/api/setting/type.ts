interface LandEnterSetType {
  beginH: string // 开始时间
  endH: string // 结束时间
}
interface SignTimeSetType {
  sort: number
  beginH: string
  endH: string
}
interface CutTreeType {
  timeInterval: number
  vipTimeInterval: number
  adTimeInterval: number
}
interface CheatType {
  appVersion: string
  cocosabbr: string
  cheatOpen?: Boolean
}
interface ReSmsConfigType {
  key: string
  user_name: string
  api_key: string
  api_url: string
  access_key: string
  access_secret: string
  sign_name: string
  template_code: string
}
