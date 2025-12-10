<script setup lang="ts">
</script>

<template>
  <section class="tasks">
    <header class="tasks__header">
      <h2>Планирование</h2>
      <p class="tasks__subtitle">
        Управляй расписанием, создавай события и получай напоминания о важных задачах.
      </p>
    </header>

    <div class="tasks__grid">
      <article class="tasks__panel tasks__panel--calendar">
        <h3>Календарь</h3>
        <p>Интерактивный календарь будет здесь. Запланируй события и напоминания.</p>
      </article>

      <article class="tasks__panel tasks__panel--list">
        <h3>Список задач</h3>
        <p>Просматривай задачи по дням, статусам и приоритетам.</p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.tasks {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.tasks__header {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.tasks__subtitle {
  margin: 0;
  color: var(--text-muted);
}

.tasks__grid {
  display: grid;
  gap: 1.5rem;
  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
}

.tasks__panel {
  padding: 1.5rem;
  border-radius: 1rem;
  background: var(--surface-elevated);
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-sm);
}

@media (max-width: 960px) {
  .tasks__grid {
    grid-template-columns: 1fr;
  }
}
</style>
