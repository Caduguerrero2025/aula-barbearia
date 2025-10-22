<template>
  <button 
    @click="handleClick"
    :class="[
      'group relative px-8 py-4 font-display font-bold text-lg rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-golden',
      sizeClasses,
      disabled ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'
    ]"
    :disabled="disabled"
    class="bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-neutral-900"
  >
    <span class="relative z-10 flex items-center justify-center gap-2">
      <slot name="icon" />
      {{ text }}
      <slot name="iconRight" />
    </span>
    
    <!-- Hover overlay -->
    <div class="absolute inset-0 bg-gradient-to-r from-primary-400 to-primary-500 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    
    <!-- Loading state -->
    <div v-if="loading" class="absolute inset-0 flex items-center justify-center">
      <div class="w-5 h-5 border-2 border-neutral-900/30 border-t-neutral-900 rounded-full animate-spin"></div>
    </div>
  </button>
</template>

<script setup lang="ts">
interface Props {
  text: string
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  loading?: boolean
}

interface Emits {
  click: [event: MouseEvent]
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  disabled: false,
  loading: false
})

const emit = defineEmits<Emits>()

const sizeClasses = computed(() => {
  switch (props.size) {
    case 'sm':
      return 'px-6 py-3 text-sm'
    case 'lg':
      return 'px-10 py-5 text-xl'
    default:
      return 'px-8 py-4 text-lg'
  }
})

const handleClick = (event: MouseEvent) => {
  if (!props.disabled && !props.loading) {
    emit('click', event)
  }
}
</script>