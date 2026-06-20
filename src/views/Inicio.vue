<template>
  <main class="p-8 max-w-[1440px] mx-auto w-full">
    <div class="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
      <div>
        <h1 class="font-headline-xl text-[36px] font-bold text-primary tracking-tight">Panel del Entrenador</h1>
        <p class="text-on-surface-variant font-body-md mt-1">
          Bienvenido de nuevo. Aquí está el estado operativo de su club para la Jornada 24.
        </p>
      </div>
      <div class="flex items-center gap-3">
        <BaseButton variant="outline">
          <template #icon-left>
            <IconDownload :size="18" stroke-width="2" class="mr-2" />
          </template>
          Generar Informe
        </BaseButton>
        <BaseButton variant="primary" class="bg-[#006e2d]">
          <template #icon-left>
            <IconPlus :size="18" stroke-width="2" class="mr-2" />
          </template>
          Nuevo Registro de Partido
        </BaseButton>
      </div>
    </div>

    <div v-if="loading" class="flex justify-center items-center h-64">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
    </div>
    
    <div v-else class="grid grid-cols-1 md:grid-cols-12 gap-6">
      <NextMatchCard class="md:col-span-8" :match="dashboardData?.nextMatch" />
      <SquadStatusWidget class="md:col-span-4" :status="dashboardData?.squadStatus" />
      <DisciplinaryAlertsWidget class="md:col-span-4" :alerts="dashboardData?.disciplinaryAlerts" />
      <RecentResultsWidget class="md:col-span-8" :results="dashboardData?.recentResults" />
    </div>
  </main>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { IconDownload, IconPlus } from '@tabler/icons-vue';
import BaseButton from '../components/ui/BaseButton.vue';
import NextMatchCard from '../components/dashboard/NextMatchCard.vue';
import SquadStatusWidget from '../components/dashboard/SquadStatusWidget.vue';
import DisciplinaryAlertsWidget from '../components/dashboard/DisciplinaryAlertsWidget.vue';
import RecentResultsWidget from '../components/dashboard/RecentResultsWidget.vue';
import { getDashboardData } from '../services';

const loading = ref(true);
const dashboardData = ref(null);

onMounted(async () => {
  try {
    dashboardData.value = await getDashboardData();
  } catch (error) {
    console.error("Error fetching dashboard data:", error);
  } finally {
    loading.value = false;
  }
});
</script>
