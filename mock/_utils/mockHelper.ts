/**
 * 分页处理函数
 * @param dataList 原始数据列表
 * @param page 当前页码
 * @param pageSize 每页条数
 */
export function paginate(dataList: any[], page: number = 1, pageSize: number = 10) {
  const start = (page - 1) * pageSize
  const end = start + pageSize

  return {
    list: dataList.slice(start, end),
    total: dataList.length,
    currentPage: page,
    pageSize
  }
}

/**
 * 根据查询条件筛选数据
 * @param dataList 原始数据列表
 * @param query 查询对象
 */
export function filterByQuery(dataList: any[], query: Record<string, any>): any[] {
  if (!query || Object.keys(query).length === 0) {
    return dataList
  }

  return dataList.filter((item) => {
    return Object.keys(query).every((key) => {
      const queryValue = query[key]

      // 跳过分页参数和空值
      if (
        key === 'page' ||
        key === 'pageSize' ||
        key === 'currentPage' ||
        queryValue === '' ||
        queryValue === null ||
        queryValue === undefined
      ) {
        return true
      }

      const itemValue = item[key]

      // 如果item中不存在该字段，返回false
      if (itemValue === undefined) {
        return true // 不严格匹配，允许缺失字段
      }

      // 字符串类型使用模糊匹配
      if (typeof itemValue === 'string' && typeof queryValue === 'string') {
        return itemValue.toLowerCase().includes(queryValue.toLowerCase())
      }

      // 数字类型使用精确匹配
      if (typeof itemValue === 'number' || typeof queryValue === 'number') {
        return itemValue.toString() === queryValue.toString()
      }

      // 其他类型使用严格相等
      return itemValue === queryValue
    })
  })
}

/**
 * 根据字段排序
 * @param dataList 原始数据列表
 * @param field 排序字段
 * @param order 排序方向 ('asc' 或 'desc')
 */
export function sortByField(
  dataList: any[],
  field: string,
  order: 'asc' | 'desc' = 'desc'
): any[] {
  const sortedData = [...dataList]

  sortedData.sort((a, b) => {
    const aValue = a[field]
    const bValue = b[field]

    if (aValue === undefined || bValue === undefined) {
      return 0
    }

    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return order === 'asc' ? aValue - bValue : bValue - aValue
    }

    if (typeof aValue === 'string' && typeof bValue === 'string') {
      return order === 'asc'
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue)
    }

    return 0
  })

  return sortedData
}

/**
 * 组合筛选和分页
 * @param dataList 原始数据列表
 * @param query 查询对象（包含分页参数）
 */
export function filterAndPaginate(dataList: any[], query: Record<string, any>) {
  const { page = 1, pageSize = 10, ...filterQuery } = query

  // 先筛选
  const filteredData = filterByQuery(dataList, filterQuery)

  // 再分页
  return paginate(filteredData, Number(page), Number(pageSize))
}

/**
 * 根据ID查找单条数据
 * @param dataList 数据列表
 * @param id ID值
 * @param idField ID字段名，默认为'id'
 */
export function findById(dataList: any[], id: any, idField: string = 'id'): any | null {
  return dataList.find((item) => item[idField]?.toString() === id?.toString()) || null
}

/**
 * 模拟延迟
 * @param ms 延迟毫秒数
 */
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/**
 * 深拷贝数据（避免修改原始数据）
 */
export function deepClone<T>(data: T): T {
  return JSON.parse(JSON.stringify(data))
}
