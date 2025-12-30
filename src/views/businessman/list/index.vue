<script setup lang="ts">
import { ContentWrap } from '@/components/ContentWrap'
import businessmanCrud from '@/crud/businessman'
import { bList } from '@/api/businessman'
import { reactive } from 'vue'
import { formatTime } from '@/utils'

defineOptions({
  name: 'BussinessmanList'
})
// 获取页面数据
const data: { list: Array<bListItemType>; page: PageType } = reactive({
  list: [],
  // 页码对象
  page: {
    pageSize: 10,
    currentPage: 1,
    total: 0
  }
})
const getData = async (param, done?) => {
  const res = await bList({ ...param, page: data.page.currentPage, pageSize: data.page.pageSize })
  data.list = res.data.list
  data.page.pageSize = res.data?.pageSize
  data.page.total = res.data?.total
  data.page.currentPage = res.data?.currentPage
  done && done()
}
const handleSearch = async (_, done?) => {
  await getData({ page: data.page.currentPage }, done)
}
</script>

<template>
  <ContentWrap title="服务商列表">
    <avue-crud :option="businessmanCrud.bLIst" :data="data?.list" @on-load="handleSearch">
      <template #lastLoginTime="{ row }">
        <div>{{ formatTime(row.lastLoginTime * 1000, 'yyyy-MM-dd HH:mm:ss') }}</div>
      </template>
      <template #online="{ row }">
        <el-tag :type="['danger', 'success'][row.online]" effect="dark">{{
          ['隐身', '在线'][row.online]
        }}</el-tag>
      </template>
      <template #bindState="{ row }">
        <el-tag :type="['danger', 'success'][row.bindState]" effect="dark">{{
          ['未绑定', '已绑定'][row.bindState]
        }}</el-tag>
      </template>
    </avue-crud>
  </ContentWrap>
</template>

<style scoped lang="less"></style>
