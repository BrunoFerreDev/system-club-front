<template>
  <section
    class="bg-primary-container text-on-primary rounded-xl overflow-hidden shadow-sm flex flex-col md:flex-row"
  >
    <div class="flex-1 p-8">
      <div class="flex items-center gap-2 mb-6">
        <span
          class="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full font-label-md text-[10px] uppercase tracking-wider"
        >Próximo Partido</span>
        <span class="text-on-primary-container font-label-md text-label-md">Premier League • Semana 24</span>
      </div>
      <div class="flex items-center justify-between mb-8 gap-8">
        <div class="flex flex-col items-center gap-2">
          <div
            class="w-20 h-20 bg-surface-container-lowest rounded-full flex items-center justify-center p-3 shadow-inner"
          >
            <img
              alt="Escudo Equipo Local"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBEFEX66RvF_tcOdT7rlzPEDVNVVWnQJqUUnG8IIraLUDX6SJSuOTHGc0M1QE9sTD7dDqJt5fmIWLW65eBSCcBVsxLZOmPxIKXK5w0mk9_PLg1sNo-xyF92WLZ9PUVhD79EHGVQtNMlgzXFLnOXixIORZ1x7pFbwsz-YsOzCxrCZKE4omu7nBil3MPfNWhiRmlqF_mnpNtWgGVb6Eugs6fPgDXKxLfuYFRXJz8Vtw91Hp_pOEJWN0tMUpJLjYQ7bfOvoEP2fdS4VNc"
            />
          </div>
          <span class="font-headline-md text-headline-md text-white">United FC</span>
        </div>
        <div class="flex flex-col items-center">
          <span class="text-secondary-fixed font-headline-xl text-headline-xl">VS</span>
          <span class="text-on-primary-container font-label-md text-label-md mt-2">19:45 GMT</span>
        </div>
        <div class="flex flex-col items-center gap-2">
          <div
            class="w-20 h-20 bg-surface-container-lowest rounded-full flex items-center justify-center p-3 shadow-inner"
          >
            <img
              alt="Escudo Equipo Visitante"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAuH7vzcLiH9KKMkKtWvfKhZvsUPRfPeso4DXHR3IKeYTDsH8Ix4cjdRbm7o_TdU-6lIArnsUP7sJ9WUMlcrlxYyFIaWrFUdHGTd5QYOoVde2LL_xVHPy3W1PoU4gQIdcCJCwyvbcPsqweqbZcEsvqN0umE2XFrLQ9ZK84tIg17SGUEkKHFmGEf500FDVL4j1XbcI9UiWLjVRPNsKxBmBm1C2G2E_gJKLi_dSDrMxUVIbLZ386CzV1CriAAg2B5loc5AFp8y1CgXvQ"
            />
          </div>
          <span class="font-headline-md text-headline-md text-white">City Rovers</span>
        </div>
      </div>
      <div class="grid grid-cols-2 gap-4 border-t border-on-primary-fixed-variant pt-6">
        <div class="flex items-center gap-3">
          <span class="material-symbols-outlined text-secondary-fixed">stadium</span>
          <div>
            <p class="text-on-primary-container font-label-md text-label-md">Estadio</p>
            <p class="font-body-md text-body-md text-white">Old Trafford, Manchester</p>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <span class="material-symbols-outlined text-secondary-fixed">event</span>
          <div>
            <p class="text-on-primary-container font-label-md text-label-md">Fecha</p>
            <p class="font-body-md text-body-md text-white">Sábado, 24 Oct, 2023</p>
          </div>
        </div>
      </div>
    </div>
    <div
      class="w-full md:w-64 bg-primary-fixed text-primary-container p-6 border-l border-on-primary-fixed-variant/20"
    >
      <h3 class="font-label-md text-label-md uppercase tracking-widest mb-4 opacity-70">
        Panel de Oficiales
      </h3>
      <div class="space-y-4">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-full bg-white flex items-center justify-center">
            <span class="material-symbols-outlined text-[18px]">person</span>
          </div>
          <div>
            <p class="font-label-md text-label-md font-bold">Árbitro</p>
            <p class="text-body-md font-body-md">Michael Oliver</p>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-full bg-white flex items-center justify-center">
            <span class="material-symbols-outlined text-[18px]">flag</span>
          </div>
          <div>
            <p class="font-label-md text-label-md font-bold">Asistentes</p>
            <p class="text-body-md font-body-md">S. Burt, D. Cook</p>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-full bg-white flex items-center justify-center">
            <span class="material-symbols-outlined text-[18px]">monitor</span>
          </div>
          <div>
            <p class="font-label-md text-label-md font-bold">Oficial VAR</p>
            <p class="text-body-md font-body-md">Stuart Attwell</p>
          </div>
        </div>
      </div>
      <button
        class="mt-8 w-full border border-primary-container/20 py-2 rounded-lg font-label-md text-label-md hover:bg-primary-container hover:text-white transition-all"
      >
        Ver Preparación de Partido
      </button>
    </div>
  </section>
</template>

<script setup>
</script>
