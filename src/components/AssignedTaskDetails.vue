<script setup lang="ts">
    import { useRouter } from 'vue-router';
    import TaskPreview from '@/components/TaskPreview.vue';
    const router = useRouter()
    
    interface AssignedTask {
        id: number;
        title: string;
        taskIcon: string;
        dateIcon: string;
        date: string;
        time: string;
        startDate?: string;
        startTime?: string;
        endDate?: string;
        endTime?: string;
        students: string;
        studentIds: number[];
        taskIds: number[];
        status: string;
        groupName?: string;
    }

    interface Task {
        id: number;
        taskIcon: string;
        taskType: string;
        taskTitle: string;
        taskSubject: string;
        taskDep: string;
    }

    interface student {
        id: number;
        name: string;
    }

    interface studentProgress {
        studentId: number;
        taskId: number;
        openedAt?: string;
        submittedAt?: string;
        assignmentStatus: 'Oczekuje' | 'W trakcie' | 'Oddano';
        points?: number;
    }

    const props = defineProps<{
        task: AssignedTask;
        selectedTasks: Task[];
        students: student[];
        progress: studentProgress[];
    }>();

    const emit = defineEmits<{
        close: [];
        edit: [];
        delete: [];
        openStudentTask: [payload: { studentId: number; taskId: number }];
    }>();

    function getProgress(studentId: number, taskId: number): studentProgress | undefined {
        return props.progress.find(
            item => item.studentId === studentId && item.taskId === taskId
        );
    }

    function activityLabel(item?: studentProgress): string {
        if (!item?.openedAt && !item?.submittedAt) {
            return 'Nie otwarto';
        }

        if (item.submittedAt) {
            return `Oddano: ${item.submittedAt}`;
        }

        return `Rozpoczęto: ${item.openedAt}`;
    }

    function statusClass(status: studentProgress['assignmentStatus']): string {
        return {
            'Oczekuje': 'status-waiting',
            'W trakcie': 'status-progress',
            'Oddano': 'status-submitted'
        }[status];
    }
    
</script>

<template>
    <aside class="assigned-task-details">
        <div class="details-header">
            <h2>Szczegóły zadania</h2>
            <button class="details-close-btn" type="button" @click="emit('close')">X</button>
        </div>

        <div class="details-content">
            <div class="details-title">
                <span>{{ task.taskIcon }}</span>
                <h3>{{ task.title }}</h3>
            </div>

            <section class="details-section">
                <p class="details-status" :class="{
                    'status-review': task.status === 'Do sprawdzenia',
                    'status-progress': task.status === 'W trakcie',
                    'status-done': task.status === 'Zakończone'
                }">{{ task.status }}</p>
            </section>

            <section class="details-section">
                <h4>Termin wykonania</h4>
                <p v-if="task.startDate || task.startTime">
                    Od: {{ task.startDate || '—' }} {{ task.startTime || '' }}
                    <br />
                    Do: {{ task.endDate || task.date }} {{ task.endTime || task.time }}
                </p>
                <p v-else>{{ task.date }} | {{ task.time }}</p>
            </section>

            <section class="details-section">
                <h4>Wybrane zadania</h4>
                <div v-if="selectedTasks.length" class="details-tasks">
                    <TaskPreview
                        v-for="selectedTask in selectedTasks"
                        :key="selectedTask.id"
                        :task-id="selectedTask.id"
                        :task-icon="selectedTask.taskIcon"
                        :task-type="selectedTask.taskType"
                        :task-title="selectedTask.taskTitle"
                        :task-subject="selectedTask.taskSubject"
                        :task-dep="selectedTask.taskDep"
                    />
                </div>
                <p v-else>Brak przypisanych zadań.</p>
            </section>

            <section class="details-section">
                <h4>Przypisani uczestnicy</h4>
                <p v-if="task.groupName" class="group-name">Grupa: {{ task.groupName }}</p>

                <div v-for="person in students.filter(p => task.studentIds.includes(p.id))"
                     :key="person.id" class="student-card">
                    <h5>{{ person.name }}</h5>

                    <div
                        v-for="selectedTask in selectedTasks"
                        :key="`${person.id}-${selectedTask.id}`"
                        class="student-task-row"
                    >
                        <div class="student-task-info">
                            <strong class="student-task-name">
                                {{ selectedTask.taskTitle }}
                            </strong>

                            <span class="student-activity">
                                {{ activityLabel(getProgress(person.id, selectedTask.id)) }}
                            </span>
                        </div>

                        <div class="student-task-actions">
                            <span
                                class="student-status"
                                :class="statusClass(
                                    getProgress(person.id, selectedTask.id)?.assignmentStatus || 'Oczekuje'
                                )"
                            >
                                {{
                                    getProgress(person.id, selectedTask.id)?.assignmentStatus === 'Oddano'
                                        ? `Oddano ${getProgress(person.id, selectedTask.id)?.points !== undefined
                                            ? `(${getProgress(person.id, selectedTask.id)?.points} pkt.)`
                                            : ''}`
                                        : getProgress(person.id, selectedTask.id)?.assignmentStatus || 'Oczekuje'
                                }}
                            </span>

                            <button
                                type="button"
                                class="open-student-task-btn"
                                @click="emit('openStudentTask', {
                                    studentId: person.id,
                                    taskId: selectedTask.id
                                })"
                            >
                                ->
                            </button>
                        </div>
                    </div>
                </div>
                <p v-if="!students.some(p => task.studentIds.includes(p.id))">
                    {{ task.students }}
                </p>
            </section>
        </div>
        <div class="details-actions">
            <button type="button" class="edit-btn" @click="emit('edit')">Edytuj</button>
            <button type="button" class="delete-btn" @click="emit('delete')">Usuń zadanie</button>
        </div>
    </aside>
