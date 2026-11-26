<script setup lang="ts">
    import { computed, ref } from 'vue';
    import SideMenu from '@/components/SideMenu.vue';
    import FilterViewButton from '@/components/FilterViewButton.vue';
    import AssignedTaskPanel from '@/components/AssignedTaskPanel.vue';
    import StudentChecklist from '@/components/StudentChecklist.vue';
    import TaskPreview from '@/components/TaskPreview.vue';
    import AssignedTaskDetails from '@/components/AssignedTaskDetails.vue';
    import GroupDropDownList from '@/components/GroupDropDownList.vue';

    import { useRouter } from 'vue-router';
    const router = useRouter();

    type Status = 'Do sprawdzenia' | 'W trakcie' | 'Zakończone';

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
    }

    interface Task {
        id: number;
        taskIcon: string;
        taskType: string;
        taskTitle: string;
        taskSubject: string;
        taskDep: string;
    }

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
        status: Status;
        groupName?: string;
    }

    const activeFilter = ref('Wszystkie');
    const isAssignTaskContainerOpen = ref(false);
    const isGroupListOpen = ref(true);
    const isStudentListOpen = ref(false);

    const taskStartTime = ref('');
    const taskEndTime = ref('');
    const taskStartDate = ref('');
    const taskEndDate = ref('');
    const assignmentTitle = ref('');
    const studentSearch = ref('');
    const assignedTaskSearch = ref('');

    const isEditingAssignedTask = ref(false);

    const studentProgress = ref<studentProgress[]>([]);

    const students = ref<student[]>([
        { id: 1, name: 'Jan Kowalski' },
        { id: 2, name: 'Anna Nowak' },
        { id: 3, name: 'Artur Lipnicki' },
        { id: 4, name: 'Imię Nazwisko' },
        { id: 5, name: 'Piotr Nowak' }
    ]);

    const groups = ref([
        { id: 1, title: 'Korepetycje matematyka', studentIds: [1, 3, 5] },
        { id: 2, title: 'Korepetycje angielski', studentIds: [1, 2, 4] }
    ]);

    const selectedstudents = ref<number[]>([]);

    const tasks = ref<Task[]>([
        { id: 1, taskIcon: '()', taskType: 'Quiz', taskTitle: 'Articles', taskSubject: 'Język angielski', taskDep: 'Podstawy' },
        { id: 2, taskIcon: '()', taskType: 'Quiz', taskTitle: 'Present Simple', taskSubject: 'Język angielski', taskDep: 'Gramatyka' },
        { id: 3, taskIcon: '()', taskType: 'Test', taskTitle: 'Całki', taskSubject: 'Matematyka', taskDep: 'Analiza' }
    ]);

    const selectedTaskIds = ref<number[]>([]);

    const assignedTasks = ref<AssignedTask[]>([
        { id: 1, title: 'Całki', taskIcon: '()', dateIcon: '()', date: '15.12.2026', time: '20:00', students: 'Jan Kowalski', studentIds: [1], taskIds: [3], status: 'W trakcie' },
        { id: 2, title: 'Articles', taskIcon: '()', dateIcon: '()', date: '15.12.2026', time: '20:00', students: 'Korepetycje angielski', studentIds: [1, 2, 4], taskIds: [1], status: 'Zakończone' },
        { id: 3, title: 'Present Simple', taskIcon: '()', dateIcon: '()', date: '15.12.2026', time: '20:00', students: 'Jan Kowalski, Artur Lipnicki', studentIds: [1, 3], taskIds: [2], status: 'W trakcie' },
        { id: 4, title: 'Całki', taskIcon: '()', dateIcon: '()', date: '15.12.2026', time: '20:00', students: 'Anna Nowak, Piotr Nowak', studentIds: [2, 5], taskIds: [3], status: 'Do sprawdzenia' },
        { id: 5, title: 'Articles', taskIcon: '()', dateIcon: '()', date: '15.12.2026', time: '20:00', students: 'Jan Kowalski', studentIds: [1], taskIds: [1], status: 'W trakcie' },
        { id: 6, title: 'Całki', taskIcon: '()', dateIcon: '()', date: '15.12.2026', time: '20:00', students: 'Jan Kowalski', studentIds: [1], taskIds: [3], status: 'Do sprawdzenia' }
    ]);

    const selectedAssignedTask = ref<AssignedTask | null>(null);

    const filterStatuses: Status[] = ['Do sprawdzenia', 'W trakcie', 'Zakończone'];

    const statusCounts = computed(() => ({
        'Wszystkie': assignedTasks.value.length,
        'Do sprawdzenia': assignedTasks.value.filter(task => task.status === 'Do sprawdzenia').length,
        'W trakcie': assignedTasks.value.filter(task => task.status === 'W trakcie').length,
        'Zakończone': assignedTasks.value.filter(task => task.status === 'Zakończone').length
    }));

    const filteredAssignedTasks = computed(() => {
        const query = assignedTaskSearch.value.trim().toLocaleLowerCase('pl');

        return assignedTasks.value.filter(task => {
            const matchesStatus = activeFilter.value === 'Wszystkie' || task.status === activeFilter.value;
            const matchesQuery = !query || [
                task.title,
                task.students,
                task.status,
                task.date
            ].some(value => value.toLocaleLowerCase('pl').includes(query));

            return matchesStatus && matchesQuery;
        });
    });

    const filteredstudents = computed(() => {
        const query = studentSearch.value.trim().toLocaleLowerCase('pl');
        return students.value.filter(person =>
            person.name.toLocaleLowerCase('pl').includes(query)
        );
    });

    function getGroupName(studentIds: number[]): string | undefined {
        const sortedIds = [...studentIds].sort((a, b) => a - b);

        return groups.value.find(group => {
            const groupIds = [...group.studentIds].sort((a, b) => a - b);

            return groupIds.length === sortedIds.length &&
                groupIds.every((id, index) => id === sortedIds[index]);
        })?.title;
    }

    function studentsForGroup(studentIds: number[]) {
        const query = studentSearch.value.trim().toLocaleLowerCase('pl');
        return students.value.filter(person =>
            studentIds.includes(person.id) &&
            person.name.toLocaleLowerCase('pl').includes(query)
        );
    }

    const selectedTasks = computed(() =>
        tasks.value.filter(task => selectedTaskIds.value.includes(task.id))
    );

    function openAssignedTaskDetails(assignedTaskId: number) {
        selectedAssignedTask.value =
            assignedTasks.value.find(task => task.id === assignedTaskId) ?? null;
    }

    function closeAssignedTaskDetails() {
        selectedAssignedTask.value = null;
    }

    function filterview(filterName: string) {
        activeFilter.value = filterName;
    }

    function openAssignPanel() {
        isEditingAssignedTask.value = false;
        resetAssignmentForm();
        isAssignTaskContainerOpen.value = true;
    }

    function closeAssignPanel() {
        isAssignTaskContainerOpen.value = false;
    }

    function resetAssignmentForm() {
        assignmentTitle.value = '';
        taskStartDate.value = '';
        taskEndDate.value = '';
        taskStartTime.value = '';
        taskEndTime.value = '';
        studentSearch.value = '';
        selectedstudents.value = [];
        selectedTaskIds.value = [];
        isGroupListOpen.value = true;
        isStudentListOpen.value = false;
        isEditingAssignedTask.value = false;
    }

    function toggleGroup(studentIds: number[]) {
        const allGroupMembersSelected = studentIds.every(id => selectedstudents.value.includes(id));

        if (allGroupMembersSelected) {
            selectedstudents.value = selectedstudents.value.filter(id => !studentIds.includes(id));
        } else {
            selectedstudents.value = [...new Set([...selectedstudents.value, ...studentIds])];
        }
    }

    function assignTasks() {
        if (!assignmentTitle.value) {
            alert('Wpisz nazwę zadania.');
            return;
        }
        
        if (selectedTaskIds.value.length === 0) {
            alert('Wybierz przynajmniej jedno zadanie.');
            return;
        }

        if (selectedstudents.value.length === 0) {
            alert('Wybierz przynajmniej jednego uczestnika lub grupę.');
            return;
        }

        if (!taskEndDate.value || !taskEndTime.value) {
            alert('Uzupełnij końcowy termin wykonania zadania.');
            return;
        }

        const selectedTaskNames = selectedTasks.value.map(task => task.taskTitle);
        const selectedstudentNames = students.value
            .filter(person => selectedstudents.value.includes(person.id))
            .map(person => person.name);

        const newTask: AssignedTask = {
            id: isEditingAssignedTask.value && selectedAssignedTask.value
                ? selectedAssignedTask.value.id
                : Math.max(0, ...assignedTasks.value.map(task => task.id)) + 1,

            title: assignmentTitle.value.trim(),
            taskIcon: '()',
            dateIcon: '()',
            date: new Date(`${taskEndDate.value}T00:00:00`).toLocaleDateString('pl-PL'),
            time: taskEndTime.value,
            startDate: taskStartDate.value,
            startTime: taskStartTime.value,
            endDate: taskEndDate.value,
            endTime: taskEndTime.value,
            students: selectedstudentNames.join(', '),
            studentIds: [...selectedstudents.value],
            taskIds: [...selectedTaskIds.value],
            status: isEditingAssignedTask.value && selectedAssignedTask.value
                ? selectedAssignedTask.value.status
                : 'W trakcie',
            groupName: getGroupName(selectedstudents.value)
        };

        if (isEditingAssignedTask.value) {
            const index = assignedTasks.value.findIndex(
                task => task.id === newTask.id
            );

            if (index !== -1) {
                assignedTasks.value[index] = newTask;
            }

            selectedAssignedTask.value = newTask;
        } else {
            assignedTasks.value.unshift(newTask);
            selectedAssignedTask.value = newTask;
        }

        isEditingAssignedTask.value = false;
        activeFilter.value = 'Wszystkie';
        assignedTaskSearch.value = '';
        closeAssignPanel();
    }

    function openGroupList() {
        isGroupListOpen.value = true;
        isStudentListOpen.value = false;
    }

    function openStudentList() {
        isStudentListOpen.value = true;
        isGroupListOpen.value = false;
    }

    function editAssignedTask() {
        if (!selectedAssignedTask.value) return;

        const task = selectedAssignedTask.value;

        isEditingAssignedTask.value = true;
        assignmentTitle.value = task.title;
        taskStartDate.value = task.startDate || '';
        taskStartTime.value = task.startTime || '';
        taskEndDate.value = task.endDate || '';
        taskEndTime.value = task.endTime || '';
        selectedstudents.value = [...task.studentIds];
        selectedTaskIds.value = [...task.taskIds];

        studentSearch.value = '';
        closeAssignedTaskDetails();
        isAssignTaskContainerOpen.value = true;
    }

    function deleteAssignedTask() {
        if (!selectedAssignedTask.value) return;

        const confirmed = confirm(
            `Czy na pewno chcesz usunąć zadanie "${selectedAssignedTask.value.title}"?`
        );

        if (!confirmed) return;

        const deletedId = selectedAssignedTask.value.id;

        assignedTasks.value = assignedTasks.value.filter(
            task => task.id !== deletedId
        );

        closeAssignedTaskDetails();
    }

    function openStudentTask(payload: { studentId: number; taskId: number }) {
        router.push({
            name: 'zadanieUcznia',
            params: {
                studentId: payload.studentId,
                taskId: payload.taskId
            }
        });
    }
