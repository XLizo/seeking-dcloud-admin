<script setup lang="ts">
import { ContentWrap } from '@/components/ContentWrap'
import LandForm from '@/form/setting/land'
import setting from '@/api/setting'
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import appConfig from '@/api/common'
defineOptions({
  name: 'LandSetting'
})
const form = ref<LandEnterSetType>({
  beginH: '',
  endH: ''
})
// 初始化
appConfig({ key: 'landEnterSet' }).then((res) => {
  const { data } = res
  form.value.beginH = data.beginH
  form.value.endH = data.endH
  console.log(form.value)
})

const handleSubmit = (form, done) => {
  setting.LandEnterSet(form).then((res) => {
    console.log(res)
    const { data } = res
    if (data.code !== 400) {
      form.value.beginH = data.beginH
      form.value.endH = data.endH
      ElMessage.success('保存成功')
    } else {
      ElMessage.error(data.msg)
    }
    done()
  })
}
</script>

<template>
  <ContentWrap :title="'福地设置'">
    <el-card>
      <template #header>
        <div>开采时间</div>
      </template>
      <avue-form :option="LandForm.LandEnterSetForm" @submit="handleSubmit" v-model="form" />
    </el-card>
  </ContentWrap>
</template>

<style scoped lang="less"></style>
