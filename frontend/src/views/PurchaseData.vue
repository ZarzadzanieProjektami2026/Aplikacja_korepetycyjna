<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// Dane użytkownika docelowo pobrane z google
const user = ref({
  fullName: localStorage.getItem('userName') || 'Jan Kowalski',
  email: localStorage.getItem('userEmail') || 'jan.kowalski@gmail.com',
})

// Wybrany pakiet z poprzedniego kroku
const selectedPackageName = ref('KOREPETYTOR PRO')

const packagePrices = {
  'UCZEŃ START': '0 zł',
  'UCZEŃ PRO': '99 zł',
  'KOREPETYTOR PRO': '699 zł',
}

const totalPrice = computed(() => {
  return packagePrices[selectedPackageName.value] || '0 zł'
})

onMounted(() => {
  const saved = localStorage.getItem('selectedPackage')
  if (saved) {
    selectedPackageName.value = saved
  }
})

// Pola formularza
const phone = ref('')
const wantInvoice = ref(false)
const invoiceType = ref('private') // 'private' | 'company'

const invoiceData = ref({
  firstName: '',
  lastName: '',
  companyName: '',
  nip: '',
  street: '',
  postalCode: '',
  city: '',
})

// Metody płatności
const paymentMethods = [
  { id: 'blik', label: 'BLIK' },
  { id: 'transfer', label: 'PRZELEWY\nONLINE' },
  { id: 'card', label: 'KARTA\nPŁATNICZA' },
]
const selectedPayment = ref('blik')
const acceptTerms = ref(false)
const errorMessage = ref('')

const handlePurchase = async () => {
  errorMessage.value = ''

  if (!phone.value.trim()) {
    errorMessage.value = 'Podaj numer telefonu.'
    return
  }

  if (wantInvoice.value) {
    const { firstName, lastName, companyName, nip, street, postalCode, city } = invoiceData.value
    if (
      invoiceType.value === 'private' &&
      (!firstName || !lastName || !street || !postalCode || !city)
    ) {
      errorMessage.value = 'Uzupełnij wszystkie dane do faktury.'
      return
    }
    if (
      invoiceType.value === 'company' &&
      (!companyName || !nip || !street || !postalCode || !city)
    ) {
      errorMessage.value = 'Uzupełnij dane firmy i adres do faktury.'
      return
    }
  }

  if (!acceptTerms.value) {
    errorMessage.value = 'Zaakceptuj regulamin, aby przejść dalej.'
    return
  }

  const payload = {
    package: selectedPackageName.value,
    phone: phone.value,
    paymentMethod: selectedPayment.value,
    invoice: wantInvoice.value ? { type: invoiceType.value, ...invoiceData.value } : null,
  }

  console.log('Dane do wysłania na backend:', payload)

  if (selectedPackageName.value === 'UCZEŃ START') {
    localStorage.removeItem('selectedPackage')
    router.push('/stronaGłówna')
    return
  }

  // endpoint backendu do tworzenia płatności
  alert('Formularz poprawny! Tutaj nastąpi przekierowanie do zewnętrznej bramki płatności.')
}
</script>

