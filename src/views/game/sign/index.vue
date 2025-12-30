<script setup lang="ts">
import { ContentWrap } from '@/components/ContentWrap'
import setting from '@/api/setting'
import { reactive } from 'vue'
import { ElMessage } from 'element-plus'
import SignFrom from '@/form/setting/sign'
import appConfig from '@/api/common'
defineOptions({
  name: 'LandSetting'
})
const form = reactive<SignTimeSetType>({
  sort: 1,
  beginH: '',
  endH: ''
})
const form2 = reactive<SignTimeSetType>({
  sort: 2,
  beginH: '',
  endH: ''
})
const form3 = reactive<SignTimeSetType>({
  sort: 3,
  beginH: '',
  endH: ''
})
// 初始化
appConfig({ key: 'signTime' }).then((res) => {
  const { data } = res
  form.beginH = data[0][0]
  form.endH = data[0][1]
  form.sort = 1
  form2.beginH = data[0][0]
  form2.sort = 2
  form2.endH = data[0][1]
  form3.sort = 3
  form3.beginH = data[0][0]
  form3.endH = data[0][1]
})
const handleSubmit = (form, done) => {
  setting.signTimeSet(form).then((res) => {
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
  <ContentWrap :title="'签到设置'">
    <el-card>
      <template #header>
        <div>签到时段设置</div>
      </template>
      <avue-form :option="SignFrom" @submit="handleSubmit" v-model="form" />
      <el-divider />
      <avue-form :option="SignFrom" @submit="handleSubmit" v-model="form2" />
      <el-divider />
      <avue-form :option="SignFrom" @submit="handleSubmit" v-model="form3" />
    </el-card>
  </ContentWrap>
</template>

<style scoped lang="less"></style>
