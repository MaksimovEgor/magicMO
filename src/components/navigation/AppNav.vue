<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

interface NavLink {
  name: string
  label: string
  to: string
}

const links: NavLink[] = [
  { name: 'home', label: 'Главная', to: '/' },
  { name: 'journal', label: 'Дневник', to: '/journal' },
  { name: 'tasks', label: 'Планирование', to: '/tasks' },
  { name: 'summaries', label: 'Саммари', to: '/summaries' }
]

const route = useRoute()

const activeName = computed(() => String(route.name ?? ''))
</script>

<template>
  <nav class="app-nav">
    <RouterLink
      v-for="link in links"
      :key="link.name"
      :to="link.to"
      class="app-nav__link"
      :class="{ 'app-nav__link--active': link.name === activeName }"
    >
      {{ link.label }}
    </RouterLink>
  </nav>
</template>

<style scoped>
.app-nav {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.app-nav__link {
  border-radius: 0.75rem;
  padding: 0.75rem 1rem;
  color: inherit;
  background: transparent;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.app-nav__link:hover {
  background-color: rgba(255, 255, 255, 0.08);
}

.app-nav__link--active {
  color: var(--color-primary);
  background: rgba(99, 102, 241, 0.12);
}

@media (max-width: 768px) {
  .app-nav {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }

  .app-nav__link {
    flex: 1 1 auto;
    text-align: center;
  }
}
</style>
