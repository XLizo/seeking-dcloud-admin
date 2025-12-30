<script setup lang="ts">
import { ContentWrap } from '@/components/ContentWrap'
import '@wangeditor/editor/dist/css/style.css'
import { reactive, ref } from 'vue'
import { addNotice } from '@/api/index'
import { ElMessage } from 'element-plus' // 引入 css

defineOptions({
  name: 'Notice'
})
const text = ref('')
const options = {
  //普通上传地址
  // action: 'https://api.avuejs.com/imgupload',
  customConfig: {}, //wangEditor编辑的配置
  headers: {},
  data: {}
}
const form = reactive({
  show: '2'
})
const handleSubmit = async () => {
  const res = await addNotice({ content: text.value, show: form.show, state: 1 })
  if (res.code === 0) {
    ElMessage.success('发布成功')
  }
  text.value = ''
}
</script>

<template>
  <content-wrap :title="'发布公告'">
    <div style="margin: 20px">展示类型:</div>
    <el-select v-model="form.show" placeholder="请选择" style="margin-bottom: 20px">
      <el-option
        v-for="item in [
          { label: '每天一次', value: '1' },
          { label: '每个用户一次', value: '2' }
        ]"
        :key="item.value"
        :label="item.label"
        :value="item.value"
      />
    </el-select>
    <avue-ueditor v-model="text" v-bind="options" />
    <!--    提交按钮-->
    <div style="display: flex; margin: 20px"
      ><el-button type="primary" @click="handleSubmit">发布</el-button></div
    >
  </content-wrap>
</template>

<style scoped lang="less"></style>
