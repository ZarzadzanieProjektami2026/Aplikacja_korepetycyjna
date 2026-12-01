<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const handleLogin = () => {
  localStorage.setItem('token', 'true')
  router.push('/dashboard')
}

const features = [
  { title: 'QUIZY' },
  { title: 'FISZKI' },
  { title: 'KALENDARZ\nPRAC DOMOWYCH' },
  { title: 'KONTAKT\nZ KOREPETYTOREM' }
]
</script>

<template>
  <div class="landing-container">
    <!-- EKRAN 1 (100vh) -->
    <section class="hero-section">
      <header class="top-bar">
        <div class="brand" @click="router.push('/')">
          <svg class="star-small" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
          <span>nazwa aplikacji</span>
        </div>

        <svg class="top-leaves" viewBox="0 0 110 70" fill="none" aria-hidden="true">
          <path d="M48 62 C22 56, 10 28, 26 10 C42 22, 50 45, 48 62 Z" fill="#6b8e78" />
          <path d="M54 62 C60 32, 82 10, 104 4 C98 30, 78 54, 54 62 Z" fill="#8fb399" />
        </svg>

        <nav class="nav-actions">
          <button class="pill-btn btn-blue" @click="router.push('/pakiety')">
            Dopasuj pakiet
          </button>
          <button class="pill-btn btn-olive" @click="handleLogin">
            Zaloguj się
          </button>
        </nav>
      </header>

      <div class="hero-ribbon" aria-hidden="true">
        <svg viewBox="0 0 700 750" fill="none">
          <path d="M 380 180 C 480 220, 420 380, 560 440 C 660 480, 620 650, 690 730" stroke="#c6d4e1" stroke-width="3" fill="none" />
          <path d="M 430 350 C 550 380, 470 560, 590 640 C 660 690, 630 740, 650 760" stroke="#f0c38e" stroke-width="3" fill="none" />
          <path d="M 90 -40 C 110 180, 580 80, 570 770" stroke="#f6c4c1" stroke-width="125" stroke-linecap="round" />
          <path id="ribbon-text-path" d="M 105 -15 C 125 180, 572 95, 562 760" fill="none" />
          <text class="ribbon-text">
            <textPath href="#ribbon-text-path" startOffset="12%">UCZ SIĘ SZYBCIEJ I WYGODNIEJ</textPath>
          </text>
        </svg>
      </div>

      <div class="hero-decorations" aria-hidden="true">
        <svg class="illus illus-atom" viewBox="0 0 100 100" fill="none" stroke="#e2d5b5" stroke-width="3">
          <ellipse cx="50" cy="50" rx="42" ry="16" transform="rotate(-30 50 50)" />
        </svg>

        <span class="deco num-1">1</span>
        <span class="deco num-3">3</span>
        <span class="deco num-2">2</span>
        <span class="deco num-6">6</span>
        <span class="deco num-5">5</span>
        <span class="deco num-1b">1</span>
        <span class="deco num-9">9</span>
        <span class="deco num-8">8</span>
        <span class="deco num-7">7</span>
        <span class="deco num-4">4</span>
        <span class="deco num-0">0</span>
      </div>
    </section>

    <!-- EKRAN 2 (PO SCROLLU) -->
    <section class="below-fold-section">
      <div class="main-content">
        <div class="features-grid">
          <div v-for="(feature, index) in features" :key="index" class="feature-card">
            <svg class="star-large" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            <h3 class="feature-title">{{ feature.title }}</h3>
          </div>
        </div>

        <div class="audience-section">
          <h2 class="section-heading">Dla kogo?</h2>
          <div class="audience-columns">
            <div>
              <div class="audience-pill">Dla Ucznia</div>
              <ul class="audience-list">
                <li>Dostęp do quizów i fiszek</li>
                <li>Kontrola prac domowych</li>
                <li>Stały kontakt z korepetytorem</li>
              </ul>
            </div>
            <div>
              <div class="audience-pill">Dla Korepetytora</div>
              <ul class="audience-list">
                <li>Tworzenie materiałów dydaktycznych</li>
                <li>Kalendarz i zarządzanie zadaniami</li>
                <li>Wygodna komunikacja z uczniami</li>
              </ul>
            </div>
          </div>

          <button class="btn-choose-package" @click="router.push('/pakiety')">
            DOPASUJ PAKIET
          </button>
        </div>
      </div>

      <div class="bottom-decorations" aria-hidden="true">
        <span class="deco num-7b">7</span>
        <span class="deco num-4b">4</span>
        <span class="deco num-5b">5</span>
        <span class="deco num-9b">9</span>
        <span class="deco num-2b">2</span>
        <span class="deco num-6b">6</span>
        <span class="deco num-8b">8</span>
        <span class="deco num-1c">1</span>
      </div>

      <footer class="bottom-footer">
        <div class="footer-links">
          <a @click.prevent="router.push('/regulamin')" href="/regulamin">REGULAMIN</a>
          <a @click.prevent="router.push('/kontakt')" href="/kontakt">KONTAKT</a>
        </div>
        <div class="copyright">
          © 2026 Nazwa Aplikacji
        </div>
      </footer>
    </section>
  </div>
