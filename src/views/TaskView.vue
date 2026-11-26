<template>
    <div class="task-placeholder">
        <h3>Placeholder otworzono zadanie {{ taskId }}</h3>
        <h3>Ucznia {{ studentId }}</h3>
    </div>
</template>

<script setup>
    import { onMounted } from 'vue'
    import { useRoute } from 'vue-router'

    const route = useRoute()

    const studentId = route.params.studentId
    const taskId = route.params.taskId

    onMounted(() => {
        console.log('Student ID:', studentId)
        console.log('Task ID:', taskId)
    })

    const props = defineProps({
        studentId: {
            type: Number,
            required: true
        },
        taskId: {
            type: Number,
            required: true
        }
    })
</script>

<style scoped>
    .task-placeholder {
        position: absolute;
        width: 200px;
        height: 200px;
    }
</style>