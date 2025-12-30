<script setup lang="ts">
import { ContentWrap } from '@/components/ContentWrap'
import { reactive, ref } from 'vue'
import { Search } from '@/components/Search'
import { addNoticeApi, searchUserByKeyApi } from '@/api/notice'
import { ElMessage, FormInstance } from 'element-plus'
const form = reactive({
  type: null,
  message: null,
  userids: null,
  title: null
})
const searchId = ref('')
const handleSubmit = async (formEl) => {
  if (!formEl) return
  formEl.validate(async (valid) => {
    if (valid) {
      const _form = {
        title: form.title,
        type: form.type,
        message: form.message,
        state: 1,
        userids: form.userids
      }
      if (_form.type === 'group') {
        delete _form.userids
      } else {
        _form.userids = searchUserList.value.map((item) => item.id).join(',')
      }
      const addRes = await addNoticeApi(_form)
      if (addRes.code === 0) {
        ElMessage.success('发送成功')
        formEl.resetFields()
      }
    } else {
      console.log('error submit!')
    }
  })
}
// 搜索
const handleSearch = async () => {
  if (!searchId.value) {
    ElMessage.error('请输入搜索内容')
    return
  }
  const searchRes = await searchUserByKeyApi({ keyword: searchId.value })
  if (searchRes.code === 0) {
    searchUserList.value.push(searchRes.data[0])
  }
}
const searchUserList = ref([])
const formRef = ref<FormInstance>()
const handleCloseTag = (tag) => {
  searchUserList.value.splice(searchUserList.value.indexOf(tag), 1)
}
const rules = reactive({
  title: [{ required: true, message: '标题不能为空', trigger: 'blur' }],
  type: [{ required: true, message: '类型不能为空', trigger: 'blur' }],
  message: [{ required: true, message: '内容不能为空', trigger: 'blur' }]
})
// 重置
const resetForm = (formEl) => {
  if (!formEl) return
  formEl.resetFields()
}
</script>

<template>
  <content-wrap title="添加站内信息">
    <el-form :model="form" :rules="rules" label-width="auto" style="max-width: 700px" ref="formRef">
      <el-form-item label="标题" prop="title">
        <el-input placeholder="请输入标题" v-model="form.title" />
      </el-form-item>
      <el-form-item label="类型" required prop="type">
        <el-select v-model="form.type">
          <el-option label="群发" value="group" />
          <el-option label="特定用户" value="refer" />
        </el-select>
      </el-form-item>
      <el-form-item label="内容" required prop="message">
        <el-input v-model="form.message" type="textarea" />
      </el-form-item>
      <el-form-item
        label="指定用户"
        required
        v-if="form.type == 'refer'"
        :rules="[{ required: true, message: '指定用户不能为空' }]"
      >
        <el-input placeholder="请输入指定用户手机号" v-model="searchId">
          <template #append>
            <el-button @click="handleSearch">查询</el-button>
          </template>
        </el-input>
        <div v-if="searchUserList.length">
          <el-tag v-for="item in searchUserList" @close="handleCloseTag" closable :key="item.id">
            {{ item.real_name }}
          </el-tag>
        </div>
      </el-form-item>
      <el-form-item>
        <div style="width: 100%; display: flex; justify-content: center">
          <el-button type="primary" @click="handleSubmit(formRef)">提交</el-button>
          <el-button @click="resetForm(formRef)">重置</el-button>
        </div>
      </el-form-item>
    </el-form>
  </content-wrap>
</template>

<style scoped lang="less"></style>
