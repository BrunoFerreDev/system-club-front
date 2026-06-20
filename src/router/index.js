import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'dashboard',
      component: () => import('../views/Inicio.vue')
    },
    {
      path: '/plantilla',
      name: 'plantilla',
      component: () => import('../views/GestionPlantilla.vue')
    },
    {
      path: '/calendario',
      name: 'calendario',
      component: () => import('../views/Calendario.vue')
    },
    {
      path: '/disciplina',
      name: 'disciplina',
      component: () => import('../views/PanelDisciplinario.vue')
    },
    {
      path: '/perfil',
      name: 'perfil',
      component: () => import('../views/PerfilInstitucional.vue')
    }
  ]
});

export default router;
