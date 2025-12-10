<script setup lang="ts">
</script>

<template>
  <section class="journal">
    <header class="journal__header">
      <h2>Дневник</h2>
      <p class="journal__subtitle">Создавай заметки, отслеживай настроение и возвращайся к важным инсайтам.</p>
    </header>

    <div class="journal__content">
      <div class="journal__empty">
        <p>Здесь появятся твои записи. Начни с добавления первой заметки.</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.journal {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.journal__header {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.journal__subtitle {
  margin: 0;
  color: var(--text-muted);
}

.journal__content {
  min-height: 220px;
  border-radius: 1rem;
  background: var(--surface-elevated);
  border: 1px solid var(--border-subtle);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}

.journal__empty {
  text-align: center;
  color: var(--text-muted);
}
</style>