</script>

<template>
    <div v-if="isAssignTaskContainerOpen" class="assign-task-container">
        <div class="assign-task-panel">
            <div class="panel-title">
                {{ isEditingAssignedTask ? 'Edytuj przypisane zadanie' : 'Przydziel zadanie' }}
            </div>
            <button class="assign-close-btn" type="button" @click="closeAssignPanel">X</button>

            <div class="assign-panel-container">
                <div class="assign-panel-left-side">
                    <div class="assign-item-group">
                        <label class="part-name" for="assignment-title">Nazwa</label>
                        <input id="assignment-title" v-model="assignmentTitle" class="assign-task-name" placeholder="np. całki" />
                    </div>

                    <div class="assign-item-group">
                        <div class="part-name">Termin wykonania</div>
                        <div class="schedule-task-inputs">
                            <span class="span-date">OD</span>
                            <input v-model="taskStartDate" type="date" class="assign-task-date" />
                            <input v-model="taskStartTime" type="time" class="assign-task-time" />
                        </div>
                        <div class="schedule-task-inputs">
                            <span class="span-date">DO</span>
                            <input v-model="taskEndDate" type="date" class="assign-task-date" />
                            <input v-model="taskEndTime" type="time" class="assign-task-time" />
                        </div>
                    </div>

                    <div class="assign-item-group">
                        <div class="part-name">Wybierz uczestnika lub grupę</div>
                        <input v-model="studentSearch" class="assign-search" placeholder="Szukaj uczestnika..." />
                        <div class="assign-student-container">
                            <div class="assign-student-header">
                                <button id="showGroupListBtn" type="button" :class="{ active: isGroupListOpen }" @click="openGroupList">Grupy</button>
                                <button id="showStudentListBtn" type="button" :class="{ active: isStudentListOpen }" @click="openStudentList">Uczestnicy</button>
                            </div>

                            <div v-show="isGroupListOpen" class="assign-group-list">
                                <GroupDropDownList
                                    v-for="group in groups"
                                    :key="group.id"
                                    :title="group.title"
                                    :students="studentsForGroup(group.studentIds)"
                                    v-model="selectedstudents"
                                />
                            </div>

                            <div v-show="isStudentListOpen" class="assign-student-list">
                                <StudentChecklist :students="filteredstudents" v-model="selectedstudents" />
                            </div>
                        </div>
                        <div class="selection-summary">Wybrani uczestnicy: {{ selectedstudents.length }}</div>
                    </div>
                </div>

                <div class="assign-panel-right-side">
                    <div class="assign-title">Wybierz zadania</div>
                    <div class="tasks-container">
                        <div v-for="task in tasks" :key="task.id" class="task-item">
                            <input v-model="selectedTaskIds" type="checkbox" :value="task.id" class="task-checkbox" />
                            <TaskPreview
                                :task-id="task.id"
                                :task-icon="task.taskIcon"
                                :task-type="task.taskType"
                                :task-title="task.taskTitle"
                                :task-subject="task.taskSubject"
                                :task-dep="task.taskDep"
                            />
                        </div>
                    </div>
                    <div class="selection-summary">Wybrane zadania: {{ selectedTaskIds.length }}</div>
                    <button id="assign-task-to-students-btn" type="button" @click="assignTasks">
                        {{ isEditingAssignedTask ? 'Zapisz zmiany' : 'Przypisz zadanie' }}
                    </button>
                </div>
            </div>
        </div>
    </div>

    <SideMenu />

    <main class="container">
        <div class="page-title">Przydzielone zadania</div>
        <button id="assign-task-btn" type="button" @click="openAssignPanel">Przydziel zadanie</button>

        <div class="assigned-task-header">
            <input
                v-model="assignedTaskSearch"
                class="assigned-search"
                type="search"
                placeholder="Szukaj zadania, grupy lub uczestnika..."
            />
            <div class="filter-view-bars">
                <FilterViewButton text="Wszystkie" :number="statusCounts['Wszystkie']" :active="activeFilter === 'Wszystkie'" @click="filterview('Wszystkie')" />
                <FilterViewButton text="Do sprawdzenia" :number="statusCounts['Do sprawdzenia']" :active="activeFilter === 'Do sprawdzenia'" @click="filterview('Do sprawdzenia')" />
                <FilterViewButton text="W trakcie" :number="statusCounts['W trakcie']" :active="activeFilter === 'W trakcie'" @click="filterview('W trakcie')" />
                <FilterViewButton text="Zakończone" :number="statusCounts['Zakończone']" :active="activeFilter === 'Zakończone'" @click="filterview('Zakończone')" />
            </div>
        </div>

        <div v-if="filteredAssignedTasks.length" class="assigned-task-container">
            <AssignedTaskPanel
                v-for="task in filteredAssignedTasks"
                :key="task.id"
                :assigned-task-id="task.id"
                :title="task.title"
                :task-icon="task.taskIcon"
                :date-icon="task.dateIcon"
                :date="task.date"
                :time="task.time"
                :students="task.students"
                :status="task.status"
                @action="openAssignedTaskDetails"
            />
        </div>
        <p v-else class="empty-state">Nie znaleziono przypisanych zadań.</p>
    </main>

    <AssignedTaskDetails
        v-if="selectedAssignedTask"
        :task="selectedAssignedTask"
        :selected-tasks="tasks.filter(task => selectedAssignedTask?.taskIds.includes(task.id))"
        :students="students"
        :progress="studentProgress"
        @close="closeAssignedTaskDetails"
        @edit="editAssignedTask"
        @delete="deleteAssignedTask"
        @open-student-task="openStudentTask"
    />
