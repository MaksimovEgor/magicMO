<script setup lang="ts">
import AppNav from '@/components/navigation/AppNav.vue'

const props = withDefaults(
  defineProps<{
    heading?: string
  }>(),
  {
    heading: 'Доброе утро'
  }
)
</script>

<template>
  <div class="layout">
    <aside class="layout__sidebar">
      <div class="layout__brand">
        <span class="layout__logo">✨</span>
        <div>
          <h1 class="layout__title">Magick Morning</h1>
          <p class="layout__subtitle">Осознанный дневник</p>
        </div>
      </div>
      <AppNav />
    </aside>

    <div class="layout__main">
      <header class="layout__header">
        <slot name="header">
          <h2 class="layout__heading">{{ props.heading }}</h2>
        </slot>
      </header>

      <main class="layout__content">
        <slot />
      </main>
    </div>
  </div>
</template>

<style scoped>
.layout {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 260px 1fr;
  background: var(--surface-muted);
}

.layout__sidebar {
  padding: 2rem 1.5rem;
  background: var(--surface-elevated);
  border-right: 1px solid var(--border-subtle);
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.layout__brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.layout__logo {
  font-size: 2rem;
}

.layout__title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
}

.layout__subtitle {
  margin: 0;
  color: var(--text-muted);
  font-size: 0.9rem;
}

.layout__main {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.layout__header {
  padding: 1.5rem 2rem 0 2rem;
}

.layout__heading {
  margin: 0;
  font-size: 1.5rem;
}

.layout__content {
  flex: 1;
  padding: 2rem;
}

@media (max-width: 960px) {
  .layout {
    grid-template-columns: 1fr;
  }

  .layout__sidebar {
    border-right: none;
    border-bottom: 1px solid var(--border-subtle);
  }

  .layout__main {
    min-height: auto;
  }
}
</style>
