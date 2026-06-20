<template>
  <div class="w-full overflow-x-auto">
    <table class="w-full text-left border-collapse">
      <thead>
        <tr class="border-b border-outline-variant bg-surface-container-low">
          <th
            v-for="(col, index) in columns"
            :key="index"
            class="px-6 py-4 text-label-md font-label-md text-on-surface-variant uppercase tracking-wider"
          >
            {{ col.label }}
          </th>
        </tr>
      </thead>
      <tbody class="divide-y divide-outline-variant bg-surface-container-lowest">
        <tr
          v-for="(row, rowIndex) in data"
          :key="rowIndex"
          class="hover:bg-surface-container-low/50 transition-colors"
        >
          <td
            v-for="(col, colIndex) in columns"
            :key="colIndex"
            class="px-6 py-4 whitespace-nowrap"
          >
            <!-- Slot dinámico por columna -->
            <slot :name="col.key" :row="row" :value="row[col.key]">
              <span class="text-body-md font-body-md text-on-surface">{{ row[col.key] }}</span>
            </slot>
          </td>
        </tr>
        <tr v-if="data.length === 0">
          <td :colspan="columns.length" class="px-6 py-8 text-center text-on-surface-variant">
            No hay datos disponibles
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
defineProps({
  columns: {
    type: Array,
    required: true,
    // Formato: [{ key: 'name', label: 'Nombre' }]
  },
  data: {
    type: Array,
    required: true,
  }
});
</script>
