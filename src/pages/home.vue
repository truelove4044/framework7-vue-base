<template>
  <f7-page name="home">
    <!-- Top Navbar -->
    <f7-navbar>
      <f7-nav-title>App Title</f7-nav-title>
    </f7-navbar>
    <!-- Toolbar-->
    <f7-toolbar bottom>
      <f7-link>Left Link</f7-link>
      <f7-link>Right Link</f7-link>
    </f7-toolbar>
    <!-- page content  -->
    <f7-block>
      <f7-button fill @click="openAlert">開啟 Alert</f7-button>
      <f7-button fill class="margin-top" @click="openConfirm">開啟 Confirm</f7-button>
    </f7-block>
  </f7-page>
</template>

<script setup>
  import { useDialog } from '@/composables/useDialog'

  const { showAlert, showConfirm } = useDialog()

  const openAlert = async () => {
    await showAlert('這是一個 Alert 範例')
  }

  const openConfirm = async () => {
    const confirmed = await showConfirm('是否要繼續執行？')
    await showAlert(confirmed ? '你按了確認' : '你按了取消')
  }
</script>
