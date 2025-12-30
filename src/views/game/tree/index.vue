<script setup lang="ts">
import { ContentWrap } from '@/components/ContentWrap'
import setting from '@/api/setting'
import { reactive } from 'vue'
import { ElMessage } from 'element-plus'
import CutTreeForm from '@/form/setting/tree'
import appConfig from '@/api/common'
defineOptions({
  name: 'CutTreeSetting'
})
appConfig({ key: 'cutTree' }).then((res) => {
  form.timeInterval = res.data.timeInterval
  form.vipTimeInterval = res.data.vipTimeInterval
  form.adTimeInterval = res.data.adTimeInterval
})
const form = reactive<CutTreeType>({
  timeInterval: 0,
  vipTimeInterval: 0,
  adTimeInterval: 0
})
const handleSubmit = (form, done) => {
  setting.cutTree(form).then((res) => {
    done()
    const { data } = res
    if (data.code !== 400) {
      form.beginH = data.beginH
      form.endH = data.endH
      ElMessage.success('保存成功')
    } else {
      ElMessage.error(data.msg)
    }
  })
}
</script>

<template>
  <ContentWrap :title="'砍树设置'">
    <el-card>
      <template #header>
        <div>砍树倒计时设置</div>
      </template>
      <avue-form :option="CutTreeForm" @submit="handleSubmit" v-model="form" />
    </el-card>
  </ContentWrap>
</template>

<style scoped lang="less"></style>
