<template>
  <section
    class="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-sm"
  >
    <div class="bg-surface-container-low p-4 border-b border-outline-variant">
      <h3 class="font-headline-md text-headline-md text-primary">
        Alertas Disciplinarias
      </h3>
    </div>
    <div class="divide-y divide-outline-variant">
      <div class="p-4 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div
            class="w-10 h-10 rounded-full bg-error flex items-center justify-center text-white font-bold text-label-md"
          >
            ROJA
          </div>
          <div>
            <p class="font-body-md text-body-md font-bold">Marcus Rashford</p>
            <p class="text-label-md text-error">Suspendido: 2 Partidos Restantes</p>
          </div>
        </div>
        <span class="material-symbols-outlined text-outline">chevron_right</span>
      </div>
      <div class="p-4 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div
            class="w-10 h-10 rounded-full bg-[#FFD700] flex items-center justify-center text-black font-bold text-label-md"
          >
            4ª
          </div>
          <div>
            <p class="font-body-md text-body-md font-bold">Bruno Fernandes</p>
            <p class="text-label-md text-on-surface-variant">A 1 amarilla de la suspensión</p>
          </div>
        </div>
        <span class="material-symbols-outlined text-outline">warning</span>
      </div>
      <div class="p-4 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div
            class="w-10 h-10 rounded-full bg-[#FFD700] flex items-center justify-center text-black font-bold text-label-md"
          >
            4ª
          </div>
          <div>
            <p class="font-body-md text-body-md font-bold">Lisandro Martinez</p>
            <p class="text-label-md text-on-surface-variant">A 1 amarilla de la suspensión</p>
          </div>
        </div>
        <span class="material-symbols-outlined text-outline">warning</span>
      </div>
    </div>
    <div class="p-4">
      <button
        class="w-full text-primary font-label-md text-label-md hover:underline"
      >
        Ver Historial Completo
      </button>
    </div>
  </section>
</template>

<script setup>
</script>
