<template>
  <main class="p-8 max-w-[1440px] mx-auto w-full">
    
    <!-- Title & Tabs -->
    <div class="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
      <h1 class="font-headline-xl text-[36px] font-bold text-primary tracking-tight">Gestión de Equipo</h1>
      <div class="flex bg-surface-container-low rounded-lg p-1 border border-outline-variant">
        <button 
          @click="activeTab = 'jugadores'"
          :class="['px-6 py-2 rounded-md font-bold text-body-md transition-all', activeTab === 'jugadores' ? 'bg-white shadow-sm text-primary' : 'text-on-surface-variant hover:text-primary']"
        >
          Jugadores
        </button>
        <button 
          @click="activeTab = 'tecnicos'"
          :class="['px-6 py-2 rounded-md font-bold text-body-md transition-all', activeTab === 'tecnicos' ? 'bg-white shadow-sm text-primary' : 'text-on-surface-variant hover:text-primary']"
        >
          Cuerpo Técnico
        </button>
      </div>
    </div>

    <!-- Top Metrics -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <BaseCard>
        <div class="flex justify-between items-start">
          <div>
            <h3 class="text-label-md text-on-surface-variant font-bold uppercase tracking-wider mb-2">
              {{ activeTab === 'jugadores' ? 'Total de Jugadores' : 'Total Cuerpo Técnico' }}
            </h3>
            <div class="font-headline-xl text-[40px] font-bold text-primary mb-2">
              {{ activeTab === 'jugadores' ? '28' : '14' }}
            </div>
            <div class="text-secondary font-label-md">+2 registrados este mes</div>
          </div>
          <IconUsers :size="24" class="text-on-surface-variant" />
        </div>
      </BaseCard>

      <BaseCard>
        <div class="flex justify-between items-start">
          <div>
            <h3 class="text-label-md text-on-surface-variant font-bold uppercase tracking-wider mb-2">Edad Promedio</h3>
            <div class="font-headline-xl text-[40px] font-bold text-primary mb-2">
              {{ activeTab === 'jugadores' ? '24.6' : '45.2' }}
            </div>
            <div class="text-on-surface-variant font-label-md">Promedio liga: {{ activeTab === 'jugadores' ? '25.2' : '44.1' }}</div>
          </div>
          <IconCalendarEvent :size="24" class="text-on-surface-variant" />
        </div>
      </BaseCard>

      <BaseCard>
        <div class="flex justify-between items-start">
          <div>
            <h3 class="text-label-md text-on-surface-variant font-bold uppercase tracking-wider mb-2">
              {{ activeTab === 'jugadores' ? 'Posición Más Valiosa' : 'Presupuesto Asignado' }}
            </h3>
            <div class="font-headline-xl text-[40px] font-bold text-primary mb-2">
              {{ activeTab === 'jugadores' ? 'DEL' : '15%' }}
            </div>
            <div class="text-on-surface-variant font-label-md">
              {{ activeTab === 'jugadores' ? '8 delanteros activos listados' : 'Del presupuesto salarial' }}
            </div>
          </div>
          <IconStar :size="24" class="text-on-surface-variant" />
        </div>
      </BaseCard>
    </div>

    <!-- Filters and Actions -->
    <div class="bg-surface-container-lowest border border-outline-variant rounded-t-xl p-4 flex flex-col md:flex-row gap-4 justify-between items-center mt-8">
      <div class="flex flex-wrap gap-4 flex-1">
        <div class="flex flex-col gap-1">
          <label class="text-label-md text-on-surface-variant">
            {{ activeTab === 'jugadores' ? 'Posición' : 'Rol' }}
          </label>
          <select class="border border-outline-variant rounded-lg px-3 py-2 text-body-md bg-white focus:ring-primary w-40">
            <option>{{ activeTab === 'jugadores' ? 'Todas las posiciones' : 'Todos los roles' }}</option>
          </select>
        </div>
        <div class="flex flex-col gap-1">
          <label class="text-label-md text-on-surface-variant">Estado</label>
          <select class="border border-outline-variant rounded-lg px-3 py-2 text-body-md bg-white focus:ring-primary w-40">
            <option>Todos los estados</option>
          </select>
        </div>
        <div class="flex flex-col gap-1 flex-1 min-w-[200px]">
          <label class="text-label-md text-on-surface-variant">Buscar Nombre</label>
          <div class="relative">
            <IconSearch :size="18" class="absolute left-3 top-2.5 text-on-surface-variant" />
            <input type="text" placeholder="Filtrar por nombre..." class="pl-9 w-full border border-outline-variant rounded-lg px-3 py-2 text-body-md focus:ring-primary" />
          </div>
        </div>
      </div>
      <div class="mt-5 md:mt-0">
        <BaseButton variant="primary">
          <template #icon-left>
            <IconUserPlus :size="18" stroke-width="2" class="mr-2" />
          </template>
          Registrar Nuevo {{ activeTab === 'jugadores' ? 'Jugador' : 'Miembro' }}
        </BaseButton>
      </div>
    </div>

    <!-- Data Table -->
    <div v-if="loading" class="flex justify-center items-center h-32 bg-surface-container-lowest border border-outline-variant border-t-0 rounded-b-xl">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
    </div>
    
    <div v-else class="border border-outline-variant border-t-0 rounded-b-xl overflow-hidden">
      <DataTable :columns="currentColumns" :data="currentData">
        <template #person="{ row }">
          <div class="flex items-center gap-3">
            <img :src="row.image" class="w-10 h-10 rounded-full bg-surface-container-high" alt="" />
            <div>
              <div class="font-bold text-body-md text-primary">{{ row.name }}</div>
              <div class="text-label-md text-on-surface-variant">Reg {{ row.id }}</div>
            </div>
          </div>
        </template>
        
        <!-- Player specific slot -->
        <template #position="{ row }">
          <Badge v-if="row.position === 'DEL'" variant="info" class="bg-primary-container text-white">{{ row.position }}</Badge>
          <Badge v-else-if="row.position === 'DEF'" variant="info">{{ row.position }}</Badge>
          <Badge v-else-if="row.position === 'MED'" variant="info">{{ row.position }}</Badge>
          <Badge v-else-if="row.position === 'POR'" variant="info">{{ row.position }}</Badge>
        </template>

        <template #number="{ row }">
          <span class="font-bold font-tabular-nums text-body-md">{{ row.number }}</span>
        </template>

        <!-- Staff specific slot -->
        <template #role="{ row }">
          <Badge variant="neutral" class="bg-surface-container-high font-bold">{{ row.role }}</Badge>
        </template>
        
        <template #status="{ row }">
          <div class="flex items-center gap-2">
            <div class="w-2 h-2 rounded-full" :class="row.status === 'Activo' ? 'bg-secondary' : 'bg-error'"></div>
            <span :class="row.status === 'Activo' ? 'text-secondary' : 'text-error'" class="font-bold text-body-md">
              {{ row.status }}
            </span>
          </div>
        </template>

        <template #discipline="{ row }">
          <div class="flex gap-2">
            <Badge variant="warning" class="font-bold">{{ row.cards.yellow }}</Badge>
            <Badge variant="dangerSoft" class="font-bold">{{ row.cards.red }}</Badge>
          </div>
        </template>

        <template #actions="{ row }">
          <button class="text-on-surface-variant hover:text-primary transition-colors">
            <IconDotsVertical :size="18" />
          </button>
        </template>
      </DataTable>
      
      <!-- Pagination -->
      <div class="bg-surface-container-low p-4 flex justify-between items-center border-t border-outline-variant">
        <span class="text-body-md text-on-surface-variant">
          Mostrando del 1 al {{ currentData.length }} de {{ activeTab === 'jugadores' ? '28' : '14' }} registros
        </span>
        <div class="flex gap-1">
          <button class="w-8 h-8 flex items-center justify-center rounded border border-outline-variant bg-white text-on-surface-variant hover:bg-surface-container"><IconChevronLeft :size="16"/></button>
          <button class="w-8 h-8 flex items-center justify-center rounded border border-primary bg-primary text-white font-bold">1</button>
          <button class="w-8 h-8 flex items-center justify-center rounded border border-outline-variant bg-white hover:bg-surface-container">2</button>
          <button class="w-8 h-8 flex items-center justify-center rounded border border-outline-variant bg-white hover:bg-surface-container">3</button>
          <button class="w-8 h-8 flex items-center justify-center rounded border border-outline-variant bg-white text-on-surface-variant hover:bg-surface-container"><IconChevronRight :size="16"/></button>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { 
  IconUsers, 
  IconCalendarEvent, 
  IconStar, 
  IconSearch, 
  IconUserPlus, 
  IconDotsVertical,
  IconChevronLeft,
  IconChevronRight
} from '@tabler/icons-vue';
import BaseCard from '../components/ui/BaseCard.vue';
import BaseButton from '../components/ui/BaseButton.vue';
import DataTable from '../components/ui/DataTable.vue';
import Badge from '../components/ui/Badge.vue';
import { getPlayers, getCoachingStaff } from '../services';

