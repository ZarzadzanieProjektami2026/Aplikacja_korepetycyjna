<script setup lang="ts">
    import { computed } from 'vue';

    interface student {
        id: number;
        name: string;
    }

    const props = defineProps<{
        students: student[];
        modelValue: number[];
    }>();

    const emit = defineEmits<{
        'update:modelValue': [value: number[]];
    }>();

    const allSelected = computed(() =>
        props.students.length > 0 &&
        props.students.every(person =>
            props.modelValue.includes(person.id)
        )
    );

    function togglestudent(id: number) {
        const selected = props.modelValue;

        if (selected.includes(id)) {
            emit(
            'update:modelValue',
            selected.filter(item => item !== id)
            );
        } else {
            emit('update:modelValue', [...selected, id]);
        }
    }

    function toggleAll() {
        if (allSelected.value) {
            emit('update:modelValue', []);
        } else {
            emit(
            'update:modelValue',
            props.students.map(person => person.id)
            );
        }
    }
</script>

<template>
  <div class="student-checklist">
    <label class="student-option">
      <input
        type="checkbox"
        :checked="allSelected"
        @change="toggleAll"
      />
      <span>Wszyscy</span>
    </label>

    <div class="students-list">
      <label
        v-for="student in students"
        :key="student.id"
        class="student-option"
      >
        <input
          type="checkbox"
          :checked="modelValue.includes(student.id)"
          @change="togglestudent(student.id)"
        />

        <span>{{ student.name }}</span>
      </label>
    </div>
  </div>
</template>

<style scoped>
    .student-checklist {
        display: flex;
        flex-direction: column;
        gap: 4px;
    }

    .students-list {
        display: flex;
        flex-direction: column;
        padding-left: 18px;
    }

    .student-option {
        display: flex;
        align-items: center;
        gap: 5px;
        padding: 2px 0;
        cursor: pointer;
    }

    .student-option span {
        font-size: 14px;
    }
    .student-option input {
        accent-color: var(--purple);
        cursor: pointer;
    }
</style>
