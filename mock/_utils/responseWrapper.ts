import { SUCCESS_CODE } from '@/constants'

/**
 * 成功响应封装
 * @param data 响应数据
 * @param message 响应消息
 */
export function successResponse(data: any, message: string = '操作成功') {
  return {
    code: SUCCESS_CODE,
    data,
    message
  }
}

/**
 * 错误响应封装
 * @param message 错误消息
 * @param code 错误码
 */
export function errorResponse(message: string, code: number = 500) {
  return {
    code,
    data: null,
    message
  }
}

/**
 * 列表响应封装
 * @param list 列表数据
 * @param total 总条数
 * @param page 当前页码
 * @param pageSize 每页条数
 */
export function listResponse(
  list: any[],
  total: number,
  page: number = 1,
  pageSize: number = 10
) {
  return {
    code: SUCCESS_CODE,
    data: {
      list,
      total,
      currentPage: page,
      pageSize
    },
    message: '查询成功'
  }
}

/**
 * 详情响应封装
 * @param data 详情数据
 */
export function detailResponse(data: any) {
  return {
    code: SUCCESS_CODE,
    data,
    message: '查询成功'
  }
}

/**
 * 操作成功响应 (增删改)
 * @param message 提示消息
 */
export function operationResponse(message: string = '操作成功') {
  return {
    code: SUCCESS_CODE,
    data: null,
    message
  }
}

/**
 * 创建成功响应
 * @param id 新创建的记录ID
 */
export function createResponse(id?: number | string) {
  return {
    code: SUCCESS_CODE,
    data: id ? { id } : null,
    message: '创建成功'
  }
}

/**
 * 更新成功响应
 */
export function updateResponse() {
  return {
    code: SUCCESS_CODE,
    data: null,
    message: '更新成功'
  }
}

/**
 * 删除成功响应
 */
export function deleteResponse() {
  return {
    code: SUCCESS_CODE,
    data: null,
    message: '删除成功'
  }
}
