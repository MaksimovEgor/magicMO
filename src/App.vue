<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import MainLayout from './layouts/MainLayout.vue'

const route = useRoute()

const layoutComponent = computed(() => {
  if (route.meta.layout === 'main') {
    return MainLayout
  }

  return MainLayout
})

const layoutProps = computed(() => ({
  heading: (route.meta.heading as string) ?? 'Magick Morning'
}))
</script>

<template>
  <component :is="layoutComponent" v-bind="layoutProps">
    <RouterView />
  </component>
</template>
