<template>
  <div>
    <Hero imageSrc="/images/barbeiro_ate_100kb.jpg" imageAlt="Barbeiro cortando cabelo" imageFit="cover" imagePosition="center" />

    <SobreNos />

    <ServicesSection />

    <section class="py-20 bg-neutral-950 text-neutral-50">
      <div class="container mx-auto px-4">
        <h2 class="text-3xl font-bold mb-6">Contato</h2>
        <p class="text-neutral-300 max-w-2xl">Endereço, telefone e formulário de contato vão aqui. Mais conteúdo para garantir que a página role em dispositivos menores.</p>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import SobreNos from '../components/SobreNos.vue'
import ServicesSection from '../components/ServicesSection.vue'
</script>