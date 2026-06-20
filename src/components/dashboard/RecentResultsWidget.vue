<template>
  <section
    class="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-sm"
  >
    <div
      class="bg-surface-container-low p-4 border-b border-outline-variant flex justify-between items-center"
    >
      <h3 class="font-headline-md text-headline-md text-primary">
        Resultados Recientes
      </h3>
      <a
        href="#"
        class="text-primary font-label-md text-label-md flex items-center gap-1"
      >
        Calendario Completo
        <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
      </a>
    </div>
    <div class="p-0 overflow-x-auto">
      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="bg-surface-container-low/50">
            <th
              class="px-6 py-3 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider"
            >
              Fecha
            </th>
            <th
              class="px-6 py-3 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider"
            >
              Oponente
            </th>
            <th
              class="px-6 py-3 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider"
            >
              Sede
            </th>
            <th
              class="px-6 py-3 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider"
            >
              Resultado
            </th>
            <th
              class="px-6 py-3 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider"
            >
              Acciones
            </th>
          </tr>
        </thead>
        <tbody class="divide-y divide-outline-variant">
          <tr class="hover:bg-surface-container-low transition-colors">
            <td
              class="px-6 py-4 font-tabular-nums text-tabular-nums text-on-surface"
            >
              17 Oct, 2023
            </td>
            <td class="px-6 py-4 font-body-md text-body-md font-bold">Chelsea FC</td>
            <td class="px-6 py-4 font-body-md text-body-md">Visitante</td>
            <td class="px-6 py-4">
              <span
                class="inline-flex items-center gap-2 font-bold text-secondary"
              >
                <span class="w-2 h-2 rounded-full bg-secondary"></span> V 2 - 1
              </span>
            </td>
            <td class="px-6 py-4">
              <button
                class="text-primary-container hover:text-primary transition-all"
              >
                <span class="material-symbols-outlined">analytics</span>
              </button>
            </td>
          </tr>
          <tr class="hover:bg-surface-container-low transition-colors">
            <td
              class="px-6 py-4 font-tabular-nums text-tabular-nums text-on-surface"
            >
              12 Oct, 2023
            </td>
            <td class="px-6 py-4 font-body-md text-body-md font-bold">Liverpool</td>
            <td class="px-6 py-4 font-body-md text-body-md">Local</td>
            <td class="px-6 py-4">
              <span
                class="inline-flex items-center gap-2 font-bold text-on-surface-variant"
              >
                <span class="w-2 h-2 rounded-full bg-outline"></span> E 0 - 0
              </span>
            </td>
            <td class="px-6 py-4">
              <button
                class="text-primary-container hover:text-primary transition-all"
              >
                <span class="material-symbols-outlined">analytics</span>
              </button>
            </td>
          </tr>
          <tr class="hover:bg-surface-container-low transition-colors">
            <td
              class="px-6 py-4 font-tabular-nums text-tabular-nums text-on-surface"
            >
              05 Oct, 2023
            </td>
            <td class="px-6 py-4 font-body-md text-body-md font-bold">Arsenal</td>
            <td class="px-6 py-4 font-body-md text-body-md">Visitante</td>
            <td class="px-6 py-4">
              <span class="inline-flex items-center gap-2 font-bold text-error">
                <span class="w-2 h-2 rounded-full bg-error"></span> D 1 - 3
              </span>
            </td>
            <td class="px-6 py-4">
              <button
                class="text-primary-container hover:text-primary transition-all"
              >
                <span class="material-symbols-outlined">analytics</span>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<script setup>
</script>
