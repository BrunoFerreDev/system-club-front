<template>
  <div class="min-h-screen flex w-full">
    <SideBar />

    <!-- Main Content Wrapper -->
    <div class="flex-1 flex flex-col min-w-0">
      <TopNavBar />
      <router-view />
    </div>
  </div>
</template>

<script setup>
import SideBar from "./components/ui/SideBar.vue";
import TopNavBar from "./components/ui/TopNavBar.vue";
</script>

<style scoped>
/* Estilos específicos del componente si es necesario */
</style>
