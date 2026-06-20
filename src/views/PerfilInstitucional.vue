<template>
  <main class="p-8 max-w-[1440px] mx-auto w-full">
    <!-- Header Cover & Info -->
    <div class="relative bg-primary-container rounded-t-xl h-48 mb-20">
      <div class="absolute inset-0 bg-[url('https://placehold.co/1440x200/141b2f/141b2f')] opacity-50 rounded-t-xl"></div>
      <!-- Abstract pattern could go here -->
      
      <div class="absolute -bottom-16 left-8 right-8">
        <BaseCard class="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-md">
          <div class="flex items-center gap-6">
            <div class="w-32 h-32 bg-primary-container rounded-2xl flex items-center justify-center p-2 border-4 border-white shadow-sm shrink-0">
              <img src="https://placehold.co/100x100/141b2f/ffffff?text=PUFC" class="w-full h-full object-contain" alt="Club Logo" />
            </div>
            <div>
              <div class="flex items-center gap-3 mb-2">
                <h1 class="font-headline-xl text-[36px] font-bold text-primary tracking-tight">Preston United FC</h1>
                <Badge variant="success" class="font-bold border border-[#A5D6A7]">
                  <IconCheck :size="14" class="mr-1" /> Miembro Activo FA
                </Badge>
              </div>
              <div class="flex gap-4 text-on-surface-variant text-body-md">
                <div class="flex items-center gap-1"><IconMapPin :size="16" /> Lancashire, Reino Unido</div>
                <div class="flex items-center gap-1"><IconCalendar :size="16" /> Fundado el 12 de julio de 1892</div>
              </div>
            </div>
          </div>
          <div class="flex gap-3">
            <BaseButton variant="outline">Actualizar Logo</BaseButton>
            <BaseButton variant="primary">Editar Perfil</BaseButton>
          </div>
        </BaseCard>
      </div>
    </div>

    <!-- Main Content Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-24">
      
      <!-- Información General -->
      <BaseCard class="p-8">
        <h2 class="font-headline-md text-headline-md font-bold text-primary flex items-center gap-3 mb-8">
          <IconInfoCircle class="text-on-surface-variant" /> Información General
        </h2>
        
        <div class="space-y-6">
          <div>
            <p class="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Nombre Oficial</p>
            <p class="font-bold text-primary text-body-md">Preston United Football Club Ltd.</p>
          </div>
          <div>
            <p class="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Código de Afiliación FA</p>
            <div class="inline-block border border-outline-variant rounded px-3 py-1 bg-surface-container-low font-tabular-nums font-bold text-primary">PUFC-992-ENG</div>
          </div>
          <div>
            <p class="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-2">Colores de Marca</p>
            <div class="flex gap-4">
              <div class="flex items-center gap-2 border border-outline-variant rounded-lg p-2 pr-4 bg-surface-container-lowest">
                <div class="w-6 h-6 rounded bg-[#001F3F]"></div>
                <span class="text-label-md font-tabular-nums text-on-surface-variant">#001F3F</span>
              </div>
              <div class="flex items-center gap-2 border border-outline-variant rounded-lg p-2 pr-4 bg-surface-container-lowest">
                <div class="w-6 h-6 rounded bg-[#008E2D]"></div>
                <span class="text-label-md font-tabular-nums text-on-surface-variant">#008E2D</span>
              </div>
            </div>
          </div>
          <div>
            <p class="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Apodo</p>
            <p class="text-body-md text-primary">Los Guardianes del Norte</p>
          </div>
        </div>
      </BaseCard>

      <!-- Autoridades y Gestión -->
      <BaseCard class="p-8">
        <div class="flex justify-between items-center mb-8">
          <h2 class="font-headline-md text-headline-md font-bold text-primary flex items-center gap-3">
            <IconUsers class="text-on-surface-variant" /> Autoridades y Gestión
          </h2>
          <button class="text-label-md font-bold text-primary hover:underline">Gestionar Junta</button>
        </div>
        
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <div class="border border-outline-variant rounded-xl p-4 flex gap-4 bg-surface-container-low">
            <img src="https://placehold.co/48x48/ccc/666" class="w-12 h-12 rounded-full" />
            <div>
              <p class="text-[10px] font-bold text-secondary uppercase tracking-widest mb-0.5">Presidente del Club</p>
              <p class="font-bold text-primary text-body-md">Arthur Harrison</p>
              <p class="text-[11px] text-on-surface-variant mb-2">En el cargo desde 2018</p>
              <div class="flex items-center gap-1 text-[11px] text-on-surface-variant"><IconMail :size="12"/> president@prestonutd.com</div>
            </div>
          </div>
          <div class="border border-outline-variant rounded-xl p-4 flex gap-4 bg-surface-container-low">
            <img src="https://placehold.co/48x48/ccc/666" class="w-12 h-12 rounded-full" />
            <div>
              <p class="text-[10px] font-bold text-secondary uppercase tracking-widest mb-0.5">Secretaria General</p>
              <p class="font-bold text-primary text-body-md">Elizabeth Vance</p>
              <p class="text-[11px] text-on-surface-variant mb-2">Oficial de Enlace</p>
              <div class="flex items-center gap-1 text-[11px] text-on-surface-variant"><IconPhone :size="12"/> +44 (0) 1772 555 012</div>
            </div>
          </div>
        </div>

        <h3 class="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-3">Contacto de la Sede</h3>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div class="bg-surface-container-low rounded-lg p-3 flex flex-col items-start">
            <IconWorld :size="20" class="text-on-surface-variant mb-2" />
            <p class="font-bold text-label-md text-primary">Sitio Oficial</p>
            <p class="text-[11px] text-on-surface-variant">www.prestonutd.com</p>
          </div>
          <div class="bg-surface-container-low rounded-lg p-3 flex flex-col items-start">
            <IconMail :size="20" class="text-on-surface-variant mb-2" />
            <p class="font-bold text-label-md text-primary">Consultas Generales</p>
            <p class="text-[11px] text-on-surface-variant">admin@prestonutd.com</p>
          </div>
          <div class="bg-surface-container-low rounded-lg p-3 flex flex-col items-start">
            <IconBuilding :size="20" class="text-on-surface-variant mb-2" />
            <p class="font-bold text-label-md text-primary">Oficina Registrada</p>
            <p class="text-[11px] text-on-surface-variant line-clamp-1">High Street, Preston, PR1 2AB</p>
          </div>
        </div>
      </BaseCard>

      <!-- Registro Oficial -->
      <BaseCard class="p-8">
        <h2 class="font-headline-md text-headline-md font-bold text-primary flex items-center gap-3 mb-8">
          <IconFileText class="text-on-surface-variant" /> Registro Oficial
        </h2>
        
        <div class="space-y-4 mb-8">
          <div class="flex items-center justify-between border border-outline-variant rounded-xl p-4">
            <div class="flex items-center gap-4">
              <div class="w-10 h-10 rounded bg-[#FFEBEE] flex items-center justify-center text-error">
                <IconFileCertificate :size="20" />
              </div>
              <div>
                <p class="font-bold text-primary text-body-md">Licencia de Liga 2023/24</p>
                <p class="text-label-md text-on-surface-variant">Aprobada • Emitida Ago 2023</p>
              </div>
            </div>
            <button class="w-8 h-8 flex items-center justify-center rounded-full hover:bg-surface-container-low text-on-surface-variant">
              <IconDownload :size="18" />
            </button>
          </div>
          
          <div class="flex items-center justify-between border border-outline-variant rounded-xl p-4">
            <div class="flex items-center gap-4">
              <div class="w-10 h-10 rounded bg-[#E3F2FD] flex items-center justify-center text-[#1976D2]">
                <IconScale :size="20" />
              </div>
              <div>
                <p class="font-bold text-primary text-body-md">Estatutos y Artículos del Club</p>
                <p class="text-label-md text-on-surface-variant">Última modificación: Ene 2021</p>
              </div>
            </div>
            <button class="w-8 h-8 flex items-center justify-center rounded-full hover:bg-surface-container-low text-on-surface-variant">
              <IconEye :size="18" />
            </button>
          </div>
          
          <div class="flex items-center justify-between border border-outline-variant rounded-xl p-4">
            <div class="flex items-center gap-4">
              <div class="w-10 h-10 rounded bg-surface-container-high flex items-center justify-center text-on-surface-variant">
                <IconShieldCheck :size="20" />
              </div>
              <div>
                <p class="font-bold text-on-surface-variant text-body-md">Cert. de Seguridad del Estadio</p>
                <p class="text-label-md text-outline">Renovación en curso...</p>
              </div>
            </div>
            <button class="w-8 h-8 flex items-center justify-center rounded-full hover:bg-surface-container-low text-on-surface-variant">
              <IconRefresh :size="18" />
            </button>
          </div>
        </div>

        <div class="bg-primary-container text-on-primary-container rounded-xl p-6">
          <div class="flex items-center gap-2 mb-2">
            <IconShieldCheckFilled :size="20" class="text-white" />
            <h4 class="font-bold text-white text-body-md">Próximo Ciclo de Auditoría</h4>
          </div>
          <p class="text-label-md text-inverse-primary mb-6">
            La próxima auditoría institucional del Comité de Cumplimiento de la FA está programada para junio de 2024.
          </p>
          <div class="w-full bg-[#1A2541] h-2 rounded-full mb-2">
            <div class="bg-secondary h-2 rounded-full" style="width: 75%"></div>
          </div>
          <p class="text-[10px] text-inverse-primary text-right">75% Preparación de Datos</p>
        </div>
      </BaseCard>

      <!-- Instalaciones Oficiales -->
      <BaseCard class="p-8">
        <h2 class="font-headline-md text-headline-md font-bold text-primary flex items-center gap-3 mb-8">
          <IconBuildingStadium class="text-on-surface-variant" /> Instalaciones Oficiales
        </h2>
        
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div class="rounded-xl overflow-hidden border border-outline-variant bg-surface-container-lowest">
            <div class="h-32 bg-gray-200 relative">
              <img src="https://placehold.co/300x150/222/555" class="w-full h-full object-cover" />
              <div class="absolute top-2 left-2 bg-black/70 text-white text-[10px] font-bold px-2 py-1 rounded">Estadio Principal</div>
            </div>
            <div class="p-4">
              <h4 class="font-bold text-primary text-body-md mb-2">Guardian Arena</h4>
              <div class="flex gap-4 text-label-md text-on-surface-variant">
                <span class="flex items-center gap-1"><IconUsersGroup :size="14"/> 25,500 Cap.</span>
                <span class="flex items-center gap-1"><IconPlant :size="14"/> Césped Híbrido</span>
              </div>
            </div>
          </div>
          
          <div class="rounded-xl overflow-hidden border border-outline-variant bg-surface-container-lowest">
            <div class="h-32 bg-gray-200 relative">
              <img src="https://placehold.co/300x150/444/777" class="w-full h-full object-cover" />
              <div class="absolute top-2 left-2 bg-[#008E2D]/90 text-white text-[10px] font-bold px-2 py-1 rounded">Base de Entreno</div>
            </div>
            <div class="p-4">
              <h4 class="font-bold text-primary text-body-md mb-2">Complejo Highwood</h4>
              <div class="flex gap-4 text-label-md text-on-surface-variant">
                <span class="flex items-center gap-1"><IconBallFootball :size="14"/> 8 Campos</span>
                <span class="flex items-center gap-1"><IconFirstAidKit :size="14"/> Ala Médica</span>
              </div>
            </div>
          </div>
        </div>

        <div class="bg-surface-container-low border border-outline-variant rounded-xl p-4 flex items-center justify-between">
          <div class="flex items-start gap-3">
            <IconMap :size="20" class="text-on-surface-variant mt-0.5" />
            <div>
              <p class="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-0.5">Anclaje de Navegación</p>
              <p class="text-label-md text-primary">PR1 6UX, Distrito Industrial de Preston, Reino Unido</p>
            </div>
          </div>
          <BaseButton variant="primary" class="bg-[#dbe1fe] text-primary hover:bg-[#c6cffc] shrink-0">Abrir en Mapas</BaseButton>
        </div>
      </BaseCard>

    </div>
  </main>
</template>

<script setup>
import { 
  IconCheck, 
  IconMapPin, 
  IconCalendar,
  IconInfoCircle,
  IconUsers,
  IconMail,
  IconPhone,
  IconWorld,
  IconBuilding,
  IconFileText,
  IconFileCertificate,
  IconScale,
  IconShieldCheck,
  IconRefresh,
  IconDownload,
  IconEye,
  IconBuildingStadium,
  IconUsersGroup,
  IconPlant,
  IconBallFootball,
  IconFirstAidKit,
  IconMap
} from '@tabler/icons-vue';
// No hay versión Filled de ShieldCheck en tabler-icons estándar usualmente importada así, 
// usaré el regular o simularé con otra
import { IconShieldCheck as IconShieldCheckFilled } from '@tabler/icons-vue';

import BaseCard from '../components/ui/BaseCard.vue';
import BaseButton from '../components/ui/BaseButton.vue';
import Badge from '../components/ui/Badge.vue';
</script>
