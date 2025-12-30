import { useAdConfig } from '@/store/modules/adConfig'
import { toRaw } from 'vue'

const adConfig = useAdConfig()
const addAdForm: FormType = {
  size: 200,
  column: [
    {
      label: '渠道',
      prop: 'channel',
      search: true,
      type: 'select',
      row: true,
      span: 20,

      props: {
        label: 'title',
        value: 'type'
      },
      dicData: toRaw(adConfig.getAdChannel)
    },
    {
      label: 'adpid',
      prop: 'app_id',
      row: true,
      span: 20
    },
    {
      label: '广告类型',
      prop: 'type',
      type: 'select',
      row: true,
      span: 20,
      props: {
        label: 'title',
        value: 'type'
      },
      dicData: toRaw(adConfig.getAdType)
    },
    {
      label: 'secret',
      prop: 'secret',
      span: 20,
      search: true,
      row: true
    }
  ]
}
export const adForm = {
  addAdForm
}
