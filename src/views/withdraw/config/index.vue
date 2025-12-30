<script setup lang="ts">
import { ContentWrap } from '@/components/ContentWrap'
import { reactive, ref, watch } from 'vue'
import { withdrawConfig, withdrawConfigFee, withdrawConfigList } from '@/api/withdraw'
import { ElMessage } from 'element-plus'
import XTable from '@/components/xTable/index.vue'
import { withdrawCrud } from '@/crud/withdraw'
defineOptions({
  name: 'WithdrawConfig'
})
const form = reactive({
  is_case: false
})
const is_case = ref(null)
const is_first = ref(true)
watch(is_case, async (value) => {
  if (is_first.value) {
    is_first.value = false
    return
  }
  const res = await withdrawConfig({ is_case: Number(value) })
})
const getData = async () => {
  const res = await withdrawConfigList()
  is_case.value = Boolean(res.data)
}
getData()
</script>

<template>
  <content-wrap :title="'提现配置'">
    是否开启提现功能: <el-switch style="margin-left: 10px" v-model="is_case" />
    <x-table
      :title="'提现配置列表'"
      :crud-from="withdrawCrud.withdrawConfig"
      :on-load-fun="withdrawConfigFee"
    />
  </content-wrap>
</template>

<style scoped lang="less"></style>
