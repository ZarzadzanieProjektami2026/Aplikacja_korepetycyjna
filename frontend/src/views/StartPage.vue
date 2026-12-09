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
  { title: 'KONTAKT\nZ KOREPETYTOREM' },
]
</script>

<template>
  <div class="landing-container">
    <div class="hero-ribbon" aria-hidden="true">
      <svg viewBox="0 0 920 1800" preserveAspectRatio="xMaxYMin slice" fill="none">
        <defs>
          <path
            id="side-ribbon-curve"
            d="M 140 -60 C 170 210, 760 150, 795 560 C 830 960, 630 1160, 795 1480 C 880 1650, 780 1760, 810 1860"
          />

          <clipPath id="weave-top">
            <rect x="240" y="120" width="240" height="220" />
          </clipPath>
          <clipPath id="weave-bottom">
            <rect x="650" y="420" width="250" height="260" />
          </clipPath>
          <clipPath id="weave-scroll">
            <rect x="640" y="1060" width="260" height="320" />
          </clipPath>
        </defs>

        <use href="#side-ribbon-curve" stroke="#f6c4c1" stroke-width="86" stroke-linecap="butt" />

        <path
          d="M 380 -20 C 440 160, 260 320, 460 440 C 660 560, 560 760, 710 920 C 880 1100, 620 1320, 800 1560 C 890 1700, 750 1780, 730 1850"
          stroke="#c6d4e1"
          stroke-width="4"
          fill="none"
        />

        <path
          d="M 650 220 C 900 180, 890 360, 720 440 C 560 520, 550 760, 860 880 C 920 1050, 640 1220, 740 1440 C 840 1650, 890 1750, 840 1850"
          stroke="#f0c38e"
          stroke-width="4"
          fill="none"
        />

        <use
          href="#side-ribbon-curve"
          stroke="#f6c4c1"
          stroke-width="86"
          stroke-linecap="butt"
          clip-path="url(#weave-top)"
        />
        <use
          href="#side-ribbon-curve"
          stroke="#f6c4c1"
          stroke-width="86"
          stroke-linecap="butt"
          clip-path="url(#weave-bottom)"
        />
        <use
          href="#side-ribbon-curve"
          stroke="#f6c4c1"
          stroke-width="86"
          stroke-linecap="butt"
          clip-path="url(#weave-scroll)"
        />

        <text class="ribbon-text" dy="8">
          <textPath href="#side-ribbon-curve" startOffset="23%" text-anchor="middle">
            UCZ SIĘ SZYBCIEJ I WYGODNIEJ
          </textPath>
        </text>
      </svg>
    </div>

    <section class="hero-section">
      <header class="top-bar">
        <div class="brand" @click="router.push('/')">
          <svg class="star-small" viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
            />
          </svg>
          <span>nazwa aplikacji</span>
        </div>

        <nav class="nav-actions">
          <button class="pill-btn btn-blue" @click="router.push('/pakiety')">Dopasuj pakiet</button>
          <button class="pill-btn btn-olive" @click="handleLogin">Zaloguj się</button>
        </nav>
      </header>
    </section>

    <section class="below-fold-section">
      <div class="main-content">
        <div class="features-grid">
          <div v-for="(feature, index) in features" :key="index" class="feature-card">
            <svg class="star-large" viewBox="0 0 24 24" fill="currentColor">
              <path
                d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
              />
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

      <footer class="bottom-footer">
        <div class="footer-links">
          <a @click.prevent="router.push('/regulamin')" href="/regulamin">REGULAMIN</a>
          <a @click.prevent="router.push('/kontakt')" href="/kontakt">KONTAKT</a>
        </div>
        <div class="copyright">© 2026 Nazwa Aplikacji</div>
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

