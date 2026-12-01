<script setup>
import { ref } from 'vue'

const searchQuery = ref('')
const selectedSubject = ref('Matematyka')
const selectedTopic = ref('Całki')

const subjects = ['Matematyka', 'Fizyka', 'Chemia', 'Język angielski']
const topics = ['Całki', 'Pochodne', 'Granice', 'Trygonometria']

const navItems = [
  { id: 'konto', label: 'Moje Konto', type: 'user' },
  { id: 'zbiory', label: 'Zbiory Zadań', type: 'star' },
  { id: 'grupy', label: 'Moje Grupy', type: 'star' },
  { id: 'kalendarz', label: 'Kalendarz', type: 'star' },
  { id: 'statystyki', label: 'Statystyki', type: 'star' }
]

const openQuestions = ref([
  { id: 1, title: '' },
  { id: 2, title: '' },
  { id: 3, title: '' },
  { id: 4, title: '' }
])

const quizzes = ref([
  { id: 1, title: '' },
  { id: 2, title: '' },
  { id: 3, title: '' },
  { id: 4, title: '' }
])

const flashcards = ref([
  { id: 1, title: '' },
  { id: 2, title: '' },
  { id: 3, title: '' },
  { id: 4, title: '' }
])
</script>

<template>
  <div class="baza-layout">
    <!-- LEWY PANEL NAWIGACYJNY (SIDEBAR) -->
    <aside class="sidebar">
      <div class="nav-list">
        <button
          v-for="item in navItems"
          :key="item.id"
          class="nav-item"
          type="button"
        >
          <div class="nav-icon-circle">
            <!-- Ikona użytkownika dla "Moje Konto" -->
            <svg v-if="item.type === 'user'" viewBox="0 0 24 24" fill="currentColor" class="icon-svg user-icon">
              <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
            </svg>
            <!-- Ikona gwiazdki dla pozostałych -->
            <svg v-else viewBox="0 0 24 24" fill="currentColor" class="icon-svg star-icon">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          </div>
          <span class="nav-label">{{ item.label }}</span>
        </button>
      </div>
    </aside>

    <!-- GŁÓWNA ZAWARTOŚĆ -->
    <main class="main-area">
      <!-- GÓRNY PASEK WYSZUKIWANIA -->
      <header class="top-search-row">
        <h1 class="page-title">Baza</h1>

        <div class="search-pill">
          <svg viewBox="0 0 24 24" fill="currentColor" class="search-star">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Wyszukaj"
            class="search-input"
          />
          <button type="button" class="search-submit-btn" aria-label="Szukaj">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="13 6 19 12 13 18" />
            </svg>
          </button>
        </div>
      </header>

      <!-- PASEK FILTRÓW I DODAWANIA -->
      <section class="filters-row">
        <div class="filter-group">
          <label class="filter-label" for="subject-select">Przedmiot</label>
          <div class="select-wrapper">
            <select id="subject-select" v-model="selectedSubject" class="pill-select">
              <option v-for="subj in subjects" :key="subj" :value="subj">
                {{ subj }}
              </option>
            </select>
            <span class="select-arrow">▼</span>
          </div>
        </div>

        <div class="filter-group">
          <label class="filter-label" for="topic-select">Dział</label>
          <div class="select-wrapper">
            <select id="topic-select" v-model="selectedTopic" class="pill-select">
              <option v-for="top in topics" :key="top" :value="top">
                {{ top }}
              </option>
            </select>
            <span class="select-arrow">▼</span>
          </div>
        </div>

        <button type="button" class="btn-add-database">
          Dodaj do bazy
        </button>
      </section>

      <!-- TRZY KOLUMNY BAZY -->
      <section class="columns-grid">
        <!-- KOLUMNA 1: Baza pytań otwartych -->
        <div class="category-card">
          <h2 class="category-title">Baza pytań otwartych</h2>
          <div class="items-stack">
            <div
              v-for="item in openQuestions"
              :key="item.id"
              class="item-pill"
            >
              {{ item.title }}
            </div>
          </div>
          <div class="card-footer">
            <button type="button" class="see-more-btn">
              <span>zobacz więcej</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="13 6 19 12 13 18" />
              </svg>
            </button>
          </div>
        </div>

        <!-- KOLUMNA 2: Baza quizów -->
        <div class="category-card">
          <h2 class="category-title">Baza quizów</h2>
          <div class="items-stack">
            <div
              v-for="item in quizzes"
              :key="item.id"
              class="item-pill"
            >
              {{ item.title }}
            </div>
          </div>
          <div class="card-footer">
            <button type="button" class="see-more-btn">
              <span>zobacz więcej</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="13 6 19 12 13 18" />
              </svg>
            </button>
          </div>
        </div>

        <!-- KOLUMNA 3: Baza fiszek -->
        <div class="category-card">
          <h2 class="category-title">Baza fiszek</h2>
          <div class="items-stack">
            <div
              v-for="item in flashcards"
              :key="item.id"
              class="item-pill"
            >
              {{ item.title }}
            </div>
          </div>
          <div class="card-footer">
            <button type="button" class="see-more-btn">
              <span>zobacz więcej</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="13 6 19 12 13 18" />
              </svg>
            </button>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped>
* {
  box-sizing: border-box;
  font-family: 'Sour Gummy', sans-serif;
}

