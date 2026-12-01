<script setup lang="ts">
import { computed, ref } from 'vue';
import SideMenu from '@/components/SideMenu.vue';
import GroupPanel from '@/components/GroupPanel.vue';
import CustomSelect from '@/components/CustomSelect.vue';

type GroupStatus = 'Aktywna' | 'Zawieszona' | 'Zakończona';
type GroupTab = 'Uczestnicy' | 'Zadania' | 'Harmonogram' | 'Informacje';
type StudentFilter = 'Wszyscy' | 'Już przypisani' | 'Nieprzypisani';
type SortOption = 'name-asc' | 'name-desc' | 'students-desc' | 'students-asc';

interface Student {
  id: number;
  name: string;
  email: string;
}

interface Group {
  id: number;
  name: string;
  description: string;
  subject: string;
  status: GroupStatus;
  days: string[];
  time: string;
  participantIds: number[];
  taskIds: number[];
  createdAt: string;
}

interface Task {
  id: number;
  title: string;
  subject: string;
}

interface Activity {
  id: number;
  groupId: number;
  studentId: number;
  description: string;
  date: string;
}

const students = ref<Student[]>([
  { id: 1, name: 'Jan Kowalski', email: 'jan.kowalski@example.com' },
  { id: 2, name: 'Anna Nowak', email: 'anna.nowak@example.com' },
  { id: 3, name: 'Artur Lipnicki', email: 'artur.lipnicki@example.com' },
  { id: 4, name: 'Imię Nazwisko', email: 'uczen@example.com' },
  { id: 5, name: 'Piotr Nowak', email: 'piotr.nowak@example.com' },
  { id: 6, name: 'Maria Wiśniewska', email: 'maria.w@example.com' }
]);

const groups = ref<Group[]>([
  {
    id: 1,
    name: 'Korepetycje angielski',
    description: 'Przygotowanie do egzaminu i rozwijanie komunikacji.',
    subject: 'Język angielski',
    status: 'Aktywna',
    days: ['Monday', 'Wednesday'],
    time: '16:00',
    participantIds: [1, 2, 4],
    taskIds: [1, 2],
    createdAt: '2026-09-01'
  },
  {
    id: 2,
    name: 'Korepetycje matematyka',
    description: 'Zajęcia z algebry i analizy matematycznej.',
    subject: 'Matematyka',
    status: 'Zakończona',
    days: ['Tuesday'],
    time: '17:30',
    participantIds: [1, 3, 5],
    taskIds: [3],
    createdAt: '2026-09-04'
  },
  {
    id: 3,
    name: 'Grupa przygotowawcza',
    description: 'Powtórzenie materiału przed sprawdzianem.',
    subject: 'Matematyka',
    status: 'Zawieszona',
    days: ['Friday'],
    time: '15:00',
    participantIds: [2, 6],
    taskIds: [],
    createdAt: '2026-10-10'
  }
]);

const tasks = ref<Task[]>([
  { id: 1, title: 'Articles – quiz', subject: 'Język angielski' },
  { id: 2, title: 'Present Simple', subject: 'Język angielski' },
  { id: 3, title: 'Całki', subject: 'Matematyka' }
]);

const activities = ref<Activity[]>([
  { id: 1, groupId: 1, studentId: 1, description: 'Oddał zadanie „Articles – quiz”.', date: '2026-11-20 16:42' },
  { id: 2, groupId: 1, studentId: 2, description: 'Rozpoczęła zadanie „Present Simple”.', date: '2026-11-19 17:10' },
  { id: 3, groupId: 2, studentId: 3, description: 'Oddał zadanie „Całki”.', date: '2026-11-18 18:05' }
]);

const weekDays = [
  { label: 'Pon', value: 'Monday', full: 'Poniedziałek' },
  { label: 'Wt', value: 'Tuesday', full: 'Wtorek' },
  { label: 'Śr', value: 'Wednesday', full: 'Środa' },
  { label: 'Czw', value: 'Thursday', full: 'Czwartek' },
  { label: 'Pt', value: 'Friday', full: 'Piątek' },
  { label: 'Sob', value: 'Saturday', full: 'Sobota' },
  { label: 'Nd', value: 'Sunday', full: 'Niedziela' }
];

const detailTabs: GroupTab[] = ['Uczestnicy', 'Zadania', 'Harmonogram', 'Informacje'];
const studentFilters: StudentFilter[] = ['Wszyscy', 'Już przypisani', 'Nieprzypisani'];

const dayNames: Record<string, string> = {
  Monday: 'Poniedziałek',
  Tuesday: 'Wtorek',
  Wednesday: 'Środa',
  Thursday: 'Czwartek',
  Friday: 'Piątek',
  Saturday: 'Sobota',
  Sunday: 'Niedziela',
};

function getDaysLabel(days: string[]): string {
  return days.map(day => dayNames[day] ?? day).join(', ');
}

