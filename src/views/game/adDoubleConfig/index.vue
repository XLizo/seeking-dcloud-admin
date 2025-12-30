<script setup lang="ts">
import { ContentWrap } from '@/components/ContentWrap'
import { reactive } from 'vue'
import { getDoubleTime, setDoubleTime } from '@/api/ad'
import { ElMessage } from 'element-plus'
const form = reactive({
  time: ''
})
const handleGet = async () => {
  const res = await getDoubleTime()
  form.time = res.data
}
const handleSubmit = async () => {
  const res = await setDoubleTime({ minute: form.time })
  if (res.code === 0) {
    ElMessage.success('设置成功')
    await handleGet()
  }
}
handleGet()
</script>

<template>
  <content-wrap title="广告翻倍奖励时间间隔">
    时间间隔(分钟):
    <el-input v-model="form.time" placeholder="请输入时间间隔(分钟)" />
    <el-button style="margin-top: 20px" type="primary" @click="handleSubmit">提交</el-button>
  </content-wrap>
</template>

<style scoped lang="less"></style>
