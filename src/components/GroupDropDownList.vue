<script setup lang="ts">
    import { ref } from 'vue';
    import StudentChecklist from './StudentChecklist.vue';

    interface student {
        id: number;
        name: string;
    }

    defineProps<{
        title: string;
        students: student[];
    }>();

    const selectedstudents = defineModel<number[]>({
        default: () => []
    });

    const isOpen = ref(false);

    function toggleDropdown() {
        isOpen.value = !isOpen.value;
    }
</script>

<template>
    <div class="group-dropdown">
        <button class="dropdown-header" type="button" @click="toggleDropdown">
            <span>{{ title }}</span>
            <span class="arrow" :class="{ rotated: isOpen }">▲</span>
        </button>

        <div v-if="isOpen" class="dropdown-content">
            <studentChecklist
                :students="students"
                v-model="selectedstudents"
            />
        </div>
    </div>    
</template>

<style scoped>
    .group-dropdown {
        margin-bottom: 5px;
        border: 2px solid var(--purple);
        border-radius: 30px;
        background: var(--light-green);
    }

    .dropdown-header {
        width: 100%;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 5px 10px;
        border: none;
        background: none;
        cursor: pointer;
        color: var(--purple);
        font-family: 'Sour Gummy';
    }

    .dropdown-header span {
        font-size: 16px;
    }

    .arrow {
        transition: transform 0.2s ease;
        font-size: 12px;
    }

    .arrow.rotated {
        transform: rotate(180deg);
    }

    .dropdown-content {
        padding: 0 10px 10px;
    }

</style>
