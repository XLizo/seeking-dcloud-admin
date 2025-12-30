<script setup lang="ts">
import { ContentWrap } from '@/components/ContentWrap'
import { onMounted, Ref, ref, toRaw } from 'vue'
import setting from '@/api/setting'
import { ElMessage } from 'element-plus'
import { hasOwnProperty } from 'eslint-plugin-prettier'
import { PATH_URL } from '@/axios/service'

defineOptions({
  name: 'SMSConfig'
})
const cSelect = ref(0)
const typeMap = ref({})
const form: Ref<ReSmsConfigType> = ref({})
const first = ref(true)
const init = async () => {
  // 类型
  const type = await setting.getSMSType()
  typeMap.value = type.data.sms_type
}
const getConfig = async (key) => {
  console.log(form.value.key)
  let cType = {
    data: ''
  }
  if (first.value) {
    cType = await setting.sms()
    console.log(cType, '--')
    form.value.key = cType.data
  } else {
    cType.data = key
    console.log(cType.data, '当前')
  }
  // 当前平台

  // 当前平台配置
  const res = await setting.getSMSConfig({ key: cType.data })
  form.value = { ...form.value, ...res.data }
  first.value = false
}
const handleSubmit = async () => {
  let _form = {}
  if (form.value.key === 'baoSms') {
    _form.key = 'baoSms'
    _form.user_name = form.value.user_name
    _form.api_key = form.value.api_key
    _form.api_url = form.value.api_url
    _form.sign_name = form.value.sign_name
  } else {
    _form.key = 'aliSms'
    _form.access_key = form.value.access_key
    _form.access_secret = form.value.access_secret
    _form.sign_name = form.value.sign_name
    _form.TemplateCode = form.value.TemplateCode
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
const toggleSms = async (key) => {
  await getConfig(key)
  const res = await setting.setSms({ sms: form.value.key })
  if (!res.code) {
    ElMessage.success('设置成功')
  } else {
    ElMessage.error(res.msg)
  }
}
onMounted(async () => {
  await init()
  await getConfig()
})
</script>

<template>
  <content-wrap :title="'短信配置'">
    <div style="display: flex; flex-direction: column; max-width: 600px">
      <el-form :model="form">
        <el-form-item :label="'短信平台'" :label-width="200">
          <el-radio-group v-model="form.key">
            <el-radio
              :value="item.type"
              v-for="(item, index) in typeMap"
              :key="index"
              @click="toggleSms(item.type)"
              >{{ item.title }}</el-radio
            >
          </el-radio-group>
        </el-form-item>
        <div v-if="form.key === 'baoSms'">
          <el-form-item
            :label="'用户名'"
            :label-width="200"
            :rules="[{ required: true, message: '请输入用户名', trigger: 'blur' }]"
          >
            <el-input v-model="form.user_name" />
          </el-form-item>
          <el-form-item
            :label="'api_key'"
            :label-width="200"
            :rules="[{ required: true, message: '请输入api_key', trigger: 'blur' }]"
          >
            <el-input v-model="form.api_key" />
          </el-form-item>
          <el-form-item
            :label="'短信接口地址'"
            :label-width="200"
            :rules="[{ required: true, message: '请输入短信接口地址', trigger: 'blur' }]"
          >
            <el-input v-model="form.api_url" />
          </el-form-item>
          <el-form-item
            :label="'签名'"
            :label-width="200"
            :rules="[{ required: true, message: '请输入签名', trigger: 'blur' }]"
          >
            <el-input v-model="form.sign_name" />
          </el-form-item>
        </div>
        <div v-if="form.key === 'aliSms'">
          <el-form-item
            :label="'access_key'"
            :label-width="200"
            :rules="[{ required: true, message: '请输入access_key', trigger: 'blur' }]"
          >
            <el-input v-model="form.access_key" />
          </el-form-item>
          <el-form-item
            :label="'access_secret'"
            :label-width="200"
            :rules="[{ required: true, message: '请输入access_secret', trigger: 'blur' }]"
          >
            <el-input v-model="form.access_secret" />
          </el-form-item>
          <el-form-item
            :label="'签名'"
            :label-width="200"
            :rules="[{ required: true, message: '请输入签名', trigger: 'blur' }]"
          >
            <el-input v-model="form.sign_name" />
          </el-form-item>
          <el-form-item
            :label="'模板ID/Code'"
            :label-width="200"
            :rules="[{ required: true, message: '请输入模板ID/Code', trigger: 'blur' }]"
          >
            <el-input v-model="form.TemplateCode" />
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
