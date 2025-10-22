<template>
  <div>
    <Hero imageSrc="/images/barbeiro_ate_100kb.jpg" imageAlt="Barbeiro cortando cabelo" imageFit="cover" imagePosition="center" />

    <SobreNos />

    <ServicesSection />

    <ContactSection />
  </div>
</template>

<script setup lang="ts">
import SobreNos from '../components/SobreNos.vue'
import ServicesSection from '../components/ServicesSection.vue'
import ContactSection from '../components/ContactSection.vue'
</script>