const selectedStatus = ref<'all' | GroupStatus>('all');
const selectedSubject = ref('all');
const selectedSort = ref<SortOption>('name-asc');

const formStatusOptions = [
  { label: 'Aktywna', value: 'Aktywna' },
  { label: 'Zawieszona', value: 'Zawieszona' },
  { label: 'Zakończona', value: 'Zakończona' },
];

const statusOptions = [
  { label: 'Wszystkie statusy', value: 'all' },
  { label: 'Aktywna', value: 'Aktywna' },
  { label: 'Zawieszona', value: 'Zawieszona' },
  { label: 'Zakończona', value: 'Zakończona' },
];

const subjectOptions = computed(() => {
  const existingSubjects = groups.value
    .map(group => group.subject.trim())
    .filter(subject => subject.length > 0);

  const uniqueSubjects = [...new Set(existingSubjects)]
    .sort((a, b) => a.localeCompare(b, 'pl'));

  return [
    { label: 'Wszystkie przedmioty', value: 'all' },
    ...uniqueSubjects.map(subject => ({
      label: subject,
      value: subject
    }))
  ];
});

const sortOptions = [
  { label: 'Nazwa A–Z', value: 'name-asc' },
  { label: 'Nazwa Z–A', value: 'name-desc' },
  { label: 'Najwięcej uczestników', value: 'students-desc' },
  { label: 'Najmniej uczestników', value: 'students-asc' },
];

const searchQuery = ref('');


const selectedGroupId = ref<number | null>(null);
const isDetailsOpen = ref(false);
const activeTab = ref<GroupTab>('Uczestnicy');

const isEditOpen = ref(false);
const editingGroupId = ref<number | null>(null);
const formName = ref('');
const formDescription = ref('');
const formSubject = ref('');
const formStatus = ref<GroupStatus>('Aktywna');
const formDays = ref<string[]>([]);
const formTime = ref('16:00');
const formStudentIds = ref<number[]>([]);

const isStudentSearchOpen = ref(false);
const studentQuery = ref('');
const studentFilter = ref<StudentFilter>('Wszyscy');
const selectedSearchStudentIds = ref<number[]>([]);

const selectedGroup = computed<Group | null>(
  () => groups.value.find(group => group.id === selectedGroupId.value) ?? null
);



const filteredGroups = computed(() => {
  let result = [...groups.value];

  // Wyszukiwanie po nazwie, opisie i przedmiocie
  if (searchQuery.value.trim()) {
    const query = searchQuery.value
      .toLocaleLowerCase('pl')
      .trim();

    result = result.filter(group =>
      group.name.toLocaleLowerCase('pl').includes(query) ||
      group.description.toLocaleLowerCase('pl').includes(query) ||
      group.subject.toLocaleLowerCase('pl').includes(query)
    );
  }

  // Filtrowanie po statusie
  if (selectedStatus.value !== 'all') {
    result = result.filter(
      group => group.status === selectedStatus.value
    );
  }

  // Filtrowanie po przedmiocie
  if (selectedSubject.value !== 'all') {
    result = result.filter(
      group => group.subject.trim() === selectedSubject.value
    );
  }

  // Sortowanie
  switch (selectedSort.value) {
    case 'name-asc':
      result.sort((a, b) =>
        a.name.localeCompare(b.name, 'pl')
      );
      break;

    case 'name-desc':
      result.sort((a, b) =>
        b.name.localeCompare(a.name, 'pl')
      );
      break;

    case 'students-desc':
      result.sort((a, b) =>
        b.participantIds.length - a.participantIds.length
      );
      break;

    case 'students-asc':
      result.sort((a, b) =>
        a.participantIds.length - b.participantIds.length
      );
      break;
  }

  return result;
});

const groupStudents = computed(() => {
  if (!selectedGroup.value) return [];
  return students.value.filter(student => selectedGroup.value!.participantIds.includes(student.id));
});

const groupTasks = computed(() => {
  if (!selectedGroup.value) return [];
  return tasks.value.filter(task => selectedGroup.value!.taskIds.includes(task.id));
});

const groupActivities = computed(() => {
  if (!selectedGroup.value) return [];
  return activities.value
    .filter(activity => activity.groupId === selectedGroup.value!.id)
    .sort((a, b) => b.date.localeCompare(a.date));
});

const groupScheduleDays = computed(() => {
  if (!selectedGroup.value) return [];
  return weekDays.filter(day => selectedGroup.value!.days.includes(day.value));
});

const availableStudents = computed(() => {
  const query = studentQuery.value.trim().toLocaleLowerCase('pl');
  const currentIds = isEditOpen.value
    ? formStudentIds.value
    : (selectedGroup.value?.participantIds ?? []);

  return students.value.filter(student => {
    const alreadyAssigned = currentIds.includes(student.id);
    const matchesQuery = !query
      || `${student.name} ${student.email}`.toLocaleLowerCase('pl').includes(query);

    const matchesFilter =
      studentFilter.value === 'Wszyscy'
      || (studentFilter.value === 'Już przypisani' && alreadyAssigned)
      || (studentFilter.value === 'Nieprzypisani' && !alreadyAssigned);

    return matchesQuery && matchesFilter;
  });
});

