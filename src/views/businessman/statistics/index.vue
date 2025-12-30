<script setup lang="ts">
import { ContentWrap } from '@/components/ContentWrap'
import { userGold } from '@/api/user'
import { reactive, ref } from 'vue'
import { fundConfig } from '@/api/log'
import userCurd from '@/crud/user'
import { formatTime } from '../../../utils'
import { bGold } from '@/api/businessman'

defineOptions({
  name: 'BStatistics'
})
const data = reactive({
  userData: {
    traderId: '',
    userId: '',
    mobile: '',
    nickname: '',
    avatar: '',
    qq: '',
    wx: '',
    level: 0,
    createdAt: ''
  },
  propNum: 0,
  list: []
})
const form = reactive({
  userId: ''
})
const config = ref({})
const hasData = ref(false)
const getData = async () => {
  const _form = {
    ...form
  }
  if (dateTime.value.length) {
    _form!.beginTime = dateTime.value[0]
    _form!.endTime = dateTime.value[1]
  }
  const res = await bGold({ ..._form })
  if (res.code === 0) {
    hasData.value = true
    data.userData = res.data.traderInfo
    data.propNum = res.data.propNum
    data.list = res.data.list
  }
}
const getConfig = async () => {
  const res = await fundConfig()
  config.value = res.data.condition.operateType
}

const dateTime = ref([])
getConfig()
</script>

<template>
  <content-wrap :title="'元宝统计'">
    <el-row :gutter="20">
      <el-col :span="6">
        <el-input v-model="form.userId" placeholder="请输入用户id" />
      </el-col>
      <el-col :span="6">
        <el-date-picker
          v-model="dateTime"
          type="datetimerange"
          range-separator="-"
          start-placeholder="开始时间"
          end-placeholder="结束时间"
          value-format="YYYY-MM-DD HH:mm:ss"
        />
      </el-col>
      <el-col :span="12">
        <el-button type="primary" @click="getData">查询</el-button>
      </el-col>
    </el-row>
    <el-row v-if="hasData" class="mt-5">
      <el-descriptions title="用户信息">
        <el-descriptions-item label="商人ID">{{ data.userData.traderId }}</el-descriptions-item>
        <el-descriptions-item label="用户ID">{{ data.userData.userId }}</el-descriptions-item>
        <el-descriptions-item label="商人昵称">{{ data.userData.userId }}</el-descriptions-item>
        <el-descriptions-item label="手机号">{{ data.userData.mobile }}</el-descriptions-item>
        <el-descriptions-item label="昵称">{{ data.userData.nickname }}</el-descriptions-item>
        <el-descriptions-item label="头像"
          ><el-avatar shape="square" :size="50" :src="data.userData.avatar"
        /></el-descriptions-item>
        <el-descriptions-item label="QQ">{{ data.userData.qq }}</el-descriptions-item>
        <el-descriptions-item label="微信">{{ data.userData.wx }}</el-descriptions-item>
        <el-descriptions-item label="等级">{{ data.userData.level }}</el-descriptions-item>
        <el-descriptions-item label="创建时间">{{
          formatTime(data.userData.createdAt, 'yyyy-MM-dd HH:mm:ss')
        }}</el-descriptions-item>
        <el-descriptions-item label="元宝数量">{{ data.propNum }}</el-descriptions-item>
      </el-descriptions>
      <avue-crud :option="userCurd.userStatisticsLog" :data="data.list">
        <template #operateType="{ row }">
          {{ config[row.operateType].name }}
        </template>
      </avue-crud>
    </el-row>
  </content-wrap>
</template>

<style scoped lang="less"></style>
