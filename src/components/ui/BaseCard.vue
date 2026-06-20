<template>
  <div class="bg-surface-container-lowest dark:bg-surface-container-lowest rounded-xl border border-outline-variant dark:border-outline-variant shadow-sm overflow-hidden flex flex-col">
    <div v-if="$slots.header" class="px-6 py-4 border-b border-outline-variant flex justify-between items-center bg-surface-container-lowest">
      <slot name="header"></slot>
    </div>
    <div class="p-6 flex-1">
      <slot></slot>
    </div>
    <div v-if="$slots.footer" class="px-6 py-4 border-t border-outline-variant bg-surface-container-lowest">
      <slot name="footer"></slot>
    </div>
  </div>
</template>

<script setup>
// BaseCard component
</script>