function studentName(studentId: number): string {
  return students.value.find(student => student.id === studentId)?.name ?? 'Nieznany uczestnik';
}


function openDetails(groupId: number): void {
  selectedGroupId.value = groupId;
  activeTab.value = 'Uczestnicy';
  isDetailsOpen.value = true;
}

function closeDetails(): void {
  isDetailsOpen.value = false;
  selectedGroupId.value = null;
}

function resetForm(): void {
  editingGroupId.value = null;
  formName.value = '';
  formDescription.value = '';
  formSubject.value = '';
  formStatus.value = 'Aktywna';
  formDays.value = [];
  formTime.value = '16:00';
  formStudentIds.value = [];
}

function openCreateGroup(): void {
  resetForm();
  isEditOpen.value = true;
}

function openEditGroup(groupId: number): void {
  const group = groups.value.find(item => item.id === groupId);
  if (!group) return;

  editingGroupId.value = group.id;
  formName.value = group.name;
  formDescription.value = group.description;
  formSubject.value = group.subject;
  formStatus.value = group.status;
  formDays.value = [...group.days];
  formTime.value = group.time;
  formStudentIds.value = [...group.participantIds];
  isEditOpen.value = true;
}

function closeEditGroup(): void {
  isEditOpen.value = false;
  isStudentSearchOpen.value = false;
}

function toggleDay(day: string): void {
  formDays.value = formDays.value.includes(day)
    ? formDays.value.filter(value => value !== day)
    : [...formDays.value, day];
}

function saveGroup() {
  if (!formName.value.trim() || !formSubject.value.trim()) {
    window.alert('Uzupełnij nazwę grupy i przedmiot.');
    return;
  }

  const data = {
    name: formName.value.trim(),
    description: formDescription.value.trim(),
    subject: formSubject.value.trim(),
    status: formStatus.value,
    days: [...formDays.value],
    time: formTime.value,
    participantIds: [...new Set(formStudentIds.value)]
  };

  if (editingGroupId.value !== null) {
    const index = groups.value.findIndex(
      g => g.id === editingGroupId.value
    );

    if (index !== -1) {
      const existingGroup = groups.value[index];

      if (existingGroup) {
        groups.value[index] = {
          ...existingGroup,
          ...data
        };
      }
    }
  } else {
    const newGroup: Group = {
      id: Math.max(0, ...groups.value.map(g => g.id)) + 1,
      ...data,
      taskIds: [],
      createdAt: new Date().toISOString().slice(0, 10)
    };

    groups.value.push(newGroup);
  }

  isEditOpen.value = false;
}

function openStudentSearch(): void {
  studentQuery.value = '';
  studentFilter.value = 'Wszyscy';
  selectedSearchStudentIds.value = [];
  isStudentSearchOpen.value = true;
}

function isAlreadyAdded(studentId: number): boolean {
  const ids = isEditOpen.value
    ? formStudentIds.value
    : (selectedGroup.value?.participantIds ?? []);
  return ids.includes(studentId);
}

function toggleSearchStudent(studentId: number): void {
  if (isAlreadyAdded(studentId)) return;

  selectedSearchStudentIds.value = selectedSearchStudentIds.value.includes(studentId)
    ? selectedSearchStudentIds.value.filter(id => id !== studentId)
    : [...selectedSearchStudentIds.value, studentId];
}

function confirmAddStudents(): void {
  if (isEditOpen.value) {
    formStudentIds.value = [...new Set([...formStudentIds.value, ...selectedSearchStudentIds.value])];
  } else if (selectedGroup.value) {
    selectedGroup.value.participantIds = [
      ...new Set([...selectedGroup.value.participantIds, ...selectedSearchStudentIds.value])
    ];
  }

  isStudentSearchOpen.value = false;
}

function removeFormStudent(studentId: number): void {
  formStudentIds.value = formStudentIds.value.filter(id => id !== studentId);
}

function removeGroupStudent(studentId: number): void {
  if (!selectedGroup.value) return;
  selectedGroup.value.participantIds = selectedGroup.value.participantIds.filter(id => id !== studentId);
}

function deleteGroup(groupId: number): void {
  const group = groups.value.find(item => item.id === groupId);
  if (!group) return;

  if (!window.confirm(`Czy na pewno usunąć grupę „${group.name}”?`)) return;

  groups.value = groups.value.filter(item => item.id !== groupId);
  activities.value = activities.value.filter(activity => activity.groupId !== groupId);

  if (selectedGroupId.value === groupId) closeDetails();
}

function formatDate(value: string): string {
  const [date, time] = value.split(' ');
  if (!date) return value;

  const [year, month, day] = date.split('-');
  return time ? `${day}.${month}.${year} ${time}` : `${day}.${month}.${year}`;
}

