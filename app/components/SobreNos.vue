<template>
  <section class="py-20 lg:py-32 bg-gradient-to-br from-neutral-900 via-secondary-900 to-neutral-950 relative overflow-hidden">
    <div class="container mx-auto px-4">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <!-- Left: Text -->
        <div class="space-y-6">
          <h2 class="text-4xl font-display font-bold text-neutral-50">Sobre Nós</h2>
          <p class="text-neutral-300 text-lg max-w-xl">Somos uma barbearia comprometida com tradição e qualidade. Nossa equipe combina técnicas clássicas com tendências modernas para oferecer um atendimento personalizado. Aqui, cada cliente sai com um corte que combina estilo e conforto.</p>
          <p class="text-neutral-400">Atendemos com hora marcada e também aceitamos walk-ins conforme disponibilidade. Venha conhecer nosso espaço e viver a experiência premium.</p>
        </div>

        <!-- Right: Image -->
        <div class="relative">
          <div class="rounded-3xl overflow-hidden border border-neutral-700 bg-gradient-to-br from-neutral-800 to-neutral-900">
            <div style="aspect-ratio: 3 / 4; width:100%;">
              <img src="/images/frente.jpg" alt="Frente da barbearia" class="w-full h-full object-cover object-center" loading="lazy" decoding="async" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// Componente simples de sobre nos
</script>
