<template>
    <div class="student-panel">
        <span v-if="icon" class="icon">{{ icon }}</span>
        <span>{{ text }}</span>
        <button class="action-student" @click="emit('action')">{{ buttonText }}</button>
    </div>
</template>

<script setup lang="ts">
    defineProps({
        text: {
            type: String,
            required: true
        },
        icon: {
            type: String,
            default: ''
        },
        buttonText: {
            type: String,
            required: true
        }
    })

    const emit = defineEmits<{
        action: [];
    }>();
</script>

<style scoped>
    .student-panel {
        height: 40px;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 0px 10px 20px;

        border: 2px solid var(--orange);
        border-radius: 40px;
        background: var(--beige);
        justify-content: space-between;
    }
    
    .action-student {
        background: var(--orange);
        border: none;
        border-radius: 40px;
        width: 40px;
        height: 40px;
        cursor: pointer;
        font-size: 20px;
        text-align: center;
    }

    .action-student:hover {
        background: var(--purple);
        color: white;
    }
</style>