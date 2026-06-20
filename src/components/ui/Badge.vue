<template>
  <span
    class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium"
    :class="variants[variant]"
  >
    <slot></slot>
  </span>
</template>

<script setup>
const props = defineProps({
  variant: {
    type: String,
    default: 'default', // 'success', 'warning', 'danger', 'info', 'neutral'
  }
});

const variants = {
  default: 'bg-surface-variant text-on-surface-variant',
  success: 'bg-[#E8F5E9] text-[#2E7D32]',
  danger: 'bg-error text-on-error',
  dangerSoft: 'bg-[#FFEBEE] text-[#C62828]',
  warning: 'bg-[#FFF8E1] text-[#F57F17]',
  info: 'bg-surface-container-high text-on-surface',
  neutral: 'bg-outline-variant text-on-surface-variant'
};
</script>
