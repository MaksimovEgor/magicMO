<script setup lang="ts">
</script>

<template>
  <section class="not-found">
    <h2>Страница не найдена</h2>
    <p>Возможно, ссылка устарела или страница была перемещена.</p>
    <RouterLink to="/" class="not-found__link">Вернуться на главную</RouterLink>
  </section>
</template>

<style scoped>
.not-found {
  display: grid;
  gap: 1rem;
  justify-items: start;
  padding: 2rem;
  border-radius: 1rem;
  background: var(--surface-elevated);
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-sm);
}

.not-found__link {
  color: var(--color-primary);
}
</style>
