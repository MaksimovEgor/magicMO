<script setup lang="ts">
</script>

<template>
  <section class="summaries">
    <header class="summaries__header">
      <h2>Саммари</h2>
      <p class="summaries__subtitle">
        Получай сжатые выводы из дневника, чтобы быстро вспомнить ключевые моменты и инсайты.
      </p>
    </header>

    <div class="summaries__content">
      <article class="summaries__card">
        <h3>Недавние саммари</h3>
        <p>Здесь появятся автоматически сгенерированные выдержки и выводы.</p>
      </article>
      <article class="summaries__card">
        <h3>Запросить новое саммари</h3>
        <p>Выбери диапазон и получи свежий обзор событий и заметок.</p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.summaries {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.summaries__header {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.summaries__subtitle {
  margin: 0;
  color: var(--text-muted);
}

.summaries__content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.5rem;
}

.summaries__card {
  padding: 1.5rem;
  border-radius: 1rem;
  background: var(--surface-elevated);
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-sm);
}

.summaries__card h3 {
  margin-top: 0;
}
</style>
