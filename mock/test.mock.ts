// 测试mock是否生效
export default [
  {
    url: '/test/mock',
    method: 'get',
    response: () => {
      console.log('🎉 Mock is working!')
      return {
        code: 0,
        data: 'Mock is working!',
        message: 'Success'
      }
    }
  }
]