const loading = ref(true);
const activeTab = ref('jugadores');
const players = ref([]);
const staff = ref([]);

const playerColumns = [
  { key: 'person', label: 'JUGADOR' },
  { key: 'position', label: 'POSICIÓN' },
  { key: 'number', label: 'N°' },
  { key: 'status', label: 'ESTADO' },
  { key: 'discipline', label: 'DISCIPLINA' },
  { key: 'actions', label: 'ACCIONES' }
];

const staffColumns = [
  { key: 'person', label: 'MIEMBRO CT' },
  { key: 'role', label: 'ROL' },
  { key: 'status', label: 'ESTADO' },
  { key: 'discipline', label: 'DISCIPLINA' },
  { key: 'actions', label: 'ACCIONES' }
];

const currentColumns = computed(() => {
  return activeTab.value === 'jugadores' ? playerColumns : staffColumns;
});

const currentData = computed(() => {
  return activeTab.value === 'jugadores' ? players.value : staff.value;
});

onMounted(async () => {
  try {
    const [playersData, staffData] = await Promise.all([
      getPlayers(),
      getCoachingStaff()
    ]);
    players.value = playersData;
    staff.value = staffData;
  } catch (error) {
    console.error("Error fetching data:", error);
  } finally {
    loading.value = false;
  }
});
</script>
