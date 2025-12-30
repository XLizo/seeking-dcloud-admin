<script setup lang="ts">
import { ContentWrap } from '@/components/ContentWrap'
import userForm from '@/form/user'
import { userTen } from '@/api/user'
import { reactive, ref } from 'vue'

defineOptions({
  name: 'UpRelation'
})
const form: { userId: string } = reactive({
  userId: ''
})
const data = ref('')
const handleSubmit = (form, done) => {
  userTen(form).then((res) => {
    data.value = res.data
    done()
  })
}
</script>

<template>
  <ContentWrap :title="'上级查询'">
    <avue-form :option="userForm.upRelationForm" @submit="handleSubmit" v-model="form" />
    <div>查询结果: {{ data }}</div>
  </ContentWrap>
</template>

<style scoped lang="less"></style>