<template>
  <div class="purchase-container">
    <div class="decorations" aria-hidden="true">
      <span class="deco num-7">7</span>
      <span class="deco num-0">0</span>
      <span class="deco num-4">4</span>
      <span class="deco num-3">3</span>
      <span class="deco num-5">5</span>
      <span class="deco num-2">2</span>
      <span class="deco num-8">8</span>
      <span class="deco num-1">1</span>
    </div>

    <main class="content-wrapper">
      <h1 class="page-title">FINALIZACJA ZAMÓWIENIA</h1>

      <div class="checkout-grid">
        <section class="left-section">
          <div class="top-row">
            <div class="user-info">
              <h2 class="section-heading">MOJE DANE</h2>
              <p class="user-detail">{{ user.fullName }}</p>
              <p class="user-detail">{{ user.email }}</p>

              <label class="checkbox-label invoice-toggle">
                <input type="checkbox" v-model="wantInvoice" />
                <span class="custom-checkbox"></span>
                <span>chcę otrzymać fakturę</span>
              </label>
            </div>

            <div class="phone-wrapper">
              <input
                v-model="phone"
                type="tel"
                class="pill-input phone-input"
                placeholder="numer telefonu"
              />
            </div>
          </div>

          <div v-if="wantInvoice" class="invoice-box">
            <div class="radio-row">
              <label class="radio-label">
                <input type="radio" value="private" v-model="invoiceType" />
                <span class="custom-radio"></span>
                <span>osoba prywatna</span>
              </label>

              <label class="radio-label">
                <input type="radio" value="company" v-model="invoiceType" />
                <span class="custom-radio"></span>
                <span>firma</span>
              </label>
            </div>

            <div v-if="invoiceType === 'private'" class="invoice-fields-row">
              <div class="input-with-icon">
                <svg class="field-icon" viewBox="0 0 24 24" fill="currentColor">
                  <path
                    d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zm0 2c-3.3 0-10 1.7-10 5v3h20v-3c0-3.3-6.7-5-10-5z"
                  />
                </svg>
                <input
                  v-model="invoiceData.firstName"
                  type="text"
                  class="pill-input"
                  placeholder="Imię"
                />
              </div>

              <div class="input-with-icon">
                <svg class="field-icon" viewBox="0 0 24 24" fill="currentColor">
                  <path
                    d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zm0 2c-3.3 0-10 1.7-10 5v3h20v-3c0-3.3-6.7-5-10-5z"
                  />
                </svg>
                <input
                  v-model="invoiceData.lastName"
                  type="text"
                  class="pill-input"
                  placeholder="Nazwisko"
                />
              </div>
            </div>

            <!-- Pola: Firma -->
            <div v-else class="invoice-fields-row">
              <input
                v-model="invoiceData.companyName"
                type="text"
                class="pill-input"
                placeholder="Nazwa firmy"
              />
              <input v-model="invoiceData.nip" type="text" class="pill-input" placeholder="NIP" />
            </div>

            <!-- Adres wspólny -->
            <input
              v-model="invoiceData.street"
              type="text"
              class="pill-input full-width"
              placeholder="Ulica i numer"
            />

            <div class="invoice-fields-row">
              <input
                v-model="invoiceData.postalCode"
                type="text"
                class="pill-input"
                placeholder="Kod pocztowy"
              />
              <input
                v-model="invoiceData.city"
                type="text"
                class="pill-input"
                placeholder="Miasto"
              />
            </div>
          </div>
        </section>

        <!-- PRAWA KOLUMNA (PODSUMOWANIE + PŁATNOŚĆ) -->
        <aside class="right-section">
          <h2 class="section-heading">PODSUMOWANIE</h2>
          <p class="sub-label">Wybrany pakiet:</p>

          <div class="selected-package-badge">
            {{ selectedPackageName }}
          </div>

          <div class="price-row">
            <span>Do zapłaty:</span>
            <strong class="price-value">{{ totalPrice }}</strong>
          </div>

          <h2 class="section-heading payment-heading">METODA PŁATNOŚCI</h2>

          <div class="payment-methods">
            <button
              v-for="method in paymentMethods"
              :key="method.id"
              type="button"
              class="payment-card"
              :class="{ active: selectedPayment === method.id }"
              @click="selectedPayment = method.id"
            >
              {{ method.label }}
            </button>
          </div>

          <label class="checkbox-label terms-label">
            <input type="checkbox" v-model="acceptTerms" />
            <span class="custom-checkbox"></span>
            <span>akceptuję <a href="/regulamin" target="_blank" @click.stop>regulamin</a></span>
          </label>

          <p v-if="errorMessage" class="error-msg">{{ errorMessage }}</p>

          <button type="button" class="submit-btn" @click="handlePurchase">KUPUJĘ I PŁACĘ</button>
        </aside>
      </div>
    </main>
  </div>
</template>

<style scoped>
* {
  box-sizing: border-box;
  font-family: 'Sour Gummy', sans-serif;
}

