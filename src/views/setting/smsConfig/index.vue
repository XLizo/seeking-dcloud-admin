<script setup lang="ts">
import { ContentWrap } from '@/components/ContentWrap'
import { Ref, ref } from 'vue'
import setting from '@/api/setting'
import { ElMessage } from 'element-plus'

defineOptions({
  name: 'SMSConfig'
})
const cSelect = ref(0)
const typeMap = ref({})
const form: Ref<ReSmsConfigType> = ref({})
const getConfig = async () => {
  // 当前平台
  const cType = await setting.sms()
  // 类型
  const type = await setting.getSMSType()
  typeMap.value = type.data.sms_type
  // 当前平台配置
  const res = await setting.getSMSConfig({ key: 'aliSms' })
  form.value.key = cType.data
  form.value = res.data
}
const handleSubmit = async () => {
  let _form = {}
  if (form.value.key === 'baoSms') {
    _form.key = 'baoSms'
    _form.user_name = form.value.user_name
    _form.api_key = form.value.api_key
    _form.api_url = form.value.api_url
  } else {
    _form.key = 'aliSms'
    _form.access_key = form.value.access_key
    _form.access_secret = form.value.access_secret
    _form.sign_name = form.value.sign_name
  }
  const res = await setting.setSMSConfig(_form)
  if (res.code === 0) {
    ElMessage.success('设置成功')
  } else {
    ElMessage.error(res.msg)
  }
}
const handleClear = () => {
  form.value = {}
}
getConfig()
</script>

<template>
  <content-wrap :title="'短信配置'">
    <div style="display: flex; flex-direction: column; max-width: 600px">
      <el-form :model="form">
        <el-form-item :label="'短信平台'" :label-width="200">
          <el-radio-group v-model="form.key">
            <el-radio :value="item.type" v-for="(item, index) in typeMap" :key="index">{{
              item.title
            }}</el-radio>
          </el-radio-group>
        </el-form-item>
        <div v-if="form.key === 'aliSms'">
          <el-form-item :label="'用户名'" :label-width="200" required>
            <el-input v-model="form.user_name" />
          </el-form-item>
          <el-form-item :label="'api_key'" :label-width="200" required>
            <el-input v-model="form.api_key" />
          </el-form-item>
          <el-form-item :label="'短信接口地址'" :label-width="200" required>
            <el-input v-model="form.api_url" />
          </el-form-item>
        </div>
        <div v-if="form.key === 'baoSms'">
          <el-form-item :label="'access_key'" :label-width="200" required>
            <el-input v-model="form.access_key" />
          </el-form-item>
          <el-form-item :label="'access_secret'" :label-width="200" required>
            <el-input v-model="form.access_secret" />
          </el-form-item>
          <el-form-item :label="'签名'" :label-width="200" required>
            <el-input v-model="form.sign_name" />
          </el-form-item>
        </div>
        <div v-if="form.key" style="max-width: 200rpx; display: flex; justify-content: center">
          <el-button type="primary" @click="handleSubmit">提交</el-button>
          <el-button type="info" @click="handleClear">清空</el-button>
        </div>
      </el-form>
    </div>
  </content-wrap>
</template>

<style scoped lang="less"></style>
