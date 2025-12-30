<script setup lang="ts">
import { ContentWrap } from '@/components/ContentWrap'
import { userAlipay, userGold } from '@/api/user'
import { reactive, ref } from 'vue'
import { fundConfig } from '@/api/log'
import userCurd from '@/crud/user'
import { formatTime } from '../../../utils'
import userForm from '@/form/user'
import { ElMessage } from 'element-plus'

defineOptions({
  name: 'SetAlipay'
})
const data = reactive({
  userData: {
    alipayAccount: ''
  },
  propNum: 0,
  list: []
})
const form = reactive({
  userId: ''
})
const form2 = reactive({
  value: ''
})
const hasData = ref(false)
const getData = async () => {
  const res = await userGold({ userId: form.userId })
  if (res.code === 0) {
    data.userData = res.data.userInfo
    hasData.value = true
    form2.value = data.userData.alipayAccount
    console.log(form)
  }
}
const handleSubmit = async (param, done) => {
  const res = await userAlipay({ key: 'alipay_account', value: param.value, userId: form.userId })
  if (res.code === 0) {
    ElMessage.success('修改成功')
    form.userId = ''
    form2.value = ''
    done()
  } else {
    done()
    ElMessage.error(res.msg)
  }
}
</script>

<template>
  <content-wrap :title="'支付宝设置'">
    <el-row>
      <el-input v-model="form.userId" style="width: 240px" placeholder="请输入用户id" />
      <el-button type="primary" @click="getData" class="ml">查询</el-button>
    </el-row>
    <br />
    <el-row>
      <avue-form :option="userForm.aplipayForm" v-model="form2" @submit="handleSubmit" />
    </el-row>
  </content-wrap>
</template>

<style scoped lang="less"></style>
