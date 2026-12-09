<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const packages = [
  {
    name: 'UCZEŃ START',
    price: 'ZA DARMO',
    features: [
      '5 h darmowej nauki w miesiącu',
      '2 własne zestawy fiszek lub quizów w miesiącu',
      'brak możliwości współpracy z korepetytorem',
    ],
  },
  {
    name: 'UCZEŃ PRO',
    price: '99 zł/mies',
    features: [
      'nielimitowany czas nauki i brak ograniczeń godzinowych',
      'nielimitowane tworzenie własnych fiszek i quizów do nauki',
      'odbieranie zadań i współpraca z korepetytorem',
    ],
  },
  {
    name: 'KOREPETYTOR PRO',
    price: '699 zł/mies',
    features: [
      'tworzenie grup i zarządzanie uczniami w jednym miejscu',
      'przydzielanie zadań (wysyłanie quizów i fiszek z bazy lub własnych)',
      'monitorowanie postępów i sprawdzanie wyników prac domowych',
      'nielimitowana liczba uczniów',
    ],
  },
]

const selectPackage = (pkg) => {
  localStorage.setItem('selectedPackage', pkg.name)
  router.push('/rejestracja') //ew, logowanie? musi nas tu wysyłac do logowania lub rejrstracji, nastepnie wracać nas na strone "PurchaseData"
}
</script>

<template>
  <div class="packages-container">
    <div class="decorations">
      <span class="deco num-7">7</span>
      <span class="deco num-3">3</span>
      <span class="deco num-5">5</span>
      <span class="deco num-1">1</span>
      <span class="deco num-2">2</span>
    </div>

    <main class="content-wrapper">
      <h1 class="page-title">WYBIERZ PAKIET</h1>

      <div class="cards-grid">
        <article v-for="pkg in packages" :key="pkg.name" class="package-card">
          <div class="card-top">
            <h2 class="package-name">{{ pkg.name }}</h2>

            <ul class="features-list">
              <li v-for="(feat, idx) in pkg.features" :key="idx">
                <svg class="star-bullet" viewBox="0 0 24 24" fill="currentColor">
                  <path
                    d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                  />
                </svg>
                <span>{{ feat }}</span>
              </li>
            </ul>
          </div>

          <button class="price-btn" @click="selectPackage(pkg)">
            {{ pkg.price }}
          </button>
        </article>
      </div>
    </main>
  </div>
</template>

<style scoped>
* {
  box-sizing: border-box;
  font-family: 'Sour Gummy', sans-serif;
}

.packages-container {
  position: relative;
  width: 100%;
  min-height: 100vh;
  background-color: var(--beige, #f7f3e8);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48px 32px;
  overflow: hidden;
}

.content-wrapper {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 1120px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.page-title {
  color: #e48f94;
  font-size: 38px;
  font-weight: 700;
  letter-spacing: 1px;
  margin: 0 0 42px;
  text-align: center;
}

.cards-grid {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
  align-items: stretch;
}

.package-card {
  background-color: #ebe2c8;
  border-radius: 28px;
  padding: 36px 28px 28px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 490px;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.package-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 24px rgba(74, 59, 92, 0.08);
}

.package-name {
  color: var(--purple, #4a3b5c);
  font-size: 26px;
  font-weight: 600;
  text-align: center;
  margin: 0 0 28px;
}

.features-list {
  list-style: none;
  padding: 0;
  margin: 0 0 32px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.features-list li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  color: var(--purple, #4a3b5c);
  font-size: 16.5px;
  line-height: 1.35;
}

.star-bullet {
  width: 22px;
  height: 22px;
  min-width: 22px;
  color: var(--purple, #4a3b5c);
  margin-top: 1px;
}

.price-btn {
  width: 100%;
  background-color: #c5be9e;
  color: var(--purple, #4a3b5c);
  border: none;
  border-radius: 999px;
  padding: 15px 24px;
  font-size: 21px;
  font-weight: 600;
  cursor: pointer;
  transition:
    transform 0.15s ease,
    filter 0.15s ease;
}

.price-btn:hover {
  transform: translateY(-2px);
  filter: brightness(0.95);
}

.decorations {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 1;
}

.illus {
  position: absolute;
}

.illus-clover {
  bottom: 14%;
  left: -15px;
  width: 95px;
  height: 95px;
}

.illus-book {
  bottom: 1%;
  left: 17%;
  width: 130px;
  height: 90px;
}

.illus-flask {
  bottom: 1%;
  right: 19%;
  width: 95px;
  height: 105px;
}

.illus-monitor {
  bottom: -15px;
  right: 4%;
  width: 125px;
  height: 105px;
}

.illus-cloud {
  top: 28%;
  right: 1%;
  width: 110px;
  height: 110px;
}

.deco {
  position: absolute;
  font-size: 30px;
  font-weight: 800;
  opacity: 0.85;
}

.num-7 {
  top: 53%;
  left: 4%;
  color: #7a7369;
}
.num-3 {
  bottom: 5%;
  left: 10%;
  color: #f0c38e;
}
.num-5 {
  bottom: 1%;
  left: 34%;
  color: #9db7d1;
}
.num-1 {
  bottom: 1%;
  right: 16%;
  color: #d69492;
}
.num-2 {
  top: 53%;
  right: 3.5%;
  color: #df9797;
}

@media (max-width: 960px) {
  .cards-grid {
    grid-template-columns: 1fr;
    max-width: 440px;
  }
  .package-card {
    min-height: auto;
  }
}
</style>
