<script setup lang="ts">
import { ContentWrap } from '@/components/ContentWrap'
import { ref } from 'vue'
defineOptions({
  name: 'Online'
})
const form = ref({})
const handleSubmit = () => {}
</script>

<template>
  <content-wrap title="在线礼包">
    <el-form :model="form" label-width="auto" style="max-width: 600px">
      <el-form-item label="领取数量">
        <el-input v-model="form.name" placeholder="请输入领取数量" />
      </el-form-item>
      <el-form-item label="领取时间间隔">
        <el-input v-model="form.name" placeholder="请输入间隔时间">
          <template #append>秒</template>
        </el-input>
      </el-form-item>
      <el-form-item style="width: 100%; display: flex; justify-content: center">
        <el-button type="primary" @click="handleSubmit">提交</el-button>
        <el-button>取消</el-button>
      </el-form-item>
    </el-form>
  </content-wrap>
</template>

<style scoped lang="less"></style>
