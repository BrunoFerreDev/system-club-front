<template>
  <main class="p-8 max-w-[1440px] mx-auto w-full">
    <!-- Top Cards -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      <!-- Suspensiones Activas -->
      <BaseCard class="border border-outline-variant rounded-xl h-full">
        <div class="flex justify-between items-center mb-6">
          <div>
            <h3 class="font-headline-md text-[20px] font-bold text-primary">Suspensiones Activas</h3>
            <p class="text-label-md font-label-md text-on-surface-variant">Acción Inmediata Requerida</p>
          </div>
          <Badge variant="danger" class="font-bold text-[10px]">URGENTE</Badge>
        </div>
        <div class="space-y-4">
          <div class="flex items-center justify-between p-4 bg-error-container/20 rounded-xl border border-error-container">
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 rounded-full border-2 border-error flex items-center justify-center text-error font-bold bg-white">10</div>
              <div>
                <p class="font-bold text-error">Marcus Viana (DEL)</p>
                <p class="text-label-md text-error">Sanción de 3 Partidos • Finaliza 24 Oct</p>
              </div>
            </div>
            <IconForbid :size="20" class="text-error" />
          </div>
          <div class="flex items-center justify-between p-4 bg-surface-container-low rounded-xl border border-outline-variant">
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center font-bold bg-white">04</div>
              <div>
                <p class="font-bold text-primary">Julian Schmidt (MC)</p>
                <p class="text-label-md text-on-surface-variant">Sanción de 1 Partido • Tarjeta Roja</p>
              </div>
            </div>
            <IconClock :size="20" class="text-on-surface-variant" />
          </div>
        </div>
      </BaseCard>

      <!-- Seguimiento de Disciplina -->
      <BaseCard class="border border-outline-variant rounded-xl h-full">
        <div class="mb-6">
          <h3 class="font-headline-md text-[20px] font-bold text-primary">Seguimiento de Disciplina</h3>
          <p class="text-label-md font-label-md text-on-surface-variant">Totales Acumulados de la Temporada</p>
        </div>
        <div class="grid grid-cols-2 gap-4 mb-8">
          <div class="bg-[#FFF8E1] border-l-4 border-[#FFD700] p-4 rounded-r-lg">
            <div class="font-headline-xl text-[40px] font-bold text-[#F57F17] leading-none mb-2">42</div>
            <div class="text-label-md font-bold text-[#F57F17] uppercase">Tarjetas Amarillas</div>
          </div>
          <div class="bg-[#FFEBEE] border-l-4 border-error p-4 rounded-r-lg">
            <div class="font-headline-xl text-[40px] font-bold text-error leading-none mb-2">05</div>
            <div class="text-label-md font-bold text-error uppercase">Tarjetas Rojas</div>
          </div>
        </div>
        <div>
          <div class="flex justify-between items-center mb-2">
            <span class="text-label-md font-bold text-primary">Índice de Fair Play</span>
            <span class="text-label-md font-bold text-primary">68%</span>
          </div>
          <div class="w-full bg-surface-container h-2 rounded-full mb-1">
            <div class="bg-secondary h-2 rounded-full" style="width: 68%"></div>
          </div>
          <p class="text-[10px] text-on-surface-variant text-right italic">4º en Profesionalismo de la Liga</p>
        </div>
      </BaseCard>

      <!-- Canal de Apelaciones -->
      <div class="bg-primary-container text-on-primary rounded-xl p-8 flex flex-col h-full">
        <h3 class="font-label-md text-label-md text-on-primary-container uppercase tracking-widest mb-6">Canal de Apelaciones</h3>
        <div class="space-y-6 flex-1">
          <div>
            <h4 class="font-bold text-body-md text-white mb-1">Caso #FA-2940</h4>
            <p class="text-secondary-fixed text-label-md font-bold mb-1">En Revisión</p>
            <p class="text-on-primary-container text-[11px]">Resolución Est.: 48h</p>
          </div>
          <div>
            <h4 class="font-bold text-body-md text-white mb-1">Caso #FA-2911</h4>
            <p class="text-on-primary-container text-label-md mb-1">Apelación Rechazada</p>
            <p class="text-on-primary-container text-[11px]">12 Oct 2023</p>
          </div>
        </div>
        <button class="w-full mt-auto border border-on-primary-container/30 py-2 rounded-lg font-label-md text-label-md hover:bg-surface-container-low/10 transition-colors">
          Ver Historial
        </button>
      </div>
    </div>

    <!-- Data Table -->
    <div class="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden mt-8">
      <div class="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-outline-variant">
        <div>
          <h2 class="font-headline-md text-headline-md font-bold text-primary">Registros Disciplinarios</h2>
          <p class="text-label-md text-on-surface-variant">Base de datos completa de incidentes históricos y pendientes</p>
        </div>
        <div class="flex gap-3">
          <BaseButton variant="outline">Filtrar</BaseButton>
          <BaseButton variant="primary">Añadir Entrada</BaseButton>
        </div>
      </div>
      
      <div v-if="loading" class="flex justify-center items-center h-32">
        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>

      <div v-else>
        <DataTable :columns="columns" :data="records">
          <template #entity="{ row }">
            <div class="flex items-center gap-4">
              <div class="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center font-bold text-on-surface-variant">
                {{ row.entity.initals }}
              </div>
              <div>
                <p class="font-bold text-primary text-body-md">{{ row.entity.name }}</p>
                <p class="text-label-md text-on-surface-variant">{{ row.entity.role }}</p>
              </div>
            </div>
          </template>
          
          <template #type="{ row }">
            <Badge v-if="row.type.includes('Mala Conducta')" variant="neutral" class="bg-surface-container-high font-bold">{{ row.type }}</Badge>
            <Badge v-else-if="row.type.includes('Juego Brusco')" variant="dangerSoft" class="font-bold">{{ row.type }}</Badge>
            <Badge v-else variant="neutral" class="bg-surface-container-high font-bold">{{ row.type }}</Badge>
          </template>

          <template #details="{ row }">
            <p :class="row.type.includes('Juego Brusco') ? 'text-error font-bold' : 'text-primary'">{{ row.details }}</p>
          </template>

          <template #status="{ row }">
            <div class="flex items-center gap-2">
              <div class="w-2 h-2 rounded-full" 
                :class="row.status === 'Resuelto' || row.status === 'Caso Cerrado' ? 'bg-secondary' : 'bg-[#F57F17]'">
              </div>
              <span class="font-bold text-body-md" 
                :class="row.status === 'Resuelto' || row.status === 'Caso Cerrado' ? 'text-secondary' : 'text-on-surface'">
                {{ row.status }}
              </span>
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
          <span class="text-body-md text-on-surface-variant">Mostrando 1-3 de 28 registros</span>
          <div class="flex gap-1">
            <button class="w-8 h-8 flex items-center justify-center rounded hover:bg-surface-container"><IconChevronLeft :size="16"/></button>
            <button class="w-8 h-8 flex items-center justify-center rounded hover:bg-surface-container"><IconChevronRight :size="16"/></button>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { 
  IconForbid, 
  IconClock, 
  IconDotsVertical,
  IconChevronLeft,
  IconChevronRight
} from '@tabler/icons-vue';
import BaseCard from '../components/ui/BaseCard.vue';
import BaseButton from '../components/ui/BaseButton.vue';
import DataTable from '../components/ui/DataTable.vue';
import Badge from '../components/ui/Badge.vue';
import { getDisciplinaryRecords } from '../services';

const loading = ref(true);
const records = ref([]);

const columns = [
  { key: 'entity', label: 'ENTIDAD' },
  { key: 'date', label: 'FECHA' },
  { key: 'type', label: 'TIPO DE INCIDENTE' },
  { key: 'details', label: 'DETALLES DE LA SANCIÓN' },
  { key: 'status', label: 'ESTADO DEL COMITÉ' },
  { key: 'actions', label: 'ACCIONES' }
];

onMounted(async () => {
  try {
    records.value = await getDisciplinaryRecords();
  } catch (error) {
    console.error("Error fetching disciplinary records:", error);
  } finally {
    loading.value = false;
  }
});
</script>
