<template>
    <div class="assigned-task-panel">
        <div class="task-header">
            <span v-if="taskIcon" class="task-icon">{{ taskIcon }}</span>
            <span class="taks-title">{{ title }}</span>
            <button id="open-assigned-task" @click="emit('action', props.assignedTaskId)">-></button>
        </div>
        <div class="task-date-part">
            <span v-if="dateIcon" class="icon">{{ dateIcon }}</span>
            <span class="task-date">{{ date }}</span>
            <span class="task-time">{{ time }}</span>
        </div>
        <div class="task-students-part">
            <span class="student-icon">()</span>
            <span class="assigned-students">{{ students }}</span>
        </div>
        <div class="task-status"
            :class="{
                'status-review': status === 'Do sprawdzenia',
                'status-progress': status === 'W trakcie',
                'status-done': status === 'Zakończone'
            }">
            {{ status }}
        </div>
    </div>
</template>

<script setup lang="ts">
    const props = defineProps({
        assignedTaskId: {
            type: Number,
            required: true
        },
        title: {
            type: String,
            required: true
        },
        date: {
            type: String,
            required: true
        },
        time: {
            type: String
        },
        students: {
            type: String,
            required: true
        },
        status: {
            type: String,
            required: true
        },
        taskIcon: {
            type: String,
            default: ''
        },
        dateIcon: {
            type: String,
            default: ''
        }
    })

    const emit = defineEmits<{
        action: [assignedTaskId: number];
    }>();
</script>

<style scoped>
    .assigned-task-panel {
        display: flex;
        flex-direction: column;
        background: var(--light-green);
        border-radius: 30px;
        height: 200px;
        padding: 10px 20px;
        justify-content: space-around;
    }

    .task-header {
        justify-content: space-between;
        display: flex;
        border-bottom: 5px solid var(--green);
    }

    .taks-title, .task-icon {
        font-size: 20px;
    }

    #open-assigned-task {
        background: var(--green);
        border: none;
        border-radius: 40px;
        height: 30px;
        width: 40px;
        cursor: pointer;
        align-content: center;
        justify-content: center;
        display: grid;
        color: var(--purple);
        font-family: 'Sour Gummy';
        font-size: 18px;
    }

    #open-assigned-task:hover {
        background: var(--light-green);
        border: 5px solid var(--green);
    }

    .task-status {
        padding: 6px 12px;
        border-radius: 30px;
        width: 100%;
        justify-content: center;
        display: flex;
        font-size: 15px;
        color: var(--beige)
    }
    .status-review {
        background: var(--pink);
    }

    .status-progress {
        background: var(--blue);
    }

    .status-done {
        background: var(--green);
    }

    .task-date-part {
        gap: 10px;
        display: flex;
    }

    .task-students-part {
        gap: 10px;
        display: flex;
        text-wrap: 200px;
        max-height: 60px;
        overflow-y: auto;
    }
</style>