<template>
  <section class="py-20 bg-gradient-to-br from-neutral-900 via-secondary-900 to-neutral-950 relative overflow-hidden">
    <div class="container mx-auto px-4">
      <h2 class="text-3xl font-display font-bold mb-6 text-neutral-50">Nossos Cortes</h2>
      <p class="text-neutral-300 max-w-2xl mb-8">Escolha entre nossos estilos clássicos e modernos. Clique para ver detalhes ou agendar.</p>

      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
        <CorteCard v-for="(c, idx) in cortes" :key="idx" :imageSrc="c.src" :name="c.name" :price="c.price" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import CorteCard from './CorteCard.vue'

// Lista estática baseada nas imagens que existem em public/images
const files = [
  'fade.jpg',
  'frenchcrop.jpg',
  'pompadour.jpg',
  'quiff.jpg',
  'sidepart.jpg',
  'undercut.jpg'
]

function filenameToName(filename: string) {
  const name = filename.replace(/\.[^/.]+$/, '')
  return name.replace(/[-_]/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
}

const cortes = files.map(f => ({
  src: `/images/${f}`,
  name: filenameToName(f),
  price: 'R$ 60'
}))
</script>