</template>

<style scoped>
    .assigned-task-details {
        position: fixed; 
        top: 0; 
        right: 0; 
        z-index: 110; 
        width: 400px;
        max-width: 100%;
        height: 100vh; 
        padding: 25px; 
        overflow-y: auto; 
        background: var(--beige);
        box-shadow: -5px 0 20px rgba(0, 0, 0, 0.2); 
        box-sizing: border-box;
    }

    .details-header { 
        display: flex; 
        justify-content: space-between; 
        align-items: center; 
        border-bottom: 5px solid var(--green); 
        padding-bottom: 10px; 
    }

    .details-header h2 { 
        font-size: 26px; 
    }

    .details-close-btn { 
        background: none;
        position: absolute;
        top: 4%;
        right: 5%;
        border: none;
        cursor: pointer;
        font-size: 24px;
        color: var(--pink);
    }

    .details-close-btn:hover {
         color: var(--purple);
    }

    .details-content { 
        display: flex;
        flex-direction: column; 
        gap: 10px; 
        margin-top: 22px; 
    }

    .details-title { 
        display: flex; 
        align-items: center; 
        gap: 12px;
    }

    .details-title h3 { 
        font-size: 24px; 
    }

    .details-section h4 { 
        margin-bottom: 8px; 
        font-size: 18px; 
    }

    .details-section p { 
        background: var(--light-green); 
        border-radius: 20px; 
        padding: 12px; 
    }

    .details-status { 
        color: var(--beige); 
        text-align: center; 
    }

    .status-review { 
        background: var(--pink) !important; 
    }

    .status-progress { 
        background: var(--blue) !important; 
    }

    .status-done { 
        background: var(--green) !important; 
    }

    .details-tasks { 
        display: flex; 
        flex-direction: column; 
        gap: 8px; 
    }

    .student-card {
        padding: 13px;
        margin: 10px 0;
        border: 2px solid var(--green);
        border-radius: 16px;
        background: var(--light-green);
    }

    .student-card h5 { 
        margin: 0 0 10px; 
        font-size: 17px; 
    }

    .student-task-row {
        background: var(--beige);
        border-radius: 20px;
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        align-items: center;
        gap: 14px;
        padding: 5px 10px;
        margin-bottom: 5px;
    }

    .student-task-info {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 5px;
        min-width: 0;
    }

    .student-task-name {
        font-size: 15px;
        font-weight: 700;
    }

    .student-activity {
        background: transparent;
        padding: 0;
        font-size: 13px;
        color: var(--pink);
    }

    .student-task-actions {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 10px;
    }

    .student-status {
        display: inline-block;
        min-width: 85px;
        padding: 9px 12px;
        border-radius: 30px;
        text-align: center;
        font-size: 13px;
        color: var(--beige);
    }

    .status-progress {
        background: var(--blue);
    }

    .status-submitted {
        background: var(--green);
        color: var(--purple);
    }

    .status-waiting {
        background: var(--orange);
        color: var(--purple);
    }

    .open-student-task-btn {
        padding: 5px 10px;
        border: none;
        border-radius: 20px;
        background: none;
        color: var(--purple);
        cursor: pointer;
        font-size: 20px;
        color: var(--purple);
        font-family: 'Sour Gummy';
        font-size: 18px;
    }

    .open-student-task-btn:hover {
        background: var(--purple);
        color: var(--beige);
    }

    .group-name { 
        font-weight: 700;
    }

    .details-actions {
        height: 50px;
        display: flex;
        align-items: center;
        border: none;
        border-radius: 30px;
        gap: 15px;
    }

    .edit-btn, .delete-btn {
        height: 50px;
        flex: 1;
        border-radius: 30px;
        border: none;
        background: var(--light-green);
        color: var(--purple);
        font-family: 'Sour Gummy';
        font-size: 18px;
        cursor: pointer;
    }

    .delete-btn {
        background: var(--pink);
    }

    .edit-btn:hover, .delete-btn:hover {
        border-bottom: 5px solid var(--purple);
    }

</style>