</template>

<style scoped>
* {
  color: var(--purple, #4a3b5c);
  font-family: 'Sour Gummy', sans-serif;
  box-sizing: border-box;
}

.landing-container {
  width: 100%;
  height: 100vh; 
  overflow-y: auto; 
  overflow-x: hidden;
  scroll-snap-type: y mandatory; 
  scroll-behavior: smooth;
  background-color: var(--beige, #f7f3e8);
}

/* EKRAN 1 (100vh) */
.hero-section {
  position: relative;
  width: 100%;
  height: 100vh;
  scroll-snap-align: start;
  padding: 28px 48px;
  overflow: hidden;
}

.top-bar {
  position: relative;
  z-index: 4;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 22px;
  cursor: pointer;
}

.star-small {
  width: 44px;
  height: 44px;
  color: var(--purple, #4a3b5c);
}

.top-leaves {
  position: absolute;
  left: 28%;
  top: -15px;
  width: 105px;
  height: 65px;
  pointer-events: none;
}

.nav-actions {
  display: flex;
  gap: 16px;
}

.pill-btn {
  border: none;
  border-radius: 999px;
  padding: 10px 26px;
  font-size: 17px;
  cursor: pointer;
  transition: transform 0.15s, filter 0.15s;
}

.pill-btn:hover {
  transform: translateY(-2px);
  filter: brightness(0.96);
}

.btn-blue {
  background-color: var(--light-blue, #b3cbe0);
}

.btn-olive {
  background-color: #cfc4a3;
}

.hero-ribbon {
  position: absolute;
  top: 0;
  right: 0;
  width: 680px;
  height: 100%;
  pointer-events: none;
  z-index: 2;
}

.hero-ribbon svg {
  width: 100%;
  height: 100%;
}

.ribbon-text {
  fill: var(--purple, #4a3b5c);
  font-size: 32px;
  font-weight: 700;
  letter-spacing: 2px;
}

.hero-decorations {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 1;
}

.illus {
  position: absolute;
}

.illus-atom {
  top: 15%;
  left: 13%;
  width: 110px;
  height: 110px;
}

.illus-flask {
  top: 35%;
  left: 2%;
  width: 95px;
  height: 115px;
}

.illus-monitor {
  top: 32%;
  left: 39%;
  width: 120px;
  height: 100px;
}

.illus-chat {
  top: 48%;
  left: 21%;
  width: 155px;
  height: 115px;
}

.illus-clef {
  bottom: 6%;
  left: 11%;
  width: 85px;
  height: 145px;
}

.illus-book {
  bottom: 8%;
  left: 27%;
  width: 130px;
  height: 90px;
}

.illus-globe {
  bottom: 10%;
  left: 53%;
  width: 115px;
  height: 135px;
}

.deco {
  position: absolute;
  font-size: 28px;
  font-weight: 800;
  opacity: 0.75;
}

.num-1 { top: 22%; left: 1.5%; color: #c79a8d; }
.num-3 { top: 14%; left: 43%; color: #f2be85; }
.num-2 { top: 33%; left: 29%; color: #df9797; }
.num-6 { top: 53%; left: 15%; color: #f2be85; }
.num-5 { top: 67%; left: 0.5%; color: #9db7d1; }
.num-1b { top: 52%; left: 56%; color: #c79a8d; }
.num-9 { top: 63%; left: 42%; color: #b7ae8e; }
.num-8 { top: 75%; left: 21%; color: #b7ae8e; }
.num-7 { bottom: 1%; left: 4%; color: #7a7369; }
.num-4 { bottom: 0.5%; left: 48%; color: #df9797; }
.num-0 { bottom: 5%; left: 68%; color: #b7ae8e; }

.below-fold-section {
  position: relative;
  width: 100%;
  min-height: 100vh; 
  scroll-snap-align: start; 
  padding: 60px 48px 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.main-content {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 1050px;
  margin: 0 auto;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  margin-bottom: 52px;
}

.feature-card {
  background-color: #ebe2c8;
  border-radius: 26px;
  padding: 28px 16px 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  min-height: 190px;
  transition: transform 0.2s;
}

.feature-card:hover {
  transform: translateY(-4px);
}

.star-large {
  width: 82px;
  height: 82px;
  color: var(--purple, #4a3b5c);
  margin-bottom: 14px;
}

.feature-title {
  font-size: 16px;
  line-height: 1.25;
  white-space: pre-line;
  margin: 0;
}

.audience-section {
  max-width: 680px;
  margin: 0 auto 60px;
  text-align: center;
}

.section-heading {
  font-size: 38px;
  font-weight: 500;
  margin: 0 0 22px;
}

.audience-columns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 28px;
  margin-bottom: 24px;
  text-align: left;
}

.audience-pill {
  background-color: var(--light-blue, #b3cbe0);
  border-radius: 999px;
  padding: 12px 24px;
  text-align: center;
  font-size: 19px;
  margin-bottom: 14px;
}

.audience-list {
  list-style: disc;
  padding-left: 22px;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.audience-list li {
  font-size: 15px;
  line-height: 1.35;
}

.btn-choose-package {
  width: 100%;
  background-color: var(--light-blue, #b3cbe0);
  border: none;
  border-radius: 999px;
  padding: 13px 24px;
  font-size: 18px;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: border-bottom 0.15s, transform 0.1s;
}

.btn-choose-package:hover {
  border-bottom: 4px solid var(--purple, #4a3b5c);
}

.bottom-decorations {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 1;
}

.num-7b { bottom: 26%; left: 6%; color: #8c857b; }
.num-4b { bottom: 16%; left: 24%; color: var(--pink, #e28d93); }
.num-5b { bottom: 8%; left: 30%; color: var(--light-blue, #a7bdd4); }
.num-9b { bottom: 30%; right: 15%; color: #b7ae8e; }
.num-2b { bottom: 24%; right: 7%; color: var(--pink, #e28d93); }
.num-6b { bottom: 14%; right: 22%; color: #f2be85; }
.num-8b { bottom: 16%; right: 9%; color: #b7ae8e; }
.num-1c { bottom: 7%; right: 19%; color: var(--pink, #e28d93); }

.bottom-footer {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  padding-top: 20px;
}

.footer-links {
  display: flex;
  gap: 32px;
}

.footer-links a {
  text-decoration: none;
  cursor: pointer;
}

.footer-links a:hover {
  text-decoration: underline;
}

@media (max-width: 900px) {
  .hero-section {
    padding: 20px;
  }
  .hero-ribbon {
    width: 380px;
    opacity: 0.5;
  }
  .features-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .audience-columns {
    grid-template-columns: 1fr;
  }
  .top-leaves {
    display: none;
  }
}
</style>
