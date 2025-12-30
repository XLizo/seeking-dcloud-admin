import { defineStore } from 'pinia'

import { getAdverType } from '@/api/ad'

export const useAdConfig = defineStore('adConfig', {
  state: () => {
    return {
      adviserType: undefined,
      adviserChannel: undefined
    }
  },
  getters: {
    getAdType(): string {
      return this.adviserType
    },
    getAdChannel(): string {
      return this.adviserChannel
    }
  },
  actions: {
    async setAdConfig() {
      const res = await getAdverType()
      this.adviserType = res.data.adver_type
      this.adviserChannel = res.data.adver_channel
    }
  },
  persist: true
})
