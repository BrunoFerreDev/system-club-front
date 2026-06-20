<template>
  <main class="p-8 max-w-[1440px] mx-auto w-full">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-start justify-between mb-8 gap-4">
      <div class="max-w-2xl">
        <h1 class="font-headline-xl text-[36px] font-bold text-primary tracking-tight">Calendario y Jornadas</h1>
        <p class="text-on-surface-variant font-body-md mt-1">
          Gestiona los próximos encuentros, designaciones de árbitros e historial de partidos.
        </p>
      </div>
      <div class="flex flex-col gap-3">
        <div class="flex items-center gap-2">
          <div class="flex border border-outline-variant rounded-lg overflow-hidden bg-white">
            <button class="px-4 py-2 text-label-md font-bold bg-surface-container-low text-primary border-r border-outline-variant flex items-center gap-2">
              <IconList :size="16" /> Vista de Lista
            </button>
            <button class="px-4 py-2 text-label-md font-bold text-on-surface-variant hover:bg-surface-container flex items-center gap-2">
              <IconCalendarEvent :size="16" /> Calendario
            </button>
          </div>
          <select class="border border-outline-variant rounded-lg px-4 py-2 text-label-md font-bold text-on-surface-variant bg-white focus:ring-primary outline-none">
            <option>Todas las Competiciones</option>
          </select>
        </div>
        <BaseButton variant="primary" class="bg-primary self-start md:self-end">
          <template #icon-left>
            <IconPlus :size="18" stroke-width="2" class="mr-2" />
          </template>
          Nuevo Encuentro
        </BaseButton>
      </div>
    </div>

    <!-- Tabs -->
    <div class="flex border-b border-outline-variant mb-8">
      <button class="px-6 py-3 font-label-md text-label-md font-bold text-primary border-b-2 border-primary">
        Próximos Partidos (12)
      </button>
      <button class="px-6 py-3 font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors">
        Partidos Pasados
      </button>
    </div>

    <div v-if="loading" class="flex justify-center items-center h-32">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
    </div>

    <!-- Match List -->
    <div v-else class="space-y-8">
      <div v-for="(group, date) in matchesByDate" :key="date">
        <div class="flex items-center gap-4 mb-6">
          <div class="h-px bg-outline-variant flex-1"></div>
          <span class="text-label-md font-bold text-on-surface-variant uppercase tracking-widest px-4 py-1 bg-surface-container-low rounded-full">{{ date }}</span>
          <div class="h-px bg-outline-variant flex-1"></div>
        </div>

        <div class="space-y-4">
          <BaseCard v-for="match in group" :key="match.id" class="p-6 flex flex-col lg:flex-row gap-6">
            <!-- Time & Competition -->
            <div class="lg:w-48 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-outline-variant pb-4 lg:pb-0 lg:pr-6">
              <div class="font-headline-xl text-[32px] font-bold text-primary">{{ match.time }}</div>
              <div class="text-label-md text-on-surface-variant mb-2">{{ match.competition }}</div>
              <Badge variant="primary" class="bg-primary text-white w-max">{{ match.matchday }}</Badge>
            </div>

            <!-- Teams -->
            <div class="flex-1 flex flex-col items-center justify-center py-4">
              <div class="flex items-center justify-center gap-8 w-full">
                <div class="flex flex-col items-center w-32">
                  <img :src="match.homeTeam.logo" class="w-16 h-16 rounded-lg mb-3 shadow-sm border border-outline-variant" />
                  <span class="font-headline-md text-[20px] font-bold text-primary text-center">{{ match.homeTeam.name }}</span>
                </div>
                <div class="text-label-md text-outline font-bold">VS</div>
                <div class="flex flex-col items-center w-32">
                  <img :src="match.awayTeam.logo" class="w-16 h-16 rounded-lg mb-3 shadow-sm border border-outline-variant" />
                  <span class="font-headline-md text-[20px] font-bold text-primary text-center">{{ match.awayTeam.name }}</span>
                </div>
              </div>
              <div class="flex gap-4 mt-6 text-on-surface-variant text-label-md">
                <div class="flex items-center gap-1"><IconMapPin :size="16"/> {{ match.stadium }}</div>
                <div v-if="match.broadcast" class="flex items-center gap-1"><IconDeviceTv :size="16"/> En vivo: {{ match.broadcast }}</div>
              </div>
            </div>

            <!-- Officials -->
            <div class="lg:w-72 bg-surface-container-lowest border-t lg:border-t-0 lg:border-l border-outline-variant pt-4 lg:pt-0 lg:pl-6 flex flex-col">
              <h4 class="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-4">Designaciones Oficiales</h4>
              <div class="space-y-3 mb-6">
                <div class="flex justify-between items-center">
                  <span class="text-body-md text-on-surface-variant">Árbitro</span>
                  <span class="text-body-md font-bold text-primary">{{ match.officials.referee }}</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-body-md text-on-surface-variant">Oficial de VAR</span>
                  <span class="text-body-md font-bold text-primary">{{ match.officials.var }}</span>
                </div>
              </div>
              <BaseButton variant="outline" class="mt-auto w-full">Ver Equipo Completo</BaseButton>
            </div>
          </BaseCard>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { 
  IconList, 
  IconCalendarEvent, 
  IconPlus, 
  IconMapPin, 
  IconDeviceTv 
} from '@tabler/icons-vue';
import BaseCard from '../components/ui/BaseCard.vue';
import BaseButton from '../components/ui/BaseButton.vue';
import Badge from '../components/ui/Badge.vue';
import { getMatches } from '../services';

const loading = ref(true);
const matches = ref([]);

const matchesByDate = computed(() => {
  return matches.value.reduce((acc, match) => {
    if (!acc[match.date]) {
      acc[match.date] = [];
    }
    acc[match.date].push(match);
    return acc;
  }, {});
});

onMounted(async () => {
  try {
    matches.value = await getMatches();
  } catch (error) {
    console.error("Error fetching matches:", error);
  } finally {
    loading.value = false;
  }
});
</script>
