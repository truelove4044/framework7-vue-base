<template>
  <f7-app v-bind="f7params">
    <f7-view main class="safe-areas" url="/"></f7-view>
  </f7-app>
</template>
<script>
  import { ref, onMounted } from 'vue'
  import { f7, f7ready } from 'framework7-vue'

  import routes from '../js/routes.js'
  import store from '../js/store'

  export default {
    setup() {
      const f7params = {
        name: 'framework7_vue_base',
        theme: 'auto',
        store: store,
        routes: routes
      }

      onMounted(() => {
        f7ready(() => {})
      })

      return {
        f7params
      }
    }
  }
</script>
