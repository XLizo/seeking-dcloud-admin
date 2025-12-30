<script setup lang="ts">
import XTable from '@/components/xTable/index.vue'
import setting from '@/api/setting'
import settingCrud from '@/crud/setting'
import { onMounted, ref } from 'vue'

const prop = ref([])
onMounted(async () => {
  prop.value = await settingCrud.pool()
  console.log(prop.value)
})
</script>

<template>
  <x-table
    :title="'奖金池配置'"
    :on-load-fun="setting.poolList"
    :crud-from="prop"
    :del-action="setting.delPool"
  />
</template>

<style scoped lang="less"></style>
