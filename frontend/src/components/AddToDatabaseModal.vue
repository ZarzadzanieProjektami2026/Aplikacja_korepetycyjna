<script setup lang="ts">
import { ref, computed } from 'vue'

const props = defineProps<{
  isOpen: boolean
  initialType?: string
  defaultSubject?: string
  defaultTopic?: string
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'created', payload: Record<string, unknown>): void
}>()

const subjects = ['Matematyka', 'Fizyka', 'Chemia', 'Język angielski']
const topics = ['Całki', 'Pochodne', 'Granice', 'Trygonometria']

const selectedType = ref<string>(props.initialType || '')
const subject = ref<string>(props.defaultSubject || 'Matematyka')
const topic = ref<string>(props.defaultTopic || 'Całki')

const frontText = ref<string>('')
const backText = ref<string>('')

const quizQuestion = ref<string>('')
const quizAnswers = ref<string[]>(['', '', '', ''])
const correctAnswerIndex = ref<number>(0)

const errorMsg = ref<string>('')

const isQuiz = computed(() => selectedType.value === 'quiz')

const closeModal = () => {
  errorMsg.value = ''
  emit('close')
}

const handleSubmit = () => {
  errorMsg.value = ''

  if (!selectedType.value) {
    errorMsg.value = 'Wybierz rodzaj elementu.'
    return
  }

  let payload: Record<string, unknown> = {
    type: selectedType.value,
    subject: subject.value,
    topic: topic.value
  }

  if (selectedType.value === 'flashcard') {
    if (!frontText.value.trim() || !backText.value.trim()) {
      errorMsg.value = 'Uzupełnij pojęcie i definicję.'
      return
    }
    payload = { ...payload, term: frontText.value, definition: backText.value }
  } else if (selectedType.value === 'open') {
    if (!frontText.value.trim() || !backText.value.trim()) {
      errorMsg.value = 'Uzupełnij treść pytania i poprawną odpowiedź.'
      return
    }
    payload = { ...payload, question: frontText.value, answer: backText.value }
  } else if (selectedType.value === 'quiz') {
    if (!quizQuestion.value.trim() || quizAnswers.value.some((a) => !a.trim())) {
      errorMsg.value = 'Uzupełnij pytanie oraz wszystkie 4 odpowiedzi.'
      return
    }
    payload = {
      ...payload,
      question: quizQuestion.value,
      answers: [...quizAnswers.value],
      correctIndex: correctAnswerIndex.value
    }
  }

  console.log('Nowy element do bazy:', payload)

  emit('created', payload)
  frontText.value = ''
  backText.value = ''
  quizQuestion.value = ''
  quizAnswers.value = ['', '', '', '']
  correctAnswerIndex.value = 0
  closeModal()
}
</script>

<template>
  <div v-if="isOpen" class="modal-backdrop" @click.self="closeModal">
    <div
      class="modal-card"
      :class="{ 'quiz-wide': isQuiz }"
      role="dialog"
      aria-modal="true"
    >
      <div class="modal-top" :class="{ 'quiz-header-grid': isQuiz }">
        <div class="left-col">
          <div class="title-row">
            <h2 class="modal-title">Dodaj do bazy</h2>
            <button v-if="!isQuiz" type="button" class="close-x" @click="closeModal">×</button>
          </div>

          <div class="inline-field">
            <label>Rodzaj</label>
            <div class="select-box">
              <select v-model="selectedType" class="pill-select">
                <option value="" disabled>Wybierz...</option>
                <option value="flashcard">Fiszki</option>
                <option value="open">Pytanie otwarte</option>
                <option value="quiz">Quiz</option>
              </select>
              <span class="arrow">▼</span>
            </div>
          </div>

          <template v-if="selectedType && !isQuiz">
            <div class="inline-field">
              <label>Przedmiot</label>
              <div class="select-box">
                <select v-model="subject" class="pill-select">
                  <option v-for="s in subjects" :key="s" :value="s">{{ s }}</option>
                </select>
                <span class="arrow">▼</span>
              </div>
            </div>

            <div class="inline-field">
              <label>Dział</label>
              <div class="select-box">
                <select v-model="topic" class="pill-select">
                  <option v-for="t in topics" :key="t" :value="t">{{ t }}</option>
                </select>
                <span class="arrow">▼</span>
              </div>
            </div>
          </template>
        </div>

        <div v-if="isQuiz" class="right-col">
          <div class="quiz-top-right">
            <div class="inline-field">
              <label>Przedmiot</label>
              <div class="select-box">
                <select v-model="subject" class="pill-select">
                  <option v-for="s in subjects" :key="s" :value="s">{{ s }}</option>
                </select>
                <span class="arrow">▼</span>
              </div>
            </div>
            <button type="button" class="close-x" @click="closeModal">×</button>
          </div>

          <div class="inline-field">
            <label>Dział</label>
            <div class="select-box">
              <select v-model="topic" class="pill-select">
                <option v-for="t in topics" :key="t" :value="t">{{ t }}</option>
              </select>
              <span class="arrow">▼</span>
            </div>
          </div>
        </div>
      </div>

      <div v-if="selectedType === 'flashcard' || selectedType === 'open'" class="fields-stack">
        <div class="textarea-group">
          <label>{{ selectedType === 'flashcard' ? 'Pojęcie' : 'Pytanie' }}</label>
          <textarea v-model="frontText" class="pill-textarea" rows="3"></textarea>
        </div>

        <div class="textarea-group">
          <label>{{ selectedType === 'flashcard' ? 'Definicja' : 'Poprawna odpowiedź' }}</label>
          <textarea v-model="backText" class="pill-textarea" rows="3"></textarea>
        </div>
      </div>

      <div v-if="isQuiz" class="quiz-body">
        <div class="textarea-group">
          <label>Pytanie</label>
          <input v-model="quizQuestion" type="text" class="pill-input-wide" />
        </div>

        <div class="answers-header">
          <label>Odpowiedzi</label>
          <span class="hint-text">Zaznacz poprawną odpowiedź</span>
        </div>

        <div class="answers-grid">
          <div
            v-for="(_, idx) in quizAnswers"
            :key="idx"
            class="answer-item"
          >
            <button
              type="button"
              class="radio-circle"
              :class="{ selected: correctAnswerIndex === idx }"
              @click="correctAnswerIndex = idx"
            ></button>
            <input
              v-model="quizAnswers[idx]"
              type="text"
              class="pill-answer-input"
            />
          </div>
        </div>
      </div>

      <p v-if="errorMsg" class="error-msg">{{ errorMsg }}</p>

      <div v-if="selectedType" class="modal-footer">
        <button type="button" class="submit-btn" @click="handleSubmit">
          Dodaj do bazy
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
* {
  box-sizing: border-box;
  font-family: 'Sour Gummy', sans-serif;
  color: var(--purple, #6a4973);
}

.modal-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(34, 28, 38, 0.72);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  z-index: 200;
}

