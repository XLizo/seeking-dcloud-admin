import type { MockMethod } from 'vite-plugin-mock'
import { homeIndexData, homeNewIndexData, noticeList, createNoticeDetail } from './mockData'
import { successResponse, listResponse, createResponse } from '../_utils/responseWrapper'
import { filterAndPaginate } from '../_utils/mockHelper'

const timeout = 1000

export default [
  // 首页大数据统计
  {
    url: '/admin/home/index',
    method: 'post',
    timeout,
    response: () => {
      return successResponse(homeIndexData, '查询成功')
    }
  },

  // 首页新版统计数据
  {
    url: '/admin/home/newIndex',
    method: 'post',
    timeout,
    response: () => {
      return successResponse(homeNewIndexData, '查询成功')
    }
  },

  // 公告列表
  {
    url: '/admin/notice',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { page = 1, pageSize = 10, state, show } = body

      // 构建筛选条件
      const query: any = { page, pageSize }
      if (state !== undefined && state !== '') {
        query.state = state
      }
      if (show !== undefined && show !== '') {
        query.show = show
      }

      // 筛选和分页
      const result = filterAndPaginate([...noticeList], query)

      return listResponse(result.list, result.total, result.currentPage, result.pageSize)
    }
  },

  // 发布公告
  {
    url: '/admin/notice/add',
    method: 'post',
    timeout,
    response: ({ body }) => {
      const { content, state = 1, show = '1' } = body

      if (!content) {
        return {
          code: 500,
          data: null,
          message: '公告内容不能为空'
        }
      }

      // 创建新公告
      const newNotice = createNoticeDetail(content, state, show)

      // 添加到列表头部 (模拟新增)
      noticeList.unshift(newNotice)

      return createResponse(newNotice.id)
    }
  }
] as MockMethod[]
