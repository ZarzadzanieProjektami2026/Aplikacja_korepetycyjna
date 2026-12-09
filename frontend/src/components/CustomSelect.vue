
<template>
  <div ref="selectRef" class="custom-select">
    <button
      type="button"
      class="select-trigger"
      :class="{ 'is-open': isOpen, 'is-disabled': disabled }"
      :disabled="disabled"
      :aria-expanded="isOpen"
      aria-haspopup="listbox"
      @click="toggleDropdown"
      @keydown.esc="closeDropdown"
      @keydown.down.prevent="openDropdown"
    >
      <span :class="{ placeholder: !selectedOption }">
        {{ selectedOption?.label ?? placeholder }}
      </span>

      <span class="select-arrow" :class="{ rotated: isOpen }">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </span>
    </button>

    <Transition name="dropdown">
      <ul
        v-if="isOpen"
        class="select-options"
        role="listbox"
      >
        <li
          v-for="option in options"
          :key="option.value"
          class="select-option"
          :class="{
            'is-selected': option.value === modelValue,
            'is-disabled': option.disabled
          }"
          role="option"
          :aria-selected="option.value === modelValue"
          :aria-disabled="option.disabled"
          @click="selectOption(option)"
        >
          <span>{{ option.label }}</span>

          <span
            v-if="option.value === modelValue"
            class="selected-check"
          >
            ✓
          </span>
        </li>

        <li v-if="options.length === 0" class="no-options">
          Brak dostępnych opcji
        </li>
      </ul>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';

interface SelectOption {
  label: string;
  value: string | number;
  disabled?: boolean;
}

const props = withDefaults(
  defineProps<{
    options: SelectOption[];
    modelValue: string | number | null;
    placeholder?: string;
    disabled?: boolean;
  }>(),
  {
    placeholder: 'Wybierz opcję',
    disabled: false,
  }
);

const emit = defineEmits<{
  'update:modelValue': [value: string | number];
  change: [value: string | number];
}>();

const selectRef = ref<HTMLElement | null>(null);
const isOpen = ref(false);

const selectedOption = computed(() =>
  props.options.find(option => option.value === props.modelValue)
);

function toggleDropdown() {
  if (props.disabled) return;
  isOpen.value = !isOpen.value;
}

function openDropdown() {
  if (!props.disabled) isOpen.value = true;
}

function closeDropdown() {
  isOpen.value = false;
}

function selectOption(option: SelectOption) {
  if (option.disabled) return;

  emit('update:modelValue', option.value);
  emit('change', option.value);

  closeDropdown();
}

function handleOutsideClick(event: MouseEvent) {
  if (
    selectRef.value &&
    !selectRef.value.contains(event.target as Node)
  ) {
    closeDropdown();
  }
}

onMounted(() => {
  document.addEventListener('click', handleOutsideClick);
});

onBeforeUnmount(() => {
  document.removeEventListener('click', handleOutsideClick);
});
</script>

<style scoped>
.custom-select {
  position: relative;
  width: 100%;
  font-family: 'Sour Gummy', sans-serif;
  z-index: 1;
}

.custom-select:has(.select-options) {
  z-index: 10;
}

.select-trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;

  width: 100%;
  min-height: 50px;
  padding: 10px 20px;

  font-family: inherit;
  font-size: 16px;
  color: var(--purple);

  background-color: var(--yellow);
  border: 2px solid var(--orange);
  border-radius: 30px;

  cursor: pointer;
  transition: background-color 0.2s, border-color 0.2s;
}

.select-trigger:hover {
  border: 5px solid var(--orange);
}

.placeholder {
  color: var(--purple);
  opacity: 60%;
}

.select-arrow {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  color: var(--purple);
  transition: transform 0.2s;
}

.select-arrow svg {
  width: 18px;
  height: 18px;
}

.select-arrow.rotated {
  transform: rotate(180deg);
}

.select-options {
  position: absolute;
  left: 0;
  width: 100%;
  max-height: 220px;
  overflow-y: auto;

  margin: 0;
  padding: 7px;

  list-style: none;
  background-color: var(--beige);
  border: 3px solid var(--orange);
  border-radius: 22px;

  box-shadow: 0 6px 15px rgba(0, 0, 0, 0.12);
}

.select-option {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;

    padding: 10px 13px;
    border-radius: 15px;
    border-bottom: 2px solid var(--orange);
    font-size: 15px;
    color: var(--purple);
    cursor: pointer;

    transition: background-color 0.15s, color 0.15s;
}

.select-option:hover {
  background-color: var(--yellow);
}

.select-option.is-selected {
  color: white;
  background-color: var(--purple);
}

.select-option.is-disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.selected-check {
  font-weight: bold;
}

.no-options {
  padding: 12px;
  color: #806f62;
  text-align: center;
}

.is-disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.dropdown-enter-active,
.dropdown-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-5px);
}
</style>
