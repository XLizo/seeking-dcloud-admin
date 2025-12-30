<script setup lang="ts">
import { ContentWrap } from '@/components/ContentWrap'
import { userGold } from '@/api/user'
import { reactive, ref } from 'vue'
import { fundConfig } from '@/api/log'
import userCurd from '@/crud/user'
import { formatTime } from '../../../utils'

defineOptions({
  name: 'Statistics'
})
const data = reactive({
  userData: {
    userId: '',
    id: '',
    mobile: '',
    nickname: '',
    avatar: '',
    realName: '',
    idCard: '',
    qq: '',
    wx: '',
    level: 0,
    createdAt: '',
    power: 0,
    rat: 0,
    exp: 0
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
  const res = await userGold({ userId: form.userId })
  if (res.code === 0) {
    data.userData = res.data.userInfo
    data.propNum = res.data.propNum
    data.list = res.data.list
    hasData.value = true
  }
}
const getConfig = async () => {
  const res = await fundConfig()
  config.value = res.data.condition.operateType
}

getConfig()
</script>

<template>
  <content-wrap :title="'元宝统计'">
    <el-row>
      <el-input v-model="form.userId" style="width: 240px" placeholder="请输入用户id" />
      <el-button type="primary" @click="getData" class="ml">查询</el-button>
    </el-row>
    <el-row v-if="hasData" class="mt-5">
      <el-descriptions title="用户信息">
        <el-descriptions-item label="用户名">{{ data.userData.userId }}</el-descriptions-item>
        <el-descriptions-item label="id">{{ data.userData.id }}</el-descriptions-item>
        <el-descriptions-item label="手机号">{{ data.userData.mobile }}</el-descriptions-item>
        <el-descriptions-item label="昵称">{{ data.userData.nickname }}</el-descriptions-item>
        <el-descriptions-item label="头像"
          ><el-avatar shape="square" :size="50" :src="data.userData.avatar"
        /></el-descriptions-item>
        <el-descriptions-item label="真实姓名">{{ data.userData.realName }}</el-descriptions-item>
        <el-descriptions-item label="身份证号">{{ data.userData.idCard }}</el-descriptions-item>
        <el-descriptions-item label="QQ">{{ data.userData.qq }}</el-descriptions-item>
        <el-descriptions-item label="微信">{{ data.userData.wx }}</el-descriptions-item>
        <el-descriptions-item label="等级">{{ data.userData.level }}</el-descriptions-item>
        <el-descriptions-item label="创建时间">{{
          formatTime(data.userData.createdAt, 'yyyy-MM-dd HH:mm:ss')
        }}</el-descriptions-item>
        <el-descriptions-item label="妖力">{{ data.userData.power }}</el-descriptions-item>
        <el-descriptions-item label="神驹数量">{{ data.userData.rat }}</el-descriptions-item>
        <el-descriptions-item label="经验">{{ data.userData.exp }}</el-descriptions-item>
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
