<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import SideMenu from '@/components/SideMenu.vue'

const router = useRouter()

const email = ref('jan.kowalski@example.com')

const form = ref({
  firstName: '',
  lastName: '',
  username: ''
})

const handleSubmit = () => {
  console.log('Zapisywanie danych:', form.value)

  // router.push('/')
}
</script>

<template>
  <SideMenu></SideMenu>

  <div class="container">
  
    <div class="bg-decorations" aria-hidden="true">
      <span class="deco item-0">0</span>
      <span class="deco item-7">7</span>
      <span class="deco item-3">3</span>
      <span class="deco item-4">4</span>
      <span class="deco item-5">5</span>
      <span class="deco item-9">9</span>
      <span class="deco item-2">2</span>
      <span class="deco item-8">8</span>
      <span class="deco item-6">6</span>
      <span class="deco item-1">1</span>
    </div>

    <div class="form-wrapper">
      <div class="page-title">EDYTUJ KONTO</div>
      <div class="email-subtitle">{{ email }}</div>

      <form @submit.prevent="handleSubmit" class="edit-form">
        <div class="input-pill">
          <svg class="user-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
          </svg>
          <input
            v-model="form.firstName"
            type="text"
            placeholder="Imię"
            required
          />
        </div>

        <div class="input-pill">
          <svg class="user-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
          </svg>
          <input
            v-model="form.lastName"
            type="text"
            placeholder="Nazwisko"
            required
          />
        </div>

        <div class="input-pill">
          <svg class="user-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
          </svg>
          <input
            v-model="form.username"
            type="text"
            placeholder="nazwa użytkownika"
            required
          />
        </div>

        <button type="submit" class="btn-save">ZAPISZ</button>
      </form>
    </div>
  </div>
</template>

<style scoped>
*, body {
  color: var(--purple);
  font-size: 18px;
  font-family: 'Sour Gummy', sans-serif;
}

.container {
  position: relative;
  background: var(--beige);
  margin-left: 65px;
  width: calc(100% - 65px);
  min-height: 100vh;
  padding: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.form-wrapper {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 450px;
  text-align: center;
}

.page-title {
  font-size: 42px;
  color: var(--pink);
  line-height: 1.1;
  margin-bottom: 6px;
}

.email-subtitle {
  font-size: 16px;
  opacity: 0.8;
  margin-bottom: 28px;
}

.edit-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.input-pill {
  display: flex;
  align-items: center;
  background-color: #ebe2c8; 
  border: 2px solid #9c9278;
  border-radius: 40px;
  height: 54px;
  padding: 0 22px;
  transition: border-color 0.2s;
}

.input-pill:focus-within {
  border-color: var(--purple);
}

.user-icon {
  width: 22px;
  height: 22px;
  color: #b5ab92;
  margin-right: 12px;
  flex-shrink: 0;
}

.input-pill input {
  width: 100%;
  border: none;
  background: transparent;
  outline: none;
  font-size: 18px;
  font-family: 'Sour Gummy', sans-serif;
}

.input-pill input::placeholder {
  color: var(--purple);
  opacity: 0.7;
}

.btn-save {
  margin-top: 8px;
  height: 54px;
  border-radius: 40px;
  border: none;
  background-color: #b7ae8e;
  color: #ffffff;
  font-size: 20px;
  cursor: pointer;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
  transition: transform 0.1s, border-bottom 0.1s;
}

.btn-save:hover {
  border-bottom: 5px solid var(--purple);
}

.btn-save:active {
  transform: scale(0.99);
}


.bg-decorations {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 1;
}

.deco {
  position: absolute;
  font-size: 32px;
  opacity: 0.75;
}

.item-0 { top: 42%; left: 15%; color: #b7ae8e; }
.item-7 { top: 53%; left: 6%; color: #6e685f; }
.item-3 { bottom: 10%; left: 12%; color: #f2be85; }
.item-4 { bottom: 26%; left: 26%; color: var(--pink); }
.item-5 { bottom: 8%; left: 33%; color: var(--light-blue); }
.item-9 { top: 45%; right: 15%; color: #b7ae8e; }
.item-2 { top: 55%; right: 4%; color: var(--pink); }
.item-8 { bottom: 24%; right: 6%; color: #b7ae8e; }
.item-6 { bottom: 20%; right: 20%; color: #f2be85; }
.item-1 { bottom: 6%; right: 17%; color: var(--pink); }

@media (max-width: 768px) {
  .bg-decorations {
    display: none;
  }
}
</style>
