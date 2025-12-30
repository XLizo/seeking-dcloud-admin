<script setup lang="ts">
import { ContentWrap } from '@/components/ContentWrap'
import { userLog } from '@/api/user'
import { reactive, ref } from 'vue'
import userCurd from '@/crud/user'
import { fundConfig } from '@/api/log'
import { deepParseJson } from 'deep-parse-json'
import { useRoute } from 'vue-router'

// import { ElSegmented } from 'element-plus'
defineOptions({
  name: 'RequestLog'
})
const form = reactive({ userId: '' })
const route = useRoute()
if (route.query.userId) {
  form.userId = route.query.userId
}
const data = reactive({
  list: [],
  page: {
    total: 1, // 总页数
    currentPage: 1, // 当前页数
    pageSize: 10 // 每页显示多少条
  }
})
// 配置信息
const scene = ref({})
fundConfig().then((res) => {
  const condition = res.data.condition
  scene.value = Object.entries(condition.scene).map((res) => ({
    label: res[1],
    value: res[0]
  }))
})
const first = ref(true)
const handleSearch = (forms, done?) => {
  if (forms?.userId) {
    form.userId = forms.userId
  }
  if (form.userId) {
    first.value = false
  }
  !first.value &&
    userLog({
      userId: form.userId,
      page: data.page.currentPage,
      pageSize: data.page.pageSize
    }).then((res) => {
      done && done()
      data.list = res.data.list
      console.log(data.list)
      data.page.pageSize = res.data?.pageSize
      data.page.total = res.data?.total
      data.page.currentPage = res.data?.currentPage
    })
  first.value = false
}
</script>

<template>
  <ContentWrap title="用户请求日志">
    <avue-crud
      :option="userCurd.userActionLog"
      v-model:page="data.page"
      :data="data?.list"
      @on-load="handleSearch"
      @search-change="handleSearch"
    >
      <!--      展开行-->
      <template #expand="{ row }">
        <h3>响应信息</h3>
        <div
          v-for="(item, index) in Object.entries(deepParseJson(row.responseData)).map(
            (_item) => _item[1]
          )"
          :key="index"
        >
          <div>{{ item }}</div>
        </div>
      </template>
    </avue-crud>
  </ContentWrap>
</template>

<style scoped lang="less"></style>
