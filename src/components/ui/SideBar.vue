<template>
  <aside class="bg-surface-container-lowest dark:bg-surface-container-lowest w-[240px] h-screen flex-shrink-0 border-r border-outline-variant dark:border-outline-variant shadow-sm flex flex-col h-full overflow-y-auto py-base">
    <div class="px-6 py-8">
      <h1 class="font-headline-md text-headline-md font-bold text-primary dark:text-on-primary-fixed">Gestor FA</h1>
      <p class="text-label-md font-label-md text-on-surface-variant">Portal Oficial</p>
    </div>
    
    <nav class="flex-1 space-y-1">
      <router-link to="/" active-class="text-primary font-bold border-l-4 border-primary pl-3 py-3 transition-all" class="flex items-center gap-3 text-on-surface-variant hover:text-primary pl-4 py-3 hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-colors">
        <IconLayoutDashboard :size="20" stroke-width="2" />
        <span class="font-body-md text-body-md">Panel de Control</span>
      </router-link>
      <router-link to="/plantilla" active-class="text-primary font-bold border-l-4 border-primary pl-3 py-3 transition-all bg-surface-container-low" class="flex items-center gap-3 text-on-surface-variant hover:text-primary pl-4 py-3 hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-colors">
        <IconUsers :size="20" stroke-width="2" />
        <span class="font-body-md text-body-md">Gestión de Plantilla</span>
      </router-link>
      <router-link to="/calendario" active-class="text-primary font-bold border-l-4 border-primary pl-3 py-3 transition-all bg-surface-container-low" class="flex items-center gap-3 text-on-surface-variant hover:text-primary pl-4 py-3 hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-colors">
        <IconCalendarEvent :size="20" stroke-width="2" />
        <span class="font-body-md text-body-md">Calendario y Jornadas</span>
      </router-link>
      <router-link to="/disciplina" active-class="text-primary font-bold border-l-4 border-primary pl-3 py-3 transition-all bg-surface-container-low" class="flex items-center gap-3 text-on-surface-variant hover:text-primary pl-4 py-3 hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-colors">
        <IconGavel :size="20" stroke-width="2" />
        <span class="font-body-md text-body-md">Panel Disciplinario</span>
      </router-link>
      <router-link to="/perfil" active-class="text-primary font-bold border-l-4 border-primary pl-3 py-3 transition-all bg-surface-container-low" class="flex items-center gap-3 text-on-surface-variant hover:text-primary pl-4 py-3 hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-colors">
        <IconBuildingBank :size="20" stroke-width="2" />
        <span class="font-body-md text-body-md">Perfil Institucional</span>
      </router-link>
    </nav>
    
    <div class="mt-auto p-4 space-y-1 border-t border-outline-variant">
      <button class="w-full bg-primary text-on-primary py-2 rounded-lg font-label-md text-label-md mb-4 active:scale-[0.98] transition-transform">
        Exportar Datos
      </button>
      <a href="#" class="flex items-center gap-3 text-on-surface-variant hover:text-primary pl-4 py-2 hover:bg-surface-container-low transition-colors">
        <IconSettings :size="20" stroke-width="2" />
        <span class="font-body-md text-body-md">Configuración</span>
      </a>
      <a href="#" class="flex items-center gap-3 text-on-surface-variant hover:text-primary pl-4 py-2 hover:bg-surface-container-low transition-colors">
        <IconHelp :size="20" stroke-width="2" />
        <span class="font-body-md text-body-md">Soporte</span>
      </a>
    </div>
  </aside>
</template>

<script setup>
import { 
  IconLayoutDashboard, 
  IconUsers, 
  IconCalendarEvent, 
  IconGavel, 
  IconBuildingBank, 
  IconSettings, 
  IconHelp 
} from '@tabler/icons-vue';
</script>