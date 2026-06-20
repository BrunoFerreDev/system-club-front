<template>
  <header
    class="h-18 w-full border-b border-outline-variant bg-surface/80 backdrop-blur-md sticky top-0 z-50 flex items-center justify-between p-10"
  >
    <div class="flex items-center gap-8">
      <span
        class="font-headline-lg text-headline-lg font-black tracking-tight text-primary"
        >Sistema de Gestión de Clubes FA</span
      >
      <!-- <nav class="hidden md:flex gap-6">
        <a
          href="#"
          class="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-all"
          >Centro de Partidos</a
        >
        <a
          href="#"
          class="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-all"
          >Informes</a
        >
        <a
          href="#"
          class="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-all"
          >Admin</a
        >
      </nav> -->
    </div>
    <div class="flex items-center gap-4">
      <div class="relative">
        <span class="absolute inset-y-0 left-3 flex items-center text-outline">
          <IconSearch :size="20" stroke-width="2" />
        </span>
        <input
          class="pl-10 pr-4 py-1.5 bg-surface-container-low border-none rounded-full text-body-md font-body-md focus:ring-2 focus:ring-primary w-64"
          placeholder="Buscar registros..."
          type="text"
        />
      </div>
      <button class="text-on-surface-variant hover:text-primary transition-all">
        <IconBell :size="20" stroke-width="2" />
      </button>
      <div
        class="w-8 h-8 rounded-full overflow-hidden border border-outline-variant"
      >
        <img
          alt="Perfil del Administrador"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPOFkzPgLK4TCE7yVk1t3j3wLRx-DdLytBLbax4lNfSrCWcgmQOwD2X_EMu3jbywCSUIyqDmBBmThVhJSlTfDzoVfYsaub4A5dXoPVXFoX1XL7TIQPdtP5BmVvzhwJghHH5Dp38d5P330AkqcpexYmrM5KPKO-YZl6KhhHJ79Tz7CN9E6N-P97dyH7ky1nRZqccIB2eCfeaHREZ7L-_YzIrNtYrgKQq_JAbIzzy-Xy84_89zFB-9YGrdGKGmZOc4wn35eIOj1LjtY"
        />
      </div>
    </div>
  </header>
</template>

<script setup>
import { IconSearch, IconBell } from '@tabler/icons-vue';
</script>
