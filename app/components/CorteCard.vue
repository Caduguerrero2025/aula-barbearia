<template>
  <div class="rounded-xl overflow-hidden border border-neutral-700 text-center p-4 bg-gradient-to-br from-neutral-800 to-neutral-900">
    <div class="w-full aspect-square overflow-hidden rounded-md mb-4">
      <img :src="imageSrc" :alt="name" class="w-full h-full object-cover object-center" />
    </div>
    <h3 class="text-lg font-semibold text-neutral-50">{{ name }}</h3>
    <p class="text-sm text-primary-400 mt-2">{{ price }}</p>
  </div>
</template>

<script setup lang="ts">
interface Props {
  imageSrc: string
  name: string
  price?: string
}

const props = withDefaults(defineProps<Props>(), {
  price: 'R$ 60'
})
</script>
