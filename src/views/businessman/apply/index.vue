<script setup lang="ts">
import { ContentWrap } from '@/components/ContentWrap'
import businessmanCrud from '@/crud/businessman'
import { bApplyList, bApplyPass, bApplyReject } from '@/api/businessman'
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { userWithdrawFinish, userWithdrawReject } from '@/api/user'

defineOptions({
  name: 'BusinessmanApplyList'
})
const dialogVisible = ref(false)
const title = ref('')
const id = ref(0)
// 获取页面数据
const data: { list: Array<bListApplyItemType>; page: PageType } = reactive({
  list: [],
  // 页码对象
  page: {
    pageSize: 10,
    currentPage: 1,
    total: 0
  }
})
const getData = async (param, done?) => {
  const res = await bApplyList({
    ...param,
    page: data.page.currentPage,
    pageSize: data.page.pageSize
  })
  data.list = res.data.list
  data.page.pageSize = res.data?.pageSize
  data.page.total = res.data?.total
  data.page.currentPage = res.data?.currentPage
  done && done()
}
const handleSearch = async (_?, done?) => {
  await getData({ page: data.page.currentPage }, done)
}
// 同意
const handleSubmit = async () => {
  dialogVisible.value = false
  if (title.value === '同意申请') {
    const res = await userWithdrawFinish({ id: id.value })
    if (!res.data.code) {
      ElMessage.success('成功')
      await handleSearch()
    } else {
      ElMessage.error(res?.msg)
    }
  } else {
    const res = await userWithdrawReject({ id: id.value })
    if (!res.data.code) {
      ElMessage.success('成功')
      await handleSearch()
    } else {
      ElMessage.error(res?.msg)
    }
  }
}
</script>

<template>
  <ContentWrap title="服务商申请列表">
    <avue-crud
      :option="businessmanCrud.bApplyList"
      :data="data?.list"
      @on-load="handleSearch"
      v-model:page="data.page"
    >
      <template #state="{ row }">
        <el-tag :type="['warn', 'primary', 'danger', 'success'][row.state]" effect="dark">{{
          ['待审核', '同意', '拒绝', '邀请通过'][row.state]
        }}</el-tag>
      </template>
      <template #menu="{ size, row }">
        <div class="action" v-if="!row.state">
          <el-button
            icon="el-icon-check"
            text
            type="success"
            :size="size"
            @click="(dialogVisible = true) && (title = '同意申请') && (id = row.id)"
            >同意</el-button
          >
          <el-button
            icon="el-icon-close"
            text
            type="danger"
            :size="size"
            @click="(dialogVisible = true) && (title = '拒绝申请') && (id = row.id)"
            >拒绝申请</el-button
          >
        </div>
      </template>
    </avue-crud>
    <el-dialog v-model="dialogVisible" :title="title" width="500">
      <div>确认要{{ title.slice(0, 2) }}申请id为{{ id }}的申请吗?</div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="handleSubmit"> 确认 </el-button>
        </div>
      </template>
    </el-dialog>
  </ContentWrap>
</template>

<style scoped lang="less"></style>
