<script setup lang="ts">
import XTable from '@/components/xTable/index.vue'
import settingCrud from '@/crud/setting'
import setting from '@/api/setting'
</script>

<template>
  <x-table
    :title="'仙树等级配置'"
    :crud-from="settingCrud.treeLevel"
    :is-first="true"
    :page="false"
    :on-load-fun="setting.getTreeLevelList"
  />
</template>

<style scoped lang="less"></style>