/*.landing-container {
  position: relative;
  width: 100%;
  height: 100vh;
  overflow-y: auto;
  overflow-x: hidden;
  scroll-snap-type: y mandatory;
  scroll-behavior: smooth;
  background-color: var(--beige, #f7f3e8);
}*/
.landing-container {
  position: relative;
  width: 100%;
  height: 100vh;
  overflow-y: auto;
  overflow-x: hidden;
  scroll-snap-type: y mandatory;
  scroll-behavior: smooth;
  background-color: #ffffff;

  background-image: url('@/assets/tlo.svg'), url('@/assets/tlo2.svg');
  background-size:
    95% auto,
    88% auto;
  background-position:
    top right,
    bottom center;
  background-repeat: no-repeat, no-repeat;
  background-attachment: local, local;
}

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
  transition:
    transform 0.15s,
    filter 0.15s;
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
  width: 920px;
  height: 200vh;
  pointer-events: none;
  z-index: 1;
}

.hero-ribbon svg {
  width: 100%;
  height: 100%;
  display: block;
}

.ribbon-text {
  fill: var(--purple, #4a3b5c);
  font-size: 35px;
  font-weight: 700;
  letter-spacing: 2.5px;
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

/* EKRAN 2 (PO SCROLLU) */
.below-fold-section {
  position: relative;
  width: 100%;
  min-height: 100vh;
  scroll-snap-align: start;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 64px 48px 28px;
  overflow: hidden;
}

.bottom-images {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 2;
}

/* Treść i stopka zawsze na wierzchu */
.main-content,
.bottom-footer {
  position: relative;
  z-index: 3;
}

.main-content {
  position: relative;
  z-index: 3;
  width: 100%;
  max-width: 1060px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.features-grid {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  margin-bottom: 56px;
}

.feature-card {
  background-color: #ebe2c8;
  border-radius: 24px;
  padding: 28px 18px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 14px;
  min-height: 185px;
  transition: transform 0.2s ease;
}

.feature-card:hover {
  transform: translateY(-4px);
}

.star-large {
  width: 48px;
  height: 48px;
  color: var(--purple, #4a3b5c);
}

.feature-title {
  margin: 0;
  font-size: 19px;
  font-weight: 700;
  white-space: pre-line;
  line-height: 1.3;
}

.audience-section {
  width: 100%;
  max-width: 820px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.section-heading {
  font-size: 32px;
  font-weight: 700;
  margin: 0 0 28px;
  text-align: center;
}

.audience-columns {
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  margin-bottom: 40px;
}

.audience-pill {
  display: inline-block;
  background-color: var(--light-blue, #b3cbe0);
  border-radius: 999px;
  padding: 10px 28px;
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 18px;
}

.audience-list {
  list-style: disc;
  padding-left: 22px;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
  font-size: 18px;
}

.btn-choose-package {
  background-color: #c5be9e;
  border: none;
  border-radius: 999px;
  padding: 16px 42px;
  font-size: 21px;
  font-weight: 700;
  cursor: pointer;
  transition:
    transform 0.15s ease,
    filter 0.15s ease;
}

.btn-choose-package:hover {
  transform: translateY(-2px);
  filter: brightness(0.95);
}

.bottom-decorations {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 1;
}

.num-7b {
  top: 12%;
  left: 3%;
  color: #7a7369;
}
.num-4b {
  top: 38%;
  left: 6%;
  color: #df9797;
}
.num-5b {
  bottom: 16%;
  left: 4%;
  color: #9db7d1;
}
.num-9b {
  bottom: 8%;
  left: 22%;
  color: #b7ae8e;
}
.num-2b {
  top: 18%;
  right: 26%;
  color: #df9797;
}
.num-6b {
  top: 52%;
  right: 24%;
  color: #f2be85;
}
.num-8b {
  bottom: 20%;
  right: 18%;
  color: #b7ae8e;
}
.num-1c {
  bottom: 9%;
  right: 6%;
  color: #c79a8d;
}

.bottom-footer {
  position: relative;
  z-index: 3;
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 24px;
  font-size: 16px;
}

.footer-links {
  display: flex;
  gap: 28px;
}

.footer-links a {
  text-decoration: none;
  font-weight: 600;
}

.footer-links a:hover {
  text-decoration: underline;
}

@media (max-width: 900px) {
  .features-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .audience-columns {
    grid-template-columns: 1fr;
    gap: 28px;
  }
}
</style>
