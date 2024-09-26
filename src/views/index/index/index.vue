<script setup lang="ts">
import { ContentWrap } from '@/components/ContentWrap'
import { bigData } from '@/api/index'
import { reactive } from 'vue'
defineOptions({
  name: 'IndexData'
})
const getData = () => {
  bigData().then((res) => {
    data.userCount = res.data.userCount
    data.userCountValid = res.data.userCountValid
    data.userRatSum = res.data.userRatSum
    data.propSum = res.data.propSum
    data.condition = res.data.condition
    data.callbackCount = res.data.callbackCount
  })
}
const data: BigDataRes = reactive({
  userCount: '',
  userCountValid: '',
  userRatSum: '',
  callbackCount: '',
  propSum: {}
})

getData()
</script>

<template>
  <ContentWrap :title="''">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>全网数据</span>
        </div>
      </template>
      <el-row>
        <el-col :span="8">
          <el-statistic title="全网注册用户数" :value="data.userCount" />
        </el-col>
        <el-col :span="8">
          <el-statistic title="全网有效注册用户数" :value="data.userCountValid" />
        </el-col>
        <el-col :span="8">
          <el-statistic title="全网鼠宝数量" :value="data.userRatSum" />
        </el-col>
      </el-row>
      <h3>全网道具统计</h3>
      <el-row>
        <el-col :span="8">
          <div v-for="(item, index) in Object.entries(data.propSum)" :key="index">
            <span style="width: 100px">{{ data.condition?.propName[item[0]] }}</span>
            :
            <span>{{ item[1] }}</span>
          </div>
        </el-col>
      </el-row>
      <h3>七日广告回调统计</h3>
      <el-row :gutter="21">
        <el-col :span="3" v-for="(item, index) in Object.entries(data.callbackCount)" :key="index">
          <el-statistic :title="item[0]" :value="item[1]" />
        </el-col>
      </el-row>
    </el-card>
  </ContentWrap>
</template>

<style scoped lang="less"></style>
