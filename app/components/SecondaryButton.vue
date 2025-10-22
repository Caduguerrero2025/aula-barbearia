<template>
  <button 
    @click="handleClick"
    :class="[
      'font-display font-semibold rounded-2xl transition-all duration-300 border-2',
      'border-neutral-600 hover:border-primary-500 text-neutral-300 hover:text-primary-400 hover:bg-primary-500/5',
      sizeClasses,
      disabled ? 'opacity-50 cursor-not-allowed' : ''
    ]"
    :disabled="disabled"
  >
    <span class="flex items-center justify-center gap-2">
      <slot name="icon" />
      {{ text }}
      <slot name="iconRight" />
    </span>
    
    <!-- Loading state -->
    <div v-if="loading" class="absolute inset-0 flex items-center justify-center">
      <div class="w-5 h-5 border-2 border-neutral-300/30 border-t-neutral-300 rounded-full animate-spin"></div>
    </div>
  </button>
</template>

<script setup lang="ts">
interface Props {
  text: string
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  loading?: boolean
  variant?: 'outline' | 'ghost'
}

interface Emits {
  click: [event: MouseEvent]
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  disabled: false,
  loading: false,
  variant: 'outline'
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