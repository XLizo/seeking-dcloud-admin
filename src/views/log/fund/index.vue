<script setup lang="ts">
import { ContentWrap } from '@/components/ContentWrap'
import { fundConfig, fundLog } from '@/api/log'
import { reactive, Ref, ref } from 'vue'
import { logCrud } from '@/crud/log'
import { formatTime } from '@/utils'
// import { fundLog } from '@/api/log'

defineOptions({
  name: 'FundLog'
})
const data = reactive({
  list: [],
  page: {
    pageSize: '10',
    total: '',
    currentPage: '1'
  }
})

const form = reactive({
  userId: '',
  scene: ''
})
// 配置信息
const first = ref(true)
const searchChange = (param, done) => {
  if (param?.userId) {
    form.userId = param.userId
  }
  !first.value &&
    getData({ ...param, ...form, page: data.page.currentPage, pageSize: data.page.pageSize }, done)
  first.value = false
}
// 数据初始化
const getData = (param: any, done?: any) => {
  fundLog({ ...param }).then((res) => {
    data.page.pageSize = res.data.pageSize
    data.page.total = res.data.total
    data.page.currentPage = res.data.currentPage
    data.list = res.data?.list
  })
  done && done()
}
// 配置信息
let scene = ref({})
let fundName = ref({})
let operateType = ref({})
fundConfig().then((res) => {
  const condition = res.data.condition
  scene.value = condition.scene
  fundName.value = condition.propName
  operateType.value = condition.operateType
})
</script>

<template>
  <ContentWrap :title="'道具日志'">
    <avue-crud
      :data="data.list"
      :option="logCrud.fund"
      @on-load="searchChange"
      @search-change="searchChange"
      v-model:page="data.page"
    >
      <template #change="{ row }">{{ row.beforeBalance - row.laterBalance }}</template>
      <template #createTime="{ row }">{{
        formatTime(row.createTime * 1000, 'yyyy-MM-dd HH:mm:ss')
      }}</template>
      <template #propId="{ row }"> {{ fundName[row.propId] }}</template>
      <template #scene="{ row }">{{ scene[row.scene] }}</template>
      <template #operateType="{ row }"
        >{{ operateType[row.operateType].name.slice(-2, operateType[row.operateType].name.length) }}
      </template>
      <!--      operateType[row.operateType].name-->
      <!--      自定义搜索列-->
      <template #scene-search="{ disabled, size }">
        <el-select :disabled="disabled" :size="size" v-model="form.scene">
          <el-option
            v-for="(item, index) in Object.entries(scene)"
            :label="item[1]"
            :value="item[0]"
            :key="index"
          />
        </el-select>
      </template>
    </avue-crud>
  </ContentWrap>
</template>