</template>

<style scoped>
    *, body {
        color: var(--purple);
        font-size: 18px;
        font-family: 'Sour Gummy';

    }

    .container {
        background: var(--beige);
        margin-left: 65px;
        width: calc(100%-65px);
        min-height: 100vh;
        padding: 30px;
        display: block;
        overflow-y: auto;
    }

    .page-title {
        font-size: 48px;
        color: var(--purple);
        
    }

    .assigned-task-header, .filter-view-bars {
        display: flex;
        gap: 5px;
    }

    .assigned-search {
        background: var(--light-green);
        border: 2px solid var(--green);
        border-radius: 40px;
        width: 350px;
        font-size: 16px;
        padding: 5px 10px;
        outline: 0;
    }

    .assigned-search::placeholder {
        color: var(--purple);
    }

    .assigned-search:hover {
        border: 5px solid var(--green);
    }

    #assign-task-btn {
        border-radius: 40px;
        height: 50px;
        width: 200px;
        justify-content: center;
        align-content: center;
        border: none;
        background: var(--green);
        position: absolute;
        right: 2%;
        top: 6%;
        cursor: pointer;
    }

    #assign-task-btn:hover {
        border-bottom: 5px solid var(--purple)
    }

    #search-btn {
        background: var(--light-green);
        border: 2px solid var(--green);
    }

    #search-btn:hover {
        border-bottom: 5px solid var(--purple);    
    }

    .assigned-task-container {
        margin-top: 30px;
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 10px;
    }

    .assign-task-container {
        background: rgba(128, 128, 128, 0.67);
        z-index: 100;
        width: 100%;
        height: 100vh;
        position: absolute;
        align-content: center;
    }

    .assign-task-panel {
        background: var(--beige);
        width: 700px;
        min-height: 667px;
        border-radius: 60px;
        padding: 10px 30px 30px 30px;
        display: flow;
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
    }

    .panel-title {
        font-size: 38px;
        justify-self: center;
    }

    .assign-close-btn {
        background: none;
        position: absolute;
        top: 4%;
        right: 5%;
        border: none;
        cursor: pointer;
        font-size: 24px;
        color: var(--pink);
    }

    .assign-close-btn:hover {
        color: var(--purple);
    }

    .assign-panel-container {
        display: flex;
        height: 565px;
    }

    .assign-panel-left-side {
        flex: 1;
        padding-right: 15px;
        gap: 10px;
        display: flex;
        flex-direction: column;
    }
    .assign-panel-right-side {
        flex: 1;
        padding-left: 15px;
        border-left: 5px solid var(--purple);
        justify-content: center;
    }

    .assign-title {
        justify-content: center;
        display: flex;
    }

    .assign-item-group {
        gap: 5px;
        display: flex;
        flex-direction: column;
        min-height: 50px;
        border-radius: 40px;
    }

    .span-date {
        font-size: 14px;
        flex: 1;
    }

    .assign-task-date {
        font-size: 16px;
        flex: 2;
        width: 130px;

        background: var(--light-green);
        padding: 5px;   
        border: 2px solid var(--green);
        border-radius: 40px;
    }

    .assign-task-name {
        background: var(--light-green);
        padding: 5px;   
        border: 2px solid var(--green);
        border-radius: 30px;
    }

    .assign-task-name::placeholder {
        color: var(--purple);
    }

    .assign-task-time {
        font-size: 16px;
        flex: 1;
        width: 90px;

        background: var(--light-green);
        padding: 5px;   
        border: 2px solid var(--green);
        border-radius: 40px;
    }

    .assign-search {
        background: var(--light-green);
        padding: 5px;   
        border: 2px solid var(--green);
        border-radius: 40px;
    }

    .assign-search::placeholder {
        color: var(--purple);
    }

    .schedule-task-inputs {
        display: flex;
        gap: 5px;
        
    }

    .assign-student-container {
        background: var(--light-green);
        
        border: 2px solid var(--green);
        border-radius: 40px;
        height: 290px;
    }

    .assign-student-header {
        border-bottom: 5px solid var(--green);
        display: flex;

    }

    .assign-group-list, .assign-student-list {
        padding: 10px;
        overflow-y: auto;
        height: 230px;
        border-radius: 0px 0px 30px 30px;
    }

    #showGroupListBtn, #showStudentListBtn {
        flex: 1;
        height: 40px;
        background: var(--light-green);
        border: none;
        cursor: pointer;
    }

    #showGroupListBtn {
        border-right: 2px solid var(--green);
        border-radius: 40px 0px 0px 0px;
    }

    #showStudentListBtn {
        border-left: 2px solid var(--green);
        border-radius: 0px 40px 0px 0px;
    }

    #showGroupListBtn:hover, #showStudentListBtn:hover {
        background: var(--green);
    }

    #showGroupListBtn.active, #showStudentListBtn.active {
        background: var(--green);
    }

    #showGroupListBtn.active:hover, #showStudentListBtn.active:hover {
        border-bottom: 5px solid var(--purple);

    }

    .tasks-container {
        background: var(--light-green);
        height: 450px;
        border-radius: 30px;
        border: 2px solid var(--green);
        overflow-y: auto;
        padding: 5px;
    }

    #assign-task-to-students-btn {
        border-radius: 40px;
        height: 50px;
        width: 200px;
        display: flow;
        justify-self: center;
        align-content: center;
        border: none;
        background: var(--green);
        cursor: pointer;
        margin-top: 10px;
    }

    #assign-task-to-students-btn:hover {
        border-bottom: 5px solid var(--purple);
    }

    .task-item {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
    }

    .task-checkbox {
        width: 16px;
        height: 16px;
        flex-shrink: 0;
        accent-color: var(--purple);
        cursor: pointer;
    }
</style>