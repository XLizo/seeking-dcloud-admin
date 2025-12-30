<script setup lang="ts">
import { ContentWrap } from '@/components/ContentWrap'
import userForm from '@/form/user'
import { reactive, ref, onMounted } from 'vue'
import { userProp, userSearch } from '@/api/user'
import { ElMessage } from 'element-plus'
import { fundConfig } from '@/api/log'
import { useRoute, useRouter } from 'vue-router'
import { formatTime } from '../../../utils/index'
defineOptions({
  name: 'UserPropSetting'
})
const route = useRoute()
const router = useRouter()
const form: { userId; propId; propNum } = reactive({
  userId: '',
  propId: '',
  propNum: ''
})
const fundName = ref({})
const clear = () => {
  form.userId = ''
  form.propId = ''
  form.propNum = ''
}
if (route.query.userId) {
  form.userId = route.query.userId
}
const handleSubmit = () => {
  dialogVisible.value = false
  userProp({ ...form }).then((res) => {
    if (res.code === 0) {
      ElMessage.success('设置成功')
      router.replace({ name: 'UserList' })
      clear()
    }
  })
}
const showDialog = (param, done) => {
  form.userId = param.userId
  form.propId = param.propId
  form.propNum = param.propNum
  done()
  searchUser()
}
fundConfig().then((res) => {
  const condition = res.data.condition
  fundName.value = condition.propName
})

const userData = reactive({
  mobile: '',
  nickname: '',
  avatar: '',
  realName: '',
  idCard: '',
  qq: '',
  wx: ''
})

const searchUser = async () => {
  const res = await userSearch({ userId: form.userId })
  if (res.code === 0) {
    dialogVisible.value = true
    userData.mobile = res.data.mobile
    userData.nickname = res.data.nickname
    userData.avatar = res.data.avatar
    userData.realName = res.data.realName
    userData.idCard = res.data.idCard
    userData.qq = res.data.qq
    userData.wx = res.data.wx
  }
}
const dialogVisible = ref(false)
</script>

<template>
  <ContentWrap title="用户道具设置">
    <avue-form :option="userForm.userPropForm" v-model="form" @submit="showDialog">
      <template #propId>
        <el-select v-model="form.propId">
          <el-option
            v-for="(item, index) in Object.entries(fundName)"
            :label="item[1]"
            :value="item[0]"
            :key="index"
          />
        </el-select>
      </template>
    </avue-form>
    <el-dialog v-model="dialogVisible" title="充值提示" width="500">
      <span
        >确认要给【 <span style="color: #3f9dfd">{{ userData.nickname }}</span
        >】( <span style="color: #3f9dfd">{{ userData.realName }}</span> )充值
        <span style="color: #00a680">{{ form.propNum }}个{{ fundName[form.propId] }}</span
        >&nbsp;吗?</span
      >
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="handleSubmit"> 确认 </el-button>
        </div>
      </template>
    </el-dialog>
  </ContentWrap>
</template>

<style scoped lang="less"></style>