.baza-layout {
  display: flex;
  min-height: 100vh;
  width: 100%;
  background-color: var(--beige, #faf5e8);
  color: var(--purple, #73557a);
}

/* LEWY PASEK BOCZNY */
.sidebar {
  width: 96px;
  background-color: #cfc4a3;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 130px 8px 24px;
  flex-shrink: 0;
}

.nav-list {
  display: flex;
  flex-direction: column;
  gap: 18px;
  width: 100%;
}

.nav-item {
  background: none;
  border: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  cursor: pointer;
  padding: 4px;
  transition: transform 0.15s;
}

.nav-item:hover {
  transform: translateY(-2px);
}

.nav-icon-circle {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background-color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.04);
}

.icon-svg {
  width: 24px;
  height: 24px;
}

.user-icon {
  color: #cfc4a3;
}

.star-icon {
  color: var(--purple, #73557a);
}

.nav-label {
  font-size: 11px;
  color: var(--purple, #73557a);
  text-align: center;
  line-height: 1.15;
}

/* GŁÓWNA ZAWARTOŚĆ */
.main-area {
  flex: 1;
  padding: 28px 42px 32px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* GÓRNY WIERSZ: TYTUŁ + WYSZUKIWARKA */
.top-search-row {
  display: flex;
  align-items: center;
  gap: 32px;
}

.page-title {
  font-size: 38px;
  font-weight: 700;
  color: var(--purple, #73557a);
  margin: 0;
  line-height: 1;
}

.search-pill {
  flex: 1;
  height: 46px;
  background-color: #f3e6f7;
  border: 1.5px solid var(--purple, #73557a);
  border-radius: 999px;
  display: flex;
  align-items: center;
  padding: 0 18px;
  gap: 12px;
}

.search-star {
  width: 18px;
  height: 18px;
  color: var(--purple, #73557a);
  flex-shrink: 0;
}

.search-input {
  flex: 1;
  border: none;
  background: transparent;
  outline: none;
  font-size: 16px;
  color: var(--purple, #73557a);
}

.search-input::placeholder {
  color: var(--purple, #73557a);
  opacity: 0.85;
}

.search-submit-btn {
  background: none;
  border: none;
  color: var(--purple, #73557a);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  transition: transform 0.15s;
}

.search-submit-btn svg {
  width: 22px;
  height: 22px;
}

.search-submit-btn:hover {
  transform: translateX(3px);
}

/* WIERSZ FILTRÓW */
.filters-row {
  display: flex;
  align-items: center;
  gap: 24px;
}

.filter-group {
  display: flex;
  align-items: center;
  gap: 12px;
}

.filter-label {
  font-size: 16px;
  color: var(--purple, #73557a);
}

.select-wrapper {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.pill-select {
  appearance: none;
  -webkit-appearance: none;
  background-color: #f3e6f7;
  border: 1.5px solid var(--purple, #73557a);
  border-radius: 999px;
  padding: 8px 40px 8px 20px;
  font-size: 15px;
  color: var(--purple, #73557a);
  min-width: 215px;
  cursor: pointer;
  outline: none;
}

.select-arrow {
  position: absolute;
  right: 16px;
  font-size: 12px;
  color: var(--purple, #73557a);
  pointer-events: none;
}

.btn-add-database {
  margin-left: auto;
  background-color: var(--purple, #73557a);
  color: #ffffff;
  border: none;
  border-radius: 999px;
  padding: 10px 36px;
  font-size: 16px;
  cursor: pointer;
  min-width: 260px;
  transition: filter 0.15s, transform 0.15s;
}

.btn-add-database:hover {
  filter: brightness(1.08);
  transform: translateY(-1px);
}

/* TRZY KOLUMNY */
.columns-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  flex: 1;
}

.category-card {
  background-color: #f3e6f7;
  border: 1.5px solid var(--purple, #73557a);
  border-radius: 34px;
  padding: 22px 20px 16px;
  display: flex;
  flex-direction: column;
}

.category-title {
  font-size: 18px;
  font-weight: 500;
  color: var(--purple, #73557a);
  margin: 0 0 18px 8px;
}

.items-stack {
  display: flex;
  flex-direction: column;
  gap: 14px;
  flex: 1;
}

.item-pill {
  background-color: var(--purple, #73557a);
  color: #ffffff;
  border-radius: 26px;
  height: 76px;
  padding: 16px 22px;
  display: flex;
  align-items: center;
  font-size: 16px;
  cursor: pointer;
  transition: transform 0.15s, filter 0.15s;
}

.item-pill:hover {
  transform: translateY(-2px);
  filter: brightness(1.06);
}

.card-footer {
  display: flex;
  justify-content: flex-end;
  margin-top: 14px;
}

.see-more-btn {
  background: none;
  border: none;
  color: var(--purple, #73557a);
  font-size: 14px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 4px 6px;
  transition: transform 0.15s;
}

.see-more-btn svg {
  width: 18px;
  height: 18px;
}

.see-more-btn:hover {
  transform: translateX(3px);
}

@media (max-width: 1050px) {
  .filters-row {
    flex-wrap: wrap;
  }
  .btn-add-database {
    margin-left: 0;
  }
  .columns-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 700px) {
  .baza-layout {
    flex-direction: column;
  }
  .sidebar {
    width: 100%;
    padding: 16px;
  }
  .nav-list {
    flex-direction: row;
    justify-content: space-around;
  }
  .main-area {
    padding: 20px;
  }
  .top-search-row {
    flex-direction: column;
    align-items: stretch;
    gap: 16px;
  }
}
</style>