.modal-card {
  background-color: #efe6f2;
  border: 4px solid #73557a;
  border-radius: 30px;
  width: 100%;
  max-width: 460px;
  padding: 26px 30px 28px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35);
  transition: max-width 0.2s ease;
}

.modal-card.quiz-wide {
  max-width: 780px;
}

.title-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}

.modal-title {
  font-size: 30px;
  font-weight: 400;
  margin: 0;
}

.close-x {
  background: none;
  border: none;
  font-size: 28px;
  line-height: 1;
  cursor: pointer;
  padding: 0 4px;
}

.left-col,
.right-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.quiz-header-grid {
  display: grid;
  grid-template-columns: 1fr 1.15fr;
  gap: 28px;
  align-items: start;
}
.quiz-top-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.quiz-top-right .inline-field {
  flex: 1;
}

.inline-field {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  font-size: 16px;
}

.inline-field label {
  min-width: 74px;
}

.select-box {
  position: relative;
  flex: 1;
  display: flex;
  align-items: center;
}

.pill-select {
  width: 100%;
  appearance: none;
  background-color: #f3e8f8;
  border: 1.5px solid var(--purple, #6a4973);
  border-radius: 999px;
  padding: 8px 34px 8px 18px;
  font-size: 15px;
  cursor: pointer;
  outline: none;
}

.arrow {
  position: absolute;
  right: 14px;
  font-size: 11px;
  pointer-events: none;
}

.fields-stack,
.quiz-body {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.textarea-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 16px;
}

.pill-textarea {
  width: 100%;
  background-color: #f3e8f8;
  border: 1.5px solid var(--purple, #6a4973);
  border-radius: 22px;
  padding: 12px 18px;
  font-size: 15px;
  resize: none;
  outline: none;
}

.pill-input-wide {
  width: 100%;
  background-color: #f3e8f8;
  border: 1.5px solid var(--purple, #6a4973);
  border-radius: 999px;
  padding: 11px 20px;
  font-size: 15px;
  outline: none;
}

.answers-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-top: 2px;
}

.hint-text {
  font-size: 13px;
  font-style: italic;
  opacity: 0.7;
}

.answers-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px 24px;
}

.answer-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.radio-circle {
  width: 22px;
  height: 22px;
  min-width: 22px;
  border-radius: 50%;
  border: 1.5px solid var(--purple, #6a4973);
  background-color: transparent;
  cursor: pointer;
  padding: 0;
  transition: background-color 0.15s;
}

.radio-circle.selected {
  background-color: var(--purple, #6a4973);
}

.pill-answer-input {
  width: 100%;
  background-color: #f3e8f8;
  border: 1.5px solid var(--purple, #6a4973);
  border-radius: 999px;
  padding: 8px 16px;
  font-size: 15px;
  outline: none;
}

.error-msg {
  color: #c94a4a;
  font-size: 14px;
  text-align: center;
  margin: 0;
}

.modal-footer {
  display: flex;
  justify-content: center;
  margin-top: 6px;
}

.submit-btn {
  background-color: var(--purple, #6a4973);
  color: #ffffff;
  border: none;
  border-radius: 999px;
  padding: 11px 44px;
  font-size: 17px;
  cursor: pointer;
  min-width: 240px;
  transition: transform 0.15s, filter 0.15s;
}

.submit-btn:hover {
  transform: translateY(-2px);
  filter: brightness(1.06);
}

@media (max-width: 760px) {
  .quiz-header-grid,
  .answers-grid {
    grid-template-columns: 1fr;
  }
}
</style>