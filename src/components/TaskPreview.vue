<template>
    <div class="task-preview">
        <div class="task-preview-left">
            <span v-if="taskIcon">{{ taskIcon }}</span>
            <span class="task-type">{{ taskType }}</span>
        </div>
        <div class="task-preview-right">
            <span class="task-preview-title">{{ taskTitle }}</span>
            <span class="task-details">Przedmiot: {{ taskSubject }}</span>
            <span class="task-details">Dział: {{ taskDep }}</span>
        </div>
        <button id="open-task-btn" @click="emit('action', props.taskId)">-></button>

    </div>
</template>

<script setup lang="ts">
    const props = defineProps({
        taskId: {
            type: Number,
            required: true
        },
        taskType: {
            type: String,
            required: true
        },
        taskTitle: {
            type: String,
            required: true
        },
        taskSubject: {
            type: String,
            required: true
        },
        taskDep: {
            type: String,
            required: true
        },
        taskIcon: {
            type: String,
            default: ''
        }
    })

    const emit = defineEmits<{
        action: [taskId: number];
    }>();
</script>


<style scoped>
    .task-preview {
        background: var(--green);
        border-radius: 30px;
        min-height: 60px;
        display: flex;
        padding: 5px;
        margin-bottom: 5px;
        width: 100%;
    }

    .task-preview-left {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
    }

    .task-preview-right {
        flex: 3;
        display: flex;
        flex-direction: column;
    }

    .task-details {
        font-size: 12px;
    }

    #open-task-btn {
        background: var(--green);
        border: none;
        border-radius: 50%;
        width: 50px;
        font-size: 20px !important;
        cursor: pointer;
        font-size: 13px;
        color: var(--purple);
        font-family: 'Sour Gummy';
    }

    #open-task-btn:hover {
        background: var(--light-green);
        border: 5px solid var(--green);
    }
</style>