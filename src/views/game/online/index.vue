<script setup lang="ts">
import { ContentWrap } from '@/components/ContentWrap'
import { ref } from 'vue'
import setting from '@/api/setting'
import { ElMessage } from 'element-plus'
defineOptions({
  name: 'Online'
})
const form = ref([{}])
const formData = ref([])
const handleSubmit = async (form) => {
  const res = setting.editGift(form)
  if (!res.code) {
    ElMessage.success('修改成功')
  } else {
    ElMessage.error(res.message)
  }
}
const getData = async () => {
  const res = await setting.giftList()
  formData.value = res.data.list.reverse()
  formData.value.forEach((item, index) => {
    form.value[index] = item
  })
}
getData()
</script>

<template>
  <content-wrap title="在线礼包">
    <div :key="index" v-for="(item, index) in formData">
      <h4>第{{ ['一', '二', '三', '四', '五', '六'][index] }}次领取:</h4>
      <el-form :model="form[index]" label-width="auto" style="max-width: 600px">
        <el-form-item label="领取数量" required>
          <el-input v-model="form[index].get_num" placeholder="请输入领取数量" />
        </el-form-item>
        <el-form-item label="领取等待时间间隔" required>
          <el-input v-model="form[index].interval_time" placeholder="请输入间隔时间">
            <template #append>秒</template>
          </el-input>
        </el-form-item>
        <el-form-item style="width: 100%; display: flex; justify-content: center">
          <el-button type="primary" @click="handleSubmit(form[index])">提交</el-button>
        </el-form-item>
      </el-form>
      <el-divider v-show="index !== 5" />
    </div>
  </content-wrap>
</template>

<style scoped lang="less">
:deep(.el-form-item__content) {
  display: flex;
  justify-content: center;
}
</style>
