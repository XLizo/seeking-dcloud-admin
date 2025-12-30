<script setup lang="ts">
import XTable from '@/components/xTable/index.vue'
import settingCrud from '@/crud/setting'
import { adList, delAd, getAdverType } from '@/api/ad'
import { onMounted, ref } from 'vue'
import { useAdConfig } from '@/store/modules/adConfig'

defineOptions({
  name: 'AdSetting'
})
const adConfig = useAdConfig()
onMounted(() => {
  adConfig.setAdConfig()
})
</script>

<template>
  <x-table
    :title="'广告设置'"
    :on-load-fun="adList"
    :del-action="delAd"
    :crud-from="settingCrud.ad"
  />
</template>

<style scoped lang="less"></style>
