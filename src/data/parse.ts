// 约束字段
// interface ConfigFormType {
//   id: number
//   [key: string]: any
// }
// id有用的字段
const canUseKey = ['culture', 'case', 'pet', 'evolution_list', 'card', 'item_list']
const parseConfigData = (data, type) => {
  const splitNum = (obj) => {
    // 转数组
    const _obj = Object.entries(obj)
    const res = {}
    // 重复表单个数
    let count = 0
    // 重复数据
    const formData: Array<any> = []
    _obj.forEach((item) => {
      const [label, value] = item
      // 类型缩小
      if (typeof value === 'string' && /:/.test(value)) {
        // 提取重复表单字段
        res['formName'] = label
        // 放入新数据, 并删除旧数据
        formData.push(value.split(':'))
        // TODO 待测试
        // delete res[label]
      } else {
        // 非重复字段直接写入
        res[label] = value
      }
      if (/\d$/.test(label)) {
        count++
      }
    })
    // 重复时
    if (count >= 2) {
      res['formNum'] = count
      // 重复表单数据写入
      res['formItem'] = [...formData]
    }
    count = 0
    return res
  }
  // const res = {}
  // 区分可用数组, 可用对象
  if (canUseKey.includes(type)) {
    const _res = {}
    Object.entries(data[type]).forEach((item) => {
      _res[item[0]] = splitNum(item[1])
    })
    return _res
  } else {
    const _res: Array<any> = []
    Object.entries(data[type]).forEach((item) => {
      return _res.push(splitNum(item[1]))
    })
    return _res
  }
}

export default parseConfigData
/* {
  id: 1,
  formName: 'fruit_id',
  player_level: 3,
  formNum: 4,
  fruit_id: [
    [ '108001', '3' ],
    [ '109001', '3' ],
    [ '103001', '3' ],
    [ '103005', '3' ]
  ]
} */
