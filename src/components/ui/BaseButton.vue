<template>
  <button
    :class="[
      'inline-flex items-center justify-center rounded-lg transition-colors font-label-md text-label-md focus:outline-none focus:ring-2 focus:ring-offset-2',
      variantClasses[variant],
      sizeClasses[size]
    ]"
    :disabled="disabled"
  >
    <slot name="icon-left"></slot>
    <slot></slot>
    <slot name="icon-right"></slot>
  </button>
</template>

<script setup>
const props = defineProps({
  variant: {
    type: String,
    default: 'primary' // 'primary', 'secondary', 'outline', 'ghost', 'danger'
  },
  size: {
    type: String,
    default: 'md' // 'sm', 'md', 'lg'
  },
  disabled: {
    type: Boolean,
    default: false
  }
});

const variantClasses = {
  primary: 'bg-primary text-on-primary hover:bg-primary/90 focus:ring-primary',
  secondary: 'bg-secondary text-on-secondary hover:bg-secondary/90 focus:ring-secondary',
  outline: 'border border-outline text-primary hover:bg-surface-container-low focus:ring-primary',
  ghost: 'text-on-surface-variant hover:text-primary hover:bg-surface-container-low focus:ring-primary',
  danger: 'bg-error text-on-error hover:bg-error/90 focus:ring-error'
};

const sizeClasses = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2',
  lg: 'px-6 py-3 text-base'
};
</script>
