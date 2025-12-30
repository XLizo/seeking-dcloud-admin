<script setup lang="ts">
import { ContentWrap } from '@/components/ContentWrap'
import { userActivity, userPropLog } from '@/api/user'
import { reactive, ref, watch } from 'vue'
import userCurd from '@/crud/user'
import { fundConfig } from '@/api/log'
import userForm from '@/form/user'
import { formatTime } from '@/utils'
defineOptions({
  name: 'ActionLog'
})
// !!
let data = reactive({
  key: '',
  page: {
    total: 1, // 总页数
    currentPage: 1, // 当前页数
    pageSize: 10 // 每页显示多少条
  }
})
// 配置信息
const scene = ref({})
const propMap = ref({})
const currentScene = ref('')
const getFundConfig = () => {
  fundConfig().then((res) => {
    const condition = res.data.condition
    scene.value = Object.entries(condition.scene).map((res) => ({
      label: res[1],
      value: res[0]
    }))
    propMap.value = condition.propName
    currentScene.value = Object.keys(condition.scene)[0]
  })
}
getFundConfig()
const form = ref({})
const first = ref(true)
const isSecond = ref(true)
// 搜索
const handleSearch = (_form, done?) => {
  form.value = _form
  !first.value &&
    !isSecond.value &&
    userActivity({ ...form.value, page: data.page.currentPage, pageSize: data.page.pageSize }).then(
      (res) => {
        done && done()
        data.key = Object.assign({}, res.data)
        data.page.pageSize = data.key[currentScene.value]?.pageSize
        data.page.total = data.key[currentScene.value]?.total
        data.page.currentPage = data.key[currentScene.value]?.currentPage
      }
    )
  done && done()
  if (!first.value) {
    isSecond.value = false
  }
  first.value = false
}
// 对话框
const dialogVisible = ref(false)
const handleClose = () => {
  dialogVisible.value = false
}
const userPropLogData = ref([])
const getPropLog = (id) => {
  dialogVisible.value = true
  userPropLog({ scene: currentScene.value, orderId: id }).then((res) => {
    userPropLogData.value = res.data.list
  })
}
watch(currentScene, async () => {
  if (first.value) {
    first.value = false
    return
  }
  console.log('watch')
  data.page.currentPage = 1
  await handleSearch(form.value)
})
</script>

<template>
  <ContentWrap title="用户活动日志">
    <el-dialog v-model="dialogVisible" title="道具日志详情" :before-close="handleClose" fullscreen>
      <!--      日志列表-->
      <avue-crud :option="userCurd.userPropLog" :data="userPropLogData">
        <!--      物品-->
        <template #propId="{ row }">
          <div>{{ propMap[row.propId] }}</div>
        </template>
      </avue-crud>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialogVisible = false">关闭</el-button>
        </div>
      </template>
    </el-dialog>
    <avue-form :option="userForm.userActionForm" v-model="form" @submit="handleSearch" />
    <el-segmented v-model="currentScene" :options="scene" block>
      <template #default="{ item }">
        <div class="flex flex-col items-center gap-2 p-2">
          <div>{{ item.label }}</div>
        </div>
      </template>
    </el-segmented>
    <avue-crud
      :option="userCurd[currentScene]"
      @search-change="handleSearch"
      @on-load="handleSearch({ ...form, first })"
      :data="data.key[currentScene]?.list"
      v-model:page="data.page"
    >
      <!--      展开行-->
      <template #expand="{ row }">
        <div
          v-for="(item, index) in Object.entries(JSON.parse(row.jackpotProp)).map(
            (_item) => _item[1]
          )"
          :key="index"
        >
          道具: {{ propMap[item.propId] }}&nbsp; 数量:
          {{ item.propNum }}
        </div>
      </template>
      <!--      ID-->
      <template #orderId="{ row }">
        <div @click="getPropLog(row.orderId)" class="color-lightBlue">{{ row.orderId }}</div>
      </template>
      <!--      物品-->
      <template #propId="{ row }">
        <div>{{ propMap[row.propId] }}</div>
      </template>
      <!--      奖励领取状态-->
      <template #rewardState="{ row }">
        <el-tag :type="['success', 'danger'][row.rewardState ? '0' : '1']">{{
          row.rewardState ? '已领取' : '未领取'
        }}</el-tag>
      </template>
      <!--      签到序号-->
      <template #signSort="{ row }">
        <div>{{ { 1: '早上', 2: '中午', 3: '晚上' }[row.signSort] }}</div>
      </template>
      <!--      订单状态-->
      <template #orderState="{ row }">
        <el-tag :type="['warn', 'success', 'danger']">
          <div v-if="currentScene == '1004'">{{
            ['求购中', '求购成功', '求购取消'][row.orderState]
          }}</div>
          <div v-if="currentScene == '1008'">{{
            ['进行中', '结算完毕', '取消'][row.orderState]
          }}</div>
        </el-tag>
      </template>
      <!--      倒计时-->
      <template #endTimestamp="{ row }">
        <div>{{ formatTime(row.endTimestamp, 'HH:mm:ss') }}</div>
      </template>
      <!--      福地奖池道具-->
      <template #jackpotProp="{ row }">
        <div>{{ JSON.parse(row.jackpotProp) }}</div>
      </template>
    </avue-crud>
  </ContentWrap>
</template>

<style scoped lang="less"></style>
