<template>
  <div class="baza-layout">
    <SideMenu />

    <main class="main-area">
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
            @keyup.enter="loadDatabase"
          />
          <button type="button" class="search-submit-btn" @click="loadDatabase">
            →
          </button>
        </div>
      </header>

      <section class="filters-row">
        <div class="filter-group">
          <label class="filter-label">Przedmiot</label>
          <select v-model="selectedSubject" class="pill-select" @change="loadDatabase">
            <option v-for="subj in subjects" :key="subj" :value="subj">
              {{ subj }}
            </option>
          </select>
        </div>

        <div class="filter-group">
          <label class="filter-label">Dział</label>
          <select v-model="selectedTopic" class="pill-select" @change="loadDatabase">
            <option v-for="top in topics" :key="top" :value="top">
              {{ top }}
            </option>
          </select>
        </div>

        <button type="button" class="btn-add-database"  @click="showAddModal = true">
          Dodaj do bazy
        </button>
      </section>


      <section class="columns-grid">
       
        <div class="category-card">
          <h2 class="category-title">Baza pytań otwartych</h2>
          <div class="items-stack">
            <div
              v-for="item in openQuestions"
              :key="item.id"
              class="item-pill"
              @click="openTask('pytanie', item.id)"
            >
              {{ item.title }}
            </div>
          </div>
          <div class="card-footer">
            <button type="button" class="see-more-btn" @click="router.push('/PytOtwarte')">
              zobacz więcej →
            </button>
          </div>
        </div>

    
        <div class="category-card">
          <h2 class="category-title">Baza quizów</h2>
          <div class="items-stack">
            <div
              v-for="item in quizzes"
              :key="item.id"
              class="item-pill"
              @click="openTask('quiz', item.id)"
            >
              {{ item.title }}
            </div>
          </div>
          <div class="card-footer">
            <button type="button" class="see-more-btn" @click="router.push('/Quizy')">
              zobacz więcej →
            </button>
          </div>
        </div>

       
        <div class="category-card">
          <h2 class="category-title">Baza fiszek</h2>
          <div class="items-stack">
            <div
              v-for="item in flashcards"
              :key="item.id"
              class="item-pill"
              @click="openTask('fiszki', item.id)"
            >
              {{ item.title }}
            </div>
          </div>
          <div class="card-footer">
            <button type="button" class="see-more-btn" @click="router.push('/Fiszki')">
              zobacz więcej →
            </button>
          </div>
        </div>
      </section>
    </main>
   <AddToDatabaseModal
  v-if="showAddModal"
  :is-open="showAddModal"
  :default-subject="selectedSubject"
  :default-topic="selectedTopic"
  @close="showAddModal = false"
  @created="loadDatabase"
/>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import SideMenu from '@/components/SideMenu.vue'
import AddToDatabaseModal from '@/components/AddToDatabaseModal.vue'
const router = useRouter()
const showAddModal = ref(false)

const searchQuery = ref('')
const selectedSubject = ref('Matematyka')
const selectedTopic = ref('Całki')

const subjects = ref(['Matematyka', 'Fizyka', 'Chemia', 'Język angielski'])
const topics = ref(['Całki', 'Pochodne', 'Granice', 'Trygonometria'])//???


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


const loadDatabase = () => {
  console.log('Filtry bazy:', {
    subject: selectedSubject.value,
    topic: selectedTopic.value,
    search: searchQuery.value
  })
 
}


const openTask = (type, taskId) => {
  console.log('Otworzono z bazy:', type, taskId)
  router.push(`/database/${type}/${taskId}`)
}

onMounted(() => {
  loadDatabase()
})
</script>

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

.main-area {
  flex: 1;
  margin-left: 95px;
  padding: 28px 36px 32px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.top-search-row {
  display: flex;
  align-items: center;
  gap: 28px;
}

.page-title { 
    font-size: 48px; 
    color: var(--purple); 
  }

.search-pill {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 12px;
  background-color: #f3e8f8;
  border: 1.5px solid #b8a8be;
  border-radius: 999px;
  padding: 10px 20px;
}

.search-star {
  width: 25px;
  height: 25px;
  color: var(--purple, #73557a);
}

.search-input {
  flex: 1;
  border: none;
  background: transparent;
  font-size: 25px;
  color: var(--purple, #73557a);
  outline: none;
}

.search-submit-btn {
  background: none;
  border: none;
  font-size: 20px;
  color: var(--purple, #73557a);
  cursor: pointer;
}

.filters-row {
  display: flex;
  align-items: center;
  gap: 24px;
}

.filter-group {
  display: flex;
  align-items: center;
  gap: 10px;
}

.filter-label {
  font-size: 30px;
  font-weight: 400;
}

.pill-select {
  background-color: #f3e8f8;
  border: 1.5px solid #b8a8be;
  border-radius: 999px;
  padding: 8px 28px 8px 16px;
  font-size: 25px;
  color: var(--purple, #73557a);
  outline: none;
  cursor: pointer;
}

.btn-add-database {
  margin-left: auto;
  background-color: #73557a;
  color: #ffffff;
  border: none;
  border-radius: 999px;
  padding: 10px 28px;
  font-size: 25px;
  cursor: pointer;
}

.columns-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  flex: 1;
}

.category-card {
  background-color: #efe6f2;
  border: 1.5px solid #b8a8be;
  border-radius: 22px;
  padding: 20px 18px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
}

.category-title {
  font-size: 25px;
  font-weight: 400;
  margin: 0 0 6px;
}

.items-stack {
  display: flex;
  flex-direction: column;
  gap: 14px;
  flex: 1;
}

.item-pill {
  background-color: #73557a;
  color: #ffffff;
  border-radius: 18px;
  min-height: 54px;
  padding: 12px 18px;
  display: flex;
  align-items: center;
  font-size: 15px;
  cursor: pointer;
}

.card-footer {
  display: flex;
  justify-content: flex-end;
}

.see-more-btn {
  background: none;
  border: none;
  font-size: 25px;
  font-weight: 450;
  color: var(--purple, #73557a);
  cursor: pointer;
}
</style>
