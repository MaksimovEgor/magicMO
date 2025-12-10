<script setup lang="ts">
</script>

<template>
  <section class="home">
    <header class="home__hero">
      <h2 class="home__title">Добро пожаловать в Magick Morning</h2>
      <p class="home__subtitle">
        Твой центр управления осознанностью: следи за задачами, веди дневник и возвращайся к саммари, чтобы
        оставаться на курсе.
      </p>
    </header>

    <div class="home__grid">
      <article class="home__card">
        <h3>Сегодня</h3>
        <p>Краткий обзор задач, заметок и напоминаний на текущий день.</p>
      </article>
      <article class="home__card">
        <h3>Последние заметки</h3>
        <p>Список последних записей дневника, которые стоит перечитать.</p>
      </article>
      <article class="home__card">
        <h3>Саммари недели</h3>
        <p>Автоматически сгенерированные выводы и наблюдения по прошедшим дням.</p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.home__hero {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.home__title {
  margin: 0;
  font-size: 2rem;
  font-weight: 700;
}

.home__subtitle {
  margin: 0;
  color: var(--text-muted);
  max-width: 48ch;
}

.home__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.25rem;
}

.home__card {
  padding: 1.25rem;
  border-radius: 1rem;
  background: var(--surface-raised);
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-sm);
}

.home__card h3 {
  margin-top: 0;
}
</style>
