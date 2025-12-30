<script setup lang="ts">
import { ContentWrap } from '@/components/ContentWrap'
import setting from '@/api/setting'
import { reactive } from 'vue'
import { ElMessage } from 'element-plus'
import appConfig from '@/api/common'
import cheatSetForm from '@/form/setting/cheatSet'
defineOptions({
  name: 'CheatSet'
})
const form = reactive<CheatType>({
  appVersion: '',
  cocosabbr: '',
  cheatOpen: ''
})
// 初始化
appConfig({ key: 'cheatFlagSet' }).then((res) => {
  const { data } = res
  form.appVersion = data.appVersion
  form.cocosabbr = data.cocosabbr
  form.cheatOpen = Boolean(data.cheatOpen)
})

const handleSubmit = (form, done) => {
  form.cheatOpen = Number(form.cheatOpen)
  setting
    .cheatSet(form)
    .then((res) => {
      console.log(res)
      const { data } = res
      if (data.code !== 400) {
        form.appVersion = data.appVersion
        form.cocosabbr = data.cocosabbr
        form.cheatOpen = Boolean(data.cheatOpen)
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
  <ContentWrap :title="'防作弊设置'">
    <el-card>
      <template #header>
        <div>防作弊设置</div>
      </template>
      <avue-form :option="cheatSetForm" @submit="handleSubmit" v-model="form" />
    </el-card>
  </ContentWrap>
</template>

<style scoped lang="less"></style>
