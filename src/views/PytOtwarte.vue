<script setup>
import { ref, computed, onMounted } from 'vue'
import SideMenu from '@/components/SideMenu.vue'

//BACKEND
const questions = ref([])
const isLoading = ref(false)
const error = ref(null)

// Filtry i stan UI
const searchQuery = ref('')
const selectedSubject = ref('Matematyka')
const selectedTopic = ref('Całki')
const flippedIds = ref([])

// BACKEND
const fetchQuestions = async () => {
  isLoading.value = true
  error.value = null
  try {
    // API
  } catch (e) {
    error.value = 'Nie udało się pobrać zadań z bazy.'
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  fetchQuestions()
})

const filteredQuestions = computed(() => {
  return questions.value.filter(item => {
    const matchesSubject = !selectedSubject.value || item.subject === selectedSubject.value
    const matchesTopic = !selectedTopic.value || item.topic === selectedTopic.value
    const matchesSearch = !searchQuery.value ||
      item.question?.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      item.answer?.toLowerCase().includes(searchQuery.value.toLowerCase())
    return matchesSubject && matchesTopic && matchesSearch
  })
})

const toggleCard = (id) => {
  if (flippedIds.value.includes(id)) {
    flippedIds.value = flippedIds.value.filter(item => item !== id)
  } else {
    flippedIds.value.push(id)
  }
}

const toggleFavorite = (item) => {
  item.isFavorite = !item.isFavorite
  // zapis zmiany ulubionych w bazie
}
</script>

<template>
  <div class="page-layout">
   
    <SideMenu />

  
    <main class="main-area">
    
      <div class="top-row">
        <h1 class="page-title">Pytania otwarte</h1>
        <div class="search-pill">
          <span class="search-star">★</span>
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Wyszukaj"
            class="search-input"
          />
          <span class="search-arrow">→</span>
        </div>
      </div>

     
      <div class="filters-row">
        <div class="filter-group">
          <label>Przedmiot</label>
          <select v-model="selectedSubject" class="filter-select">
            <option value="Matematyka">Matematyka</option>
            <option value="Fizyka">Fizyka</option>
            <option value="Chemia">Chemia</option>
          </select>
        </div>

        <div class="filter-group">
          <label>Dział</label>
          <select v-model="selectedTopic" class="filter-select">
            <option value="Całki">Całki</option>
            <option value="Pochodne">Pochodne</option>
            <option value="Granice">Granice</option>
          </select>
        </div>

        <button class="btn-add-base" type="button">
          Dodaj do bazy
        </button>
      </div>

      
      <div v-if="isLoading" class="empty-state">
        Ładowanie zadań z bazy...
      </div>

      <div v-else-if="error" class="empty-state error">
        {{ error }}
      </div>

      <div v-else-if="filteredQuestions.length === 0" class="empty-state">
        Brak zadań w bazie dla wybranych filtrów.
      </div>

      <div v-else class="cards-grid">
        <div
          v-for="item in filteredQuestions"
          :key="item.id"
          class="question-card"
          :class="{ flipped: flippedIds.includes(item.id) }"
          @click="toggleCard(item.id)"
        >
          <div class="card-body">
            <span class="card-path">{{ item.subject }} >> {{ item.topic }}</span>
            <p class="card-content">
              {{ flippedIds.includes(item.id) ? item.answer : item.question }}
            </p>
          </div>

          <div class="card-footer" @click.stop>
            <button
              class="star-btn"
              :class="{ active: item.isFavorite }"
              @click="toggleFavorite(item)"
            >
              ★
            </button>
            <div class="rating-stars">
              <span class="star-icon">★</span>
              <span class="star-icon">★</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
* {
  box-sizing: border-box;
  font-family: 'Sour Gummy', sans-serif;
  color: var(--purple, #6a4973);
}

.page-layout {
  display: flex;
  min-height: 100vh;
  background-color: var(--beige, #f7f3e8);
}


.main-area {
  flex: 1;
  margin-left: 100px; 
  padding: 28px 40px;
}

.top-row {
  display: flex;
  align-items: center;
  gap: 28px;
  margin-bottom: 22px;
}

.page-title {
  font-size: 38px;
  margin: 0;
  white-space: nowrap;
}

.search-pill {
  flex: 1;
  display: flex;
  align-items: center;
  background-color: #f3e8f8;
  border: 1.5px solid var(--purple, #6a4973);
  border-radius: 999px;
  padding: 8px 20px;
  gap: 12px;
}

.search-input {
  flex: 1;
  border: none;
  background: transparent;
  outline: none;
  font-size: 16px;
}


.filters-row {
  display: flex;
  align-items: center;
  gap: 24px;
  margin-bottom: 28px;
  flex-wrap: wrap;
}

.filter-group {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 16px;
}

.filter-select {
  background-color: #f3e8f8;
  border: 1.5px solid var(--purple, #6a4973);
  border-radius: 999px;
  padding: 8px 24px;
  font-size: 15px;
  min-width: 210px;
  cursor: pointer;
}

.btn-add-base {
  margin-left: auto;
  background-color: var(--purple, #6a4973);
  color: #ffffff;
  border: none;
  border-radius: 999px;
  padding: 10px 44px;
  font-size: 16px;
  cursor: pointer;
}

.empty-state {
  background-color: #f3e8f8;
  border: 2px dashed var(--purple, #6a4973);
  border-radius: 24px;
  padding: 60px 24px;
  text-align: center;
  font-size: 18px;
  opacity: 0.85;
}


.cards-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.question-card {
  background-color: #775382;
  border: 1.5px solid var(--purple, #6a4973);
  border-radius: 22px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 210px;
  cursor: pointer;
  transition: transform 0.15s;
}

.question-card:hover {
  transform: translateY(-3px);
}

.card-body {
  padding: 16px 20px;
}

.card-path {
  display: block;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.75);
  margin-bottom: 8px;
}

.card-content {
  color: #ffffff;
  font-size: 15px;
  line-height: 1.4;
  margin: 0;
}

.question-card.flipped {
  background-color: #f8effc;
}

.question-card.flipped .card-path {
  color: rgba(106, 73, 115, 0.65);
}

.question-card.flipped .card-content {
  color: var(--purple, #6a4973);
}

.card-footer {
  background-color: #f3e8f8;
  padding: 8px 18px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.star-btn {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  padding: 0;
}

.rating-stars {
  display: flex;
  gap: 4px;
  font-size: 24px;
}

@media (max-width: 960px) {
  .cards-grid {
    grid-template-columns: 1fr;
  }
  .btn-add-base {
    margin-left: 0;
  }
}
</style>