function clearFilters(): void {
  searchQuery.value = '';
  selectedStatus.value = 'all';
  selectedSubject.value = 'all';
  selectedSort.value = 'name-asc';
}
</script>

<template>
  <SideMenu />

  <main class="groups-page">
    <header class="page-header">
      <h1 class="page-title">Grupy</h1>
      <button class="add-group" type="button" @click="openCreateGroup">Stwórz grupę</button>
    </header>

    <section class="toolbar">
      <label class="search-box">
        <span class="icon">()</span>
        <input v-model="searchQuery" type="search" placeholder="Szukaj grupy, przedmiotu lub opisu..." />
      </label>
      <CustomSelect
        v-model="selectedSort"
        :options="sortOptions"
        placeholder="Sortuj grupy"
      />
      <CustomSelect
        v-model="selectedStatus"
        :options="statusOptions"
        placeholder="Status grupy"
      />

      <CustomSelect
        v-model="selectedSubject"
        :options="subjectOptions"
        placeholder="Przedmiot"
      />


    </section>

    <div class="container-hint groups">
      <span>Nazwa grupy</span>
      <span>Przedmiot</span>
      <span>Ilość uczniów</span>
      <span>Status</span>
      <span>Akcje</span>
    </div>

    <section v-if="filteredGroups.length" class="groups-container">
      <GroupPanel
        v-for="group in filteredGroups"
        :key="group.id"
        :id="group.id"
        :text="group.name"
        :student-number="`${group.participantIds.length} uczniów`"
        :subject="group.subject"
        :status="group.status"
        @edit="openEditGroup"
        @open="openDetails"
        @delete="deleteGroup"
      />
    </section>

    <div v-else class="empty-state">
      <strong>Nie znaleziono grup</strong>
      <p>Zmień frazę wyszukiwania lub ustaw inne filtry.</p>
      <button class="secondary-btn" type="button" @click="clearFilters">Wyczyść filtry</button>
    </div>
  </main>

  <div v-if="isDetailsOpen && selectedGroup" class="overlay" @click.self="closeDetails">
    <section class="details-panel">
      <header class="modal-header">
        <div>
          <h2>{{ selectedGroup.name }}</h2>
          <p>{{ selectedGroup.description || 'Brak opisu grupy.' }}</p>
          <div class="chips">
            <span class="chip">{{ selectedGroup.subject }}</span>
            <span class="chip" :class="`status-${selectedGroup.status}`">{{ selectedGroup.status }}</span>
          </div>
        </div>
        <button class="close-btn" type="button" aria-label="Zamknij" @click="closeDetails">X</button>
      </header>

      <div class="stats">
        <div><small>Uczestnicy</small><b>{{ selectedGroup.participantIds.length }}</b></div>
        <div><small>Przypisane zadania</small><b>{{ selectedGroup.taskIds.length }}</b></div>
        <div>
          <small>Dni zajęć</small>
          <b>{{ getDaysLabel(selectedGroup.days) }}</b>
        </div>
      </div>

      <nav class="tabs">
        <button
          v-for="tab in detailTabs"
          :key="tab"
          type="button"
          :class="{ active: activeTab === tab }"
          @click="activeTab = tab"
        >{{ tab }}</button>
      </nav>

      <section v-if="activeTab === 'Uczestnicy'" class="tab-content">
        <div class="section-heading">
          <div><h3>Uczestnicy grupy</h3><small>{{ groupStudents.length }} przypisanych osób</small></div>
          <button class="small-orange-btn" type="button" @click="openStudentSearch">Dodaj uczestników</button>
        </div>

        <div v-if="groupStudents.length" class="student-list">
          <div v-for="student in groupStudents" :key="student.id" class="student-row">
            <span class="avatar">{{ student.name.split(' ').map(part => part[0]).slice(0, 2).join('') }}</span>
            <div class="student-info">
              <b>{{ student.name }}</b>
              <small>{{ student.email }}</small>
            </div>
            <button class="remove-student-btn" type="button" @click="removeGroupStudent(student.id)">Usuń</button>
          </div>
        </div>
        <p v-else class="empty-message">Ta grupa nie ma jeszcze uczestników.</p>

        <div class="activity-section">
          <h3>Ostatnie aktywności uczniów</h3>
          <div v-if="groupActivities.length">
            <div v-for="activity in groupActivities.slice(0, 5)" :key="activity.id" class="activity-row">
              <span class="activity-dot"></span>
              <div>
                <b>{{ studentName(activity.studentId) }}</b>
                <p>{{ activity.description }}</p>
                <small>{{ formatDate(activity.date) }}</small>
              </div>
            </div>
          </div>
          <p v-else class="empty-message">Brak zarejestrowanych aktywności.</p>
        </div>
      </section>

      <section v-else-if="activeTab === 'Zadania'" class="tab-content">
        <h3>Zadania grupy ({{ groupTasks.length }})</h3>
        <div v-if="groupTasks.length" class="student-list">
          <div v-for="task in groupTasks" :key="task.id" class="task-row">
            <b>{{ task.title }}</b><small>{{ task.subject }}</small>
          </div>
        </div>
        <p v-else class="empty-message">Nie przypisano jeszcze żadnych zadań.</p>
      </section>

      <section v-else-if="activeTab === 'Harmonogram'" class="tab-content">
        <h3>Harmonogram zajęć</h3>
        <div v-if="groupScheduleDays.length" class="student-list">
          <div v-for="day in groupScheduleDays" :key="day.value" class="schedule-row">
            <b>{{ day.full }}</b><span>{{ selectedGroup.time }}</span>
          </div>
        </div>
        <p v-else class="empty-message">Nie ustawiono dni spotkań.</p>
      </section>

      <section v-else class="tab-content">
        <h3>Informacje o grupie</h3>
        <dl class="info-list">
          <div><dt>Nazwa</dt><dd>{{ selectedGroup.name }}</dd></div>
          <div><dt>Opis</dt><dd>{{ selectedGroup.description || 'Brak opisu' }}</dd></div>
          <div><dt>Przedmiot</dt><dd>{{ selectedGroup.subject }}</dd></div>
          <div><dt>Status</dt><dd>{{ selectedGroup.status }}</dd></div>
          <div><dt>Utworzono</dt><dd>{{ selectedGroup.createdAt }}</dd></div>
        </dl>
      </section>

      <footer class="modal-actions">
        <button class="delete-btn" type="button" @click="deleteGroup(selectedGroup.id)">Usuń grupę</button>
        <button class="save-btn" type="button" @click="openEditGroup(selectedGroup.id)">Edytuj grupę</button>
      </footer>
    </section>
  </div>

  <div v-if="isEditOpen" class="overlay" @click.self="closeEditGroup">
    <section class="edit-group-panel">
      <header class="modal-header">
        <h2 class="panel-title">{{ editingGroupId === null ? 'Stwórz grupę' : 'Edytuj grupę' }}</h2>
        <button class="close-btn" type="button" aria-label="Zamknij" @click="closeEditGroup">X</button>
      </header>

      <div class="items-container">
        <label class="field-group">
          <span class="icon">()</span>
          <input v-model="formName" class="group-name" placeholder="Nazwa grupy" />
        </label>
        <label class="field-group">
          <span class="icon">()</span>
          <input v-model="formDescription" class="group-description" placeholder="Opis" />
        </label>
        <label class="field-group">
          <span class="icon">()</span>
          <input v-model="formSubject" class="group-subject" placeholder="Przedmiot" />
        </label>
        <label class="field-group status-field">
          <span>Status grupy</span>
          <CustomSelect
            v-model="formStatus"
            :options="formStatusOptions"
            placeholder="Sortuj grupy"
          />
        </label>

        <div class="field-group date-field">
          <span class="icon">()</span>
          <div class="schedule-inputs">
            <div class="week-days">
              <button
                v-for="day in weekDays"
                :key="day.value"
                type="button"
                class="day-option"
                :class="{ selected: formDays.includes(day.value) }"
                @click="toggleDay(day.value)"
              >{{ day.label }}</button>
            </div>
            <input v-model="formTime" type="time" class="group-time" />
          </div>
        </div>

        <div class="participants-field">
          <div class="section-heading">
            <strong>Uczestnicy ({{ formStudentIds.length }})</strong>
            <button class="small-orange-btn" type="button" @click="openStudentSearch">Dodaj uczestnika</button>
          </div>
          <div class="selected-students">
            <div v-for="studentId in formStudentIds" :key="studentId" class="selected-student">
              <span>{{ studentName(studentId) }}</span>
              <button type="button" @click="removeFormStudent(studentId)">X</button>
            </div>
            <p v-if="!formStudentIds.length" class="empty-message">Nie dodano uczestników.</p>
          </div>
        </div>

        <button id="save-group-btn" type="button" @click="saveGroup">Zapisz</button>
      </div>
    </section>
  </div>

  <div v-if="isStudentSearchOpen" class="overlay student-overlay" @click.self="isStudentSearchOpen = false">
    <section class="search-students-panel">
      <header class="modal-header">
        <h2 class="panel-title">Wyszukaj uczestnika</h2>
        <button class="close-btn" type="button" aria-label="Zamknij" @click="isStudentSearchOpen = false">X</button>
      </header>

      <label class="field-group search-student-field">
        <span class="icon">()</span>
        <input v-model="studentQuery" class="search-student" type="search" placeholder="Szukaj uczestnika" />
      </label>

      <div class="student-filters">
        <button
          v-for="filter in studentFilters"
          :key="filter"
          type="button"
          :class="{ selected: studentFilter === filter }"
          @click="studentFilter = filter"
        >{{ filter }}</button>
      </div>

      <p class="selected-counter">Zaznaczono: {{ selectedSearchStudentIds.length }}</p>

      <div class="student-search-results">
        <div v-for="student in availableStudents" :key="student.id" class="student-row">
          <span class="avatar">{{ student.name.split(' ').map(part => part[0]).slice(0, 2).join('') }}</span>
          <div class="student-info">
            <b>{{ student.name }}</b>
            <small>{{ student.email }}</small>
          </div>
          <span v-if="isAlreadyAdded(student.id)" class="already-added">Już przypisany</span>
          <button
            v-else
            type="button"
            class="add-student-toggle"
            :class="{ selected: selectedSearchStudentIds.includes(student.id) }"
            @click="toggleSearchStudent(student.id)"
          >{{ selectedSearchStudentIds.includes(student.id) ? 'Wybrano ✓' : 'Dodaj +' }}</button>
        </div>
        <p v-if="!availableStudents.length" class="empty-message">Nie znaleziono uczestników pasujących do wyszukiwania.</p>
      </div>

      <footer class="modal-actions">
        <button class="cancel-btn" type="button" @click="isStudentSearchOpen = false">Anuluj</button>
        <button class="save-btn" type="button" :disabled="!selectedSearchStudentIds.length" @click="confirmAddStudents">
          Dodaj wybranych ({{ selectedSearchStudentIds.length }})
        </button>
      </footer>
    </section>
  </div>
