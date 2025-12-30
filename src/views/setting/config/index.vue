<script setup lang="ts">
import { ContentWrap } from '@/components/ContentWrap'
import setting from '@/api/setting'
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import CutTreeForm from '@/form/setting/tree'
import appConfig from '@/api/common'
import settingConfigForm from '@/form/setting/config'
defineOptions({
  name: 'SettingConfig'
})
setting.getSMS().then((res) => {
  form.value.is_debug = Boolean(res.data)
})
const form = ref<CutTreeType>({
  is_debug: undefined
})
const handleSubmit = (form, done) => {
  setting.toggleSMS(form).then((res) => {
    done()
    const { data } = res
    if (data.code !== 400) {
      ElMessage.success('设置成功')
      setting.getSMS().then((res) => {
        form.value.is_debug = res.data
      })
    } else {
      ElMessage.error(data.msg)
    }
  })
}
</script>

<template>
  <ContentWrap :title="'应用配置'">
    <el-card>
      <template #header>
        <div>注册测试模式</div>
        <avue-form :option="settingConfigForm.sms" v-model="form" @submit="handleSubmit" />
      </template>
    </el-card>
  </ContentWrap>
</template>

<style scoped lang="less"></style>
