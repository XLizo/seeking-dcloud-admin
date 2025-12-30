<script setup lang="ts">
import { ContentWrap } from '@/components/ContentWrap'
import setting from '@/api/setting'
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import appConfig from '@/api/common'
import cheatSetForm from '@/form/setting/cheatSet'
import resetTokenFrom from '@/form/setting/resetToken'
import { formatDate } from '@vueuse/core'
import { formatTime } from '@/utils'
defineOptions({
  name: 'ClearToken'
})
const form = reactive({
  key: ''
})
// 初始化
appConfig({ key: 'clearUserTokenTimestamp' }).then((res) => {
  const { data } = res
  showKey.value = data
})
const showKey = ref('')
const handleSubmit = (form, done) => {
  form.cheatOpen = Number(form.cheatOpen)
  setting
    .resetToken(form)
    .then((res) => {
      console.log(res)
      const { data } = res
      if (data.code !== 400) {
        showKey.value = data
        ElMessage.success('保存成功')
      } else {
        ElMessage.error(data.msg)
      }
    })
    .finally(() => {
      done()
    })
}
</script>

<template>
  <ContentWrap :title="'重置token'">
    <el-card>
      <template #header>
        <div>重置token</div>
      </template>
      <div style="width: 200px; text-align: right">(示例: 202407091212)</div>
      <avue-form :option="resetTokenFrom" @submit="handleSubmit" v-model="form">
        <template #key="{ size }">
          <div>
            <el-input
              :size="size"
              v-model="form.key"
              :placeholder="'当前重置时间为' + formatTime(showKey * 1000, 'yyyy-MM-dd HH:mm:ss')"
            />
          </div>
        </template>
      </avue-form>
    </el-card>
  </ContentWrap>
</template>

<style scoped lang="less"></style>
