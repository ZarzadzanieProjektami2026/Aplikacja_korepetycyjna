<script setup lang="ts">
import { ref } from 'vue';

type GroupStatus = 'Aktywna' | 'Zawieszona' | 'Zakończona';

const props = defineProps<{
  id: number;
  text: string;
  studentNumber: string;
  subject: string;
  status: GroupStatus;
}>();

const emit = defineEmits<{
  edit: [groupId: number];
  open: [groupId: number];
  delete: [groupId: number];
}>();



function emitAction(action: 'edit' | 'open' | 'delete') {

  switch (action) {
    case 'edit':
      emit('edit', props.id);
      break;

    case 'open':
      emit('open', props.id);
      break;

    case 'delete':
      emit('delete', props.id);
      break;
  }
}
</script>

<template>
  <article class="group-panel">
    <div class="part-one">
      <span class="icon">()</span>
      <div class="group-copy">
        <span class="group-name">{{ text }}</span>
        <span class="mobile-subject">{{ subject }}</span>
      </div>
    </div>

    <span class="group-subject">{{ subject }}</span>
    <span class="student-number">{{ studentNumber }}</span>
    <span class="group-status" :class="`status-${status}`">{{ status }}</span>

    <div class="part-three">
      <button class="edit-group-btn" type="button" @click="emitAction('edit')">Edytuj grupę</button>
      <button class="open-group-btn" type="button" aria-label="Otwórz grupę" @click="emitAction('open')">→</button>

    </div>
  </article>
</template>

<style scoped>
    .group-panel {
      width: 100%;
      background: var(--yellow);
      border: 5px solid var(--orange);
      border-radius: 40px;
      display: grid;
      grid-template-columns: 2fr 1.2fr 1fr 1fr 150px;
      align-items: center;
      gap: 10px;
      min-height: 75px;
      padding: 10px 20px;
    }

    .part-one { 
      display: flex; 
      align-items: center; 
      gap: 10px; 
      min-width: 0; 
    }

    .icon { 
      font-size: 23px; 
    }

    .group-copy { 
      display: grid; 
      min-width: 0; 
      gap: 3px; 
    }

    .group-name { 
      overflow: hidden; 
      text-overflow: ellipsis; 
      white-space: nowrap; 
      font-size: 18px;
    }

    .mobile-subject { 
      display: none; 
      font-size: 12px; 
      opacity: .7; 
    }

    .group-subject, .student-number { 
      font-size: 14px; 
    }

    .group-status { 
      justify-self: start; 
      padding: 6px 10px; 
      border-radius: 30px; 
      font-size: 13px; 
      background: var(--beige);
    }

    .status-Aktywna { 
      color: var(--green); 
      border: 2px solid var(--green);
    }

    .status-Zawieszona { 
      color: var(--blue);
      border: 2px solid var(--blue);
    }

    .status-Zakończona { 
      color: var(--pink);
      border: 2px solid var(--pink);
    }

    .part-three { 
      display: flex; 
      align-items: center; 
      justify-content: flex-end; 
      gap: 5px; 
    }

    .edit-group-btn, .open-group-btn{
      border: none;
      height: 50px;
      min-width: 55px;
      align-items: center;
      justify-content: center;
      display: flex;
      border-radius: 30px;
      padding: 10px 15px;
      background: var(--orange);
      color: var(--purple);
      cursor: pointer;
      font-family: 'Sour Gummy';
    }

    .open-group-btn {
      font-size: 20px;
    }

    .edit-group-btn:hover, .open-group-btn:hover {
      background: var(--yellow);
      border: 5px solid var(--orange);
    }


</style>