.purchase-container {
  position: relative;
  width: 100%;
  min-height: 100vh;
  background-color: var(--beige, #f7f3e8);
  display: flex;
  justify-content: center;
  padding: 48px 32px;
  overflow: hidden;
  color: var(--purple, #4a3b5c);
}

.content-wrapper {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 1160px;
}

.page-title {
  color: #e48f94;
  font-size: 38px;
  font-weight: 700;
  letter-spacing: 1px;
  text-align: center;
  margin: 0 0 44px;
}

.checkout-grid {
  display: grid;
  grid-template-columns: 1.55fr 1fr;
  gap: 56px;
  align-items: start;
}

.section-heading {
  font-size: 24px;
  font-weight: 700;
  margin: 0 0 12px;
  color: var(--purple, #4a3b5c);
}

.top-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 24px;
  flex-wrap: wrap;
}

.user-detail {
  margin: 4px 0;
  font-size: 17px;
}

.phone-wrapper {
  flex: 1;
  min-width: 240px;
  max-width: 310px;
  margin-top: 8px;
}

.pill-input {
  width: 100%;
  background-color: #ebe2c8;
  border: 2px solid #c5be9e;
  border-radius: 999px;
  padding: 14px 22px;
  font-size: 16px;
  color: var(--purple, #4a3b5c);
  outline: none;
  transition: border-color 0.2s ease;
}

.pill-input::placeholder {
  color: #6e627d;
  text-align: center;
}

.pill-input:focus {
  border-color: var(--purple, #4a3b5c);
}

/* Checkboxy */
.checkbox-label {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  font-size: 17px;
  user-select: none;
}
.invoice-toggle {
  margin-top: 22px;
}

.checkbox-label input {
  display: none;
}

.custom-checkbox {
  width: 24px;
  height: 24px;
  border: 2px solid var(--purple, #4a3b5c);
  border-radius: 6px;
  background-color: transparent;
  display: inline-block;
  transition: background-color 0.15s ease;
}

.checkbox-label input:checked + .custom-checkbox {
  background-color: #5b3e7a;
  border-color: #5b3e7a;
}

/* Kontener faktury */
.invoice-box {
  margin-top: 28px;
  background-color: #ebe2c8;
  border-radius: 26px;
  padding: 26px 28px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.radio-row {
  display: flex;
  gap: 36px;
  margin-bottom: 4px;
}

.radio-label {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  font-size: 16px;
}

.radio-label input {
  display: none;
}

.custom-radio {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: 2px solid var(--purple, #4a3b5c);
  display: inline-block;
}

.radio-label input:checked + .custom-radio {
  background-color: #5b3e7a;
  border-color: #5b3e7a;
}

.invoice-fields-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.input-with-icon {
  position: relative;
  display: flex;
  align-items: center;
}

.field-icon {
  position: absolute;
  left: 18px;
  width: 20px;
  height: 20px;
  color: #b5ad93;
  pointer-events: none;
}

.input-with-icon .pill-input {
  padding-left: 44px;
}

/* Prawa strona (Podsumowanie) */
.sub-label {
  margin: 0 0 12px;
  font-size: 16px;
}

.selected-package-badge {
  width: 100%;
  background-color: #b8cdd8;
  color: var(--purple, #4a3b5c);
  border-radius: 999px;
  padding: 15px 24px;
  text-align: center;
  font-size: 20px;
  font-weight: 600;
}

.price-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin: 22px 0 32px;
  font-size: 17px;
}

.price-value {
  font-size: 26px;
  font-weight: 700;
}

.payment-heading {
  margin-bottom: 16px;
}

.payment-methods {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  margin-bottom: 24px;
}

.payment-card {
  background-color: #ebe2c8;
  border: 2.5px solid transparent;
  border-radius: 18px;
  height: 112px;
  padding: 12px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  text-align: center;
  white-space: pre-line;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--purple, #4a3b5c);
  cursor: pointer;
  transition:
    transform 0.15s ease,
    border-color 0.15s ease;
}

.payment-card:hover {
  transform: translateY(-2px);
}

.payment-card.active {
  border-color: #5b3e7a;
  background-color: #e3d7b6;
}

.terms-label {
  display: flex;
  justify-content: center;
  margin-bottom: 16px;
}

.terms-label a {
  color: var(--purple, #4a3b5c);
  text-decoration: underline;
}

.error-msg {
  color: #d9534f;
  text-align: center;
  font-size: 15px;
  margin: 0 0 12px;
}

.submit-btn {
  width: 100%;
  background-color: #c5be9e;
  color: var(--purple, #4a3b5c);
  border: none;
  border-radius: 999px;
  padding: 16px 24px;
  font-size: 21px;
  font-weight: 700;
  cursor: pointer;
  transition:
    transform 0.15s ease,
    filter 0.15s ease;
}

.submit-btn:hover {
  transform: translateY(-2px);
  filter: brightness(0.95);
}

/* Dekoracje */
.decorations {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 1;
}

.deco {
  position: absolute;
  font-size: 28px;
  font-weight: 800;
  opacity: 0.55;
}

.num-7 {
  top: 64%;
  left: 3%;
  color: #7a7369;
}
.num-0 {
  top: 56%;
  left: 10%;
  color: #c8d5b9;
}
.num-4 {
  top: 75%;
  left: 18%;
  color: #dfb5b2;
}
.num-3 {
  bottom: 6%;
  left: 8%;
  color: #f0c38e;
}
.num-5 {
  bottom: 3%;
  left: 24%;
  color: #9db7d1;
}
.num-2 {
  top: 66%;
  right: 2%;
  color: #df9797;
}
.num-8 {
  top: 79%;
  right: 4%;
  color: #c8d5b9;
}
.num-1 {
  bottom: 3%;
  right: 12%;
  color: #d69492;
}

@media (max-width: 920px) {
  .checkout-grid {
    grid-template-columns: 1fr;
    gap: 36px;
  }
  .invoice-fields-row {
    grid-template-columns: 1fr;
  }
}
</style>