</template>

<style scoped>
  *, body {
    color: var(--purple);
    font-size: 18px;
    font-family: 'Sour Gummy';

  }
  button, input, select { font: inherit; }
  button { cursor: pointer; }
  .groups-page {
    min-height: 100vh;
    margin-left: 65px;
    width: calc(100% - 65px);
    padding: 30px;
    background: var(--beige);
    color: var(--purple);
    font-family: 'Sour Gummy', sans-serif;
    overflow-y: auto;
  }
  .page-header { 
    display: flex;
    align-items: center; 
    justify-content: space-between; 
    gap: 20px;
  }

  .page-title { 
    font-size: 48px; 
    color: var(--purple); 
  }

  .add-group, #save-group-btn, .small-orange-btn {
    border: none;
    border-radius: 40px;
    background: var(--orange);
    color: var(--purple);
    cursor: pointer;
    justify-content: center;
    align-content: center;
    min-height: 50px; 
    min-width: 150px;
    padding: 8px 18px; 
  }

  #save-group-btn:hover, .small-orange-btn:hover { 
    background: var(--yellow); 
    border: 5px solid var(--orange); 
  }

  .add-group:hover {
    border-bottom: 5px solid var(--purple);
  }

  .toolbar { 
    display: grid; 
    grid-template-columns: minmax(220px, 1.7fr) repeat(3, minmax(130px, 1fr)); 
    gap: 10px; 
    margin-bottom: 16px; 
  }

  .search-box, .toolbar select {
    display: flex; 
    align-items: center; 
    gap: 10px; 
    padding: 10px 20px;
    border: none; 
    border-radius: 40px; 
    background: var(--yellow); 
    color: var(--purple);
    height: 50px;
    cursor: pointer;
    font-size: 16px;
  }
  .toolbar select option {
    background: var(--yellow);
    font-size: 14px;
    border: none;
  }

  .search-box {
    border: 2px solid var(--orange);
  }

  .search-box:hover {
    border: 5px solid var(--orange);
  }

  .toolbar select:hover {
    border: 5px solid var(--orange);
  }

  .search-box input {
    width: 100%; 
    min-width: 0; 
    outline: 0; 
    border: none;
    background: transparent; 
    color: var(--purple); 
    font-size: 15px; 
  }

  .search-box input::placeholder { 
    color: var(--purple); 
    opacity: 60%; 
  }

  .search-box .icon { 
    font-size: 22px; 
  }

  .toolbar select { 
    width: 100%; 
    padding: 10px 15px;
    font-size: 14px; 
  }

  .container-hint.groups {
    display: grid; 
    grid-template-columns: 2fr 1.2fr 1fr 1fr 150px; 
    gap: 10px; 
    padding: 0 18px 8px; 
    color: var(--purple); 
    opacity: 60%; 
    font-size: 14px; 
  }

  .groups-container { 
    display: grid; 
    gap: 10px; 
  }

  .empty-state { 
    padding: 30px; 
    text-align: center; 
    border-radius: 30px; 
    background: var(--yellow); 
    color: var(--purple); 
  }

  .empty-state p { 
    margin: 8px 0 15px; 
  }

  .secondary-btn, .cancel-btn { 
    border: 2px solid var(--orange); 
    border-radius: 30px; 
    padding: 9px 16px; 
    background: var(--beige); 
    color: var(--purple); 
  }

  .overlay { 
    position: fixed; 
    inset: 0; 
    z-index: 100;
    display: flex; 
    align-items: center; 
    justify-content: center; 
    padding: 18px; 
    background: rgba(128, 128, 128, 0.7);
  }

  .edit-group-panel, .search-students-panel, .details-panel {
    position: relative; 
    width: min(550px, calc(100vw - 28px)); 
    max-height: 92vh;
    overflow-y: auto;
    padding: 10px 30px 30px 30px;
    border-radius: 40px; 
    background: var(--beige); 
    color: var(--purple);
  }

  .details-panel { 
    width: min(760px, calc(100vw - 28px)); 
  }

  .search-students-panel {
    width: min(550px, calc(100vw - 28px)); 
  }

  .modal-header { 
    display: flex; 
    align-items: flex-start; 
    justify-content: space-between; 
    gap: 15px; 
    position: relative; 
  }

  .panel-title { 
    margin: 10px 0 15px; 
    font-size: 38px; 
    font-weight: 400; 
    text-align: center; 
  }

  .close-btn { 
    flex: 0 0 auto; 
    border: 0; 
    background: none; 
    color: var(--pink); 
    font-size: 24px; 
    cursor: pointer; 
  }

  .close-btn:hover { 
    color: var(--purple); 
  }

  .items-container { 
    display: grid; 
    gap: 10px; 
  }

  .field-group { 
    display: flex; 
    align-items: center; 
    gap: 10px; 
    width: 100%; 
    min-height: 50px; 
    padding: 10px 20px;
    border: 5px solid var(--orange); 
    border-radius: 40px; 
    background: var(--yellow); 
  }

  .field-group input, .field-group select { 
    width: 100%;
    min-width: 0; 
    border: 0; 
    border-bottom: 1px solid var(--purple); 
    outline: 0; 
    background: transparent; 
    color: var(--purple); 
  }

  .field-group input::placeholder { 
    color: var(--purple); 
    opacity: 60%; 
  }

  .field-group.status-field .custom-select{
    width: 200px;
  }
  .status-field { 
    justify-content: space-between; 
  }

  .status-field select { 
    max-width: 62%; 
  }

  .date-field { 
    min-height: 105px; 
  }

  .schedule-inputs { 
    display: flex; 
    flex: 1; 
    min-width: 0; 
    flex-direction: column; 
    gap: 7px; 
  }

  .week-days { 
    display: flex; 
    gap: 4px; 
    justify-content: space-between; 
  }

  .day-option { 
    flex: 1; 
    min-width: 0; 
    padding: 5px 2px; 
    border: 2px solid var(--orange); 
    border-radius: 8px; 
    background: var(--beige); 
    color: var(--purple); 
    font-size: 13px; 
  }

  .day-option:hover { 
    background: var(--orange); 
  }

  .day-option.selected { 
    background: var(--purple); 
    color: var(--beige); 
  }

  .group-time { 
    width: 100%; 
    padding: 5px; 
    border: 2px solid var(--orange) !important; 
    border-radius: 8px; 
    background: var(--beige) !important; 
  }

  .participants-field {
    display: grid; 
    gap: 9px; 
    padding: 12px; 
    border: 5px solid var(--orange); 
    border-radius: 25px; 
    background: var(--yellow); 
  }

  .section-heading { 
    display: flex; 
    align-items: center; 
    justify-content: space-between; 
    gap: 10px; 
  }

  .small-orange-btn { 
    padding: 8px 13px; 
    font-size: 14px; 
  }

  .selected-students { 
    display: grid; 
    gap: 6px; 
    max-height: 170px; 
    overflow-y: auto; 
  }

  .selected-student { 
    display: flex; 
    justify-content: space-between; 
    align-items: center; 
    padding: 7px 12px; 
    border-radius: 20px; 
    background: var(--beige); 
  }

  .selected-student button { 
    border: none; 
    background: none; 
    color: var(--pink); 
  }

  .selected-student button:hover {
    color: var(--purple);
  }

  #save-group-btn { 
    justify-self: end; 
    min-width: 110px; 
    min-height: 50px; 
    padding: 5px 10px; 
  }

  .student-filters { 
    display: flex; 
    flex-wrap: wrap; 
    gap: 6px; 
    margin: 10px 0; 
  }

  .student-filters button { 
    padding: 5px 10px; 
    border: 2px solid var(--orange); 
    border-radius: 20px; 
    background: var(--beige); 
    color: var(--purple); 
    font-size: 13px; 
  }

  .student-filters button:hover {
    background: var(--yellow);
  }

  .student-filters button.selected { 
    background: var(--purple); 
    color: var(--beige);
    border-color: var(--purple); 
  }

  .selected-counter { 
    margin: 8px 0; 
    font-size: 14px; 
  }

  .student-search-results { 
    display: grid; 
    gap: 6px; 
    max-height: 300px; 
    overflow-y: auto; 
  }

  .student-list { 
    display: grid; 
    gap: 6px; 
  }

  .student-row, .task-row, .schedule-row { 
    display: flex; 
    align-items: center; 
    gap: 10px; 
    padding: 9px 12px; 
    border-radius: 22px; 
    background: var(--yellow); 
  }

  .avatar { 
    display: grid; 
    flex: 0 0 36px; 
    width: 36px; 
    height: 36px; 
    place-items: center; 
    border-radius: 50%; 
    background: var(--orange); 
    font-size: 12px; 
  }

  .student-info { 
    display: grid; 
    flex: 1; 
    min-width: 0; 
    gap: 3px; 
  }

  .student-info b { 
    overflow: hidden; 
    text-overflow: ellipsis; 
    white-space: nowrap; 
  }

  .student-info small, .already-added { 
    font-size: 11px; 
    opacity: 60%; 
  }

  .remove-student-btn, .add-student-toggle { 
    border: 0;
    border-radius: 20px; 
    padding: 5px 10px; 
    background: var(--orange); 
    color: var(--purple); 
    font-size: 14px; 
  }

  .add-student-toggle:hover { 
    border: 3px solid var(--purple);

  }

  .add-student-toggle.selected { 
    background: var(--purple); 
    color: var(--beige); 
  }

  .empty-message { 
    padding: 15px; 
    text-align: center; 
    opacity: 60%; 
  }

  .details-panel h2 { 
    margin: 5px 0; 
    font-size: 32px; 
  }

  .details-panel h3 {
    margin: 0 0 10px; 
    font-size: 20px; 
  }

  .details-panel .modal-header p { 
    margin: 5px 0; 
  }

  .chips { 
    display: flex; 
    gap: 7px; 
    margin: 10px 0; 
  }

  .chip {
    padding: 6px 12px; 
    border-radius: 20px; 
    background: var(--yellow); 
    font-size: 13px; 
  }

  .status-Aktywna {
    color: var(--green); 
    background: var(--beige);
    border: 2px solid var(--green);
  }

  .status-Zawieszona { 
    color: var(--blue);
    background: var(--beige);
    border: 2px solid var(--blue);
  }

  .status-Zakończona { 
    color: var(--pink);
    background: var(--beige);
    border: 2px solid var(--pink);
  }

  .stats { 
    display: grid; 
    grid-template-columns: repeat(3, 1fr); 
    gap: 8px; 
    margin: 15px 0; 
  }

  .stats div { 
    padding: 12px; 
    border: 3px solid var(--orange); 
    border-radius: 22px; 
    background: var(--yellow);
  }

  .stats small, .stats b { 
    display: block; 
  }

  .stats small { 
    font-size: 12px; 
  }

  .stats b { 
    margin-top: 4px; 
    font-size: 23px; 
  }

  .tabs { 
    display: flex; 
    gap: 5px; overflow-x: auto; 
    padding: 5px; 
    border-radius: 25px; 
    background: var(--yellow); 
  }

  .tabs button { 
    flex: 1;
    min-width: max-content; 
    height: 50px;
    border: 0; 
    border-radius: 20px; 
    background: none; 
    color: var(--purple); 
  }

  .tabs button:hover {
    border: 5px solid var(--orange);
  }

  .tabs button.active { 
    background: var(--orange); 
  }

  .tab-content { 
    min-height: 200px; 
    padding: 18px 0 5px; 
  }

  .tab-content > h3 { 
    margin-bottom: 12px; 
  }

  .activity-section { 
    margin-top: 20px; 
  }

  .activity-row { 
    display: flex; 
    gap: 10px; 
    padding: 8px 4px; 
  }

  .activity-row p { 
    margin: 3px 0; 
    font-size: 14px; 
  }

  .activity-row small { 
    font-size: 11px; 
    opacity: 60%; 
  }

  .activity-dot { 
    width: 9px; 
    height: 9px; 
    flex: 0 0 9px; 
    margin-top: 6px; 
    border-radius: 50%; 
    background: var(--orange); 
  }

  .task-row, .schedule-row { 
    justify-content: space-between; 
  }

  .task-row small { 
    margin-left: auto; 
    font-size: 12px; 
  }

  .info-list { 
    display: grid; 
    gap: 8px; 
      
  }

  .info-list div { 
    display: grid; 
    grid-template-columns: 120px 1fr; 
    gap: 10px; 
    padding: 8px 0; 
  }

  .info-list dt { 
    opacity: 60%; 
  }

  .info-list dd { 
    margin: 0; 
    font-size: 16px;
  }

  .modal-actions { 
    display: flex; 
    justify-content: space-between; 
    gap: 10px;
    margin-top: 18px; 
    padding-top: 14px; 
    border-top: 2px solid var(--orange); 
  }

  .save-btn, .delete-btn { 
    border: none; 
    border-radius: 30px; 
    padding: 10px 20px; 
    background: var(--orange); 
    color: var(--purple);
    height: 50px;
    cursor: pointer;
  }

  .save-btn:hover { 
    border-bottom: 5px solid var(--purple);
  }

  .save-btn:disabled { 
    opacity: 60%; 
    cursor: not-allowed; 
  }

  .delete-btn { 
    background: var(--pink); 
  }

  .delete-btn:hover { 
    border-bottom: 5px solid var(--purple);
  }

</style>