<template>
  <section
    class="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm"
  >
    <div class="flex items-center justify-between mb-6">
      <h3 class="font-headline-md text-headline-md text-primary">
        Estado de la Plantilla
      </h3>
      <span class="material-symbols-outlined text-outline">info</span>
    </div>
    <div class="space-y-4">
      <div
        class="p-4 bg-secondary-container/10 border-l-4 border-secondary rounded-r-lg"
      >
        <div class="flex justify-between items-center">
          <span class="font-label-md text-label-md text-secondary font-bold">Selección Activa</span>
          <span class="font-tabular-nums text-tabular-nums text-secondary">22 Jugadores</span>
        </div>
        <div class="w-full bg-surface-container h-1.5 rounded-full mt-2">
          <div class="bg-secondary h-1.5 rounded-full" style="width: 78%"></div>
        </div>
      </div>
      <div
        class="p-4 bg-error-container/20 border-l-4 border-error rounded-r-lg"
      >
        <div class="flex justify-between items-center">
          <span class="font-label-md text-label-md text-error font-bold">Lesionados</span>
          <span class="font-tabular-nums text-tabular-nums text-error">4 Jugadores</span>
        </div>
        <p class="text-label-md text-on-surface-variant mt-1">
          Retorno estimado: 12 días prom.
        </p>
      </div>
      <div
        class="p-4 bg-surface-container-low border-l-4 border-primary rounded-r-lg"
      >
        <div class="flex justify-between items-center">
          <span class="font-label-md text-label-md text-primary font-bold">Suspendidos</span>
          <span class="font-tabular-nums text-tabular-nums text-primary">2 Jugadores</span>
        </div>
        <p class="text-label-md text-on-surface-variant mt-1">
          Pendiente de comité disciplinario.
        </p>
      </div>
    </div>
    <button
      class="w-full mt-6 py-2 border border-outline-variant rounded-lg font-label-md text-label-md hover:bg-surface-container-low transition-colors"
    >
      Gestionar Disponibilidad
    </button>
  </section>
</template>

<script setup>
</script>
