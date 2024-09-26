<script lang="ts" setup>
import { ContentWrap } from '@/components/ContentWrap'
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { formatTime } from '@/utils'
import { userGold } from '@/api/user'
import userCurd from '@/crud/user'
import { fundConfig } from '@/api/log'
import userForm from '@/form/user'
import { useRouter } from 'vue-router'
import { userUnban, changeDirect, whiteAdd, whiteDelete } from '../../api/user/index'
import { userAlipay } from '../../api/user/index'
import { ElMessageBox } from 'element-plus'
const router = useRouter()
defineOptions({
  name: 'XTable'
})
const props = defineProps({
  title: {
    type: String,
    default: '标题'
  },
  crudFrom: {
    type: Object
  },
  onLoadFun: {
    type: Function,
    default: () => 0
  },
  isFirst: {
    // 首次是否获取数据
    type: Boolean,
    default: false
  },
  handleSelect: {
    // 多选
    type: Function
  },
  delText: {
    type: String,
    default: '删除'
  },
  delAction: {
    type: Function,
    default: () => 0
  }
})
const addWhiteModal = ref(false)
const firstFlag = ref(false)
firstFlag.value = props.isFirst
const form = reactive({
  param: {}
})
const data = reactive<dataType>({
  list: [],
  page: {
    pageSize: 10,
    currentPage: 1,
    total: 0
  }
})
const getData = async (param, done?) => {
  const _res = await props.onLoadFun({
    ...param,
    page: data.page.currentPage,
    pageSize: data.page.pageSize
  })
  const res = _res.data
  data.list = res.list
  data.page.pageSize = res.pageSize
  data.page.currentPage = res.currentPage
  data.page.total = res.total
  done && done()
}

firstFlag.value && getData({ ...form.param })
firstFlag.value = false
const selectList = ref({})
const selectform = reactive({
  userId: ''
})
const selectionChange = (val) => {
  selectList.value = val
  let mapList = val.map((item) => item.userId)
  // 去重
  mapList = new Set(mapList)
  selectform.userId = [...mapList].join(',')
}
const dialogVisible = ref(false)
// 信息展示
const showDetail = ref(false)
const dTitle = ref('')
const userId = ref('')
// 元宝信息获取
const userStatistic = reactive({
  propNum: '',
  list: []
})
const saveAction = (form, loading, done) => {
  console.log(form)
  whiteAdd({ userId: form.userId, battleLevel: form.BattleLevel }).then((res) => {
    loading()
    if (res.code === 0) {
      ElMessage.success('添加成功')
      getData()
    } else {
      ElMessage.error(res.msg)
    }
    done()
  })
}
const getUserStatistic = async (userId) => {
  const res = await userGold({ userId: userId })
  if (res.code === 0) {
    userStatistic.propNum = res.data.propNum
    userStatistic.list = res.data.list
  }
}
const handleDel = async () => {
  if (elText.value === '封禁') {
    const res = await props.delAction({ userIds: selectform.userId })
    if (res.code === 0) {
      ElMessage.success('成功')
      dialogVisible.value = false
      await getData({ ...form.param })
    } else {
      ElMessage.error(res.msg)
      dialogVisible.value = false
    }
  } else {
    const res = await userUnban({ userIds: selectform.userId })
    if (res.code === 0) {
      ElMessage.success('成功')
      dialogVisible.value = false
      await getData({ ...form.param })
    } else {
      ElMessage.error(res.msg)
      dialogVisible.value = false
    }
  }
}
const config = ref({})
const fundName = ref({})
const getConfig = async () => {
  const res = await fundConfig()
  config.value = res.data.condition.operateType
}
const elText = ref('')
if (props.title === '用户列表') {
  getConfig()
}
const nickname = ref('')
const propModal = ref(false)
// 道具充值
const propForm: { userId; propId; propNum } = reactive({
  userId: '',
  propId: '',
  propNum: ''
})
const clear = () => {
  propForm.userId = ''
  propForm.propId = ''
  propForm.propNum = ''
}
const handlePropSubmit = () => {
  dialogVisible.value = false
  userProp({ ...form }).then((res) => {
    if (res.code === 0) {
      ElMessage.success('设置成功')
      clear()
    }
  })
}
const showConfirm = ref(false)
const userInfo = reactive({
  alipayAccount: '',
  userId: '',
  newInviteUserId: ''
})
const toProp = (row) => {
  router.push({ name: 'UserPropSetting', query: { userId: row.userId } })
}
// 设置支付宝账号
const setAliShow = ref(false)
const handleSet = async () => {
  const res = await userAlipay({
    key: 'alipay_account',
    value: userInfo.alipayAccount,
    userId: userInfo.userId
  })
  if (res.code === 0) {
    ElMessage.success('设置成功')
    getData()
    setAliShow.value = false
  } else {
    console.error(res.msg)
  }
}
// 变更直推
const changeD = ref(false)
// 变更直推id表单
const changeDForm = ref('')
const handleChangeD = async () => {
  const res = await changeDirect({
    key: formatTime(new Date(), 'yyyyMMddHHmm'),
    userId: userInfo.userId,
    newInviteUserId: userInfo.newInviteUserId
  })
  if (res.code === 0) {
    ElMessage.success('修改成功')
    getData()
    setAliShow.value = false
  } else {
    console.error(res.msg)
  }
}
const whiteForm = reactive({
  userId: '',
  battleLevel: ''
})
const addWhite = async () => {
  const res = await whiteAdd({ ...whiteForm })
  if (res.code === 0) {
    ElMessage.success('添加成功')
    getData()
  } else {
    ElMessage.error(res.msg)
  }
}

const rowDel = async (form) => {
  console.log(form)
  ElMessageBox.confirm('确认要删除该数据吗?', '删除提示', {
    type: 'warning'
  }).then(() => {
    whiteDelete({ id: form.id }).then((res) => {
      if (res.code === 0) {
        ElMessage.success('删除成功')
        getData()
      } else {
        ElMessage.error(res.msg)
      }
    })
  })
}
</script>

<template>
  <ContentWrap :title="title">
    <avue-crud
      :option="crudFrom"
      :data="data?.list"
      v-model:page="data.page"
      @row-save="saveAction"
      @on-load="getData"
      @search-change="getData"
      @selection-change="selectionChange"
      @row-del="rowDel"
      ref="crud"
    />
  </ContentWrap>
</template>

<style scoped lang="less"></style>
