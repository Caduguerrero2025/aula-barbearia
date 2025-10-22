<template>
  <section class="lg:min-h-screen bg-gradient-to-br from-neutral-900 via-secondary-900 to-neutral-950 relative" style="touch-action: pan-y;">
    <!-- Background decorative elements -->
  <div class="absolute inset-0 pointer-events-none">
      <!-- Golden accent gradients -->
      <div class="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-primary-500/20 to-transparent rounded-full blur-3xl"></div>
      <div class="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-primary-600/15 to-transparent rounded-full blur-3xl"></div>
      
      <!-- Texture overlay -->
      <div class="absolute inset-0 bg-gradient-to-b from-transparent via-neutral-900/50 to-neutral-950/80"></div>
    </div>

    <!-- Main content -->
    <div class="relative z-10 container mx-auto px-4 py-16 lg:py-24">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[80vh]">
        
        <!-- Left side - Text content -->
        <div class="space-y-8">
          <!-- Badge/Tag -->
          <div class="inline-flex items-center px-4 py-2 bg-primary-500/10 border border-primary-500/30 rounded-full">
            <span class="w-2 h-2 bg-primary-500 rounded-full mr-3 animate-pulse"></span>
            <span class="text-primary-400 font-body text-sm font-medium tracking-wide">
              BARBEARIA PREMIUM
            </span>
          </div>

          <!-- Main headline -->
          <div class="space-y-6">
            <h1 class="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-bold text-neutral-50 leading-tight">
              <span class="block">Estilo e</span>
              <span class="block text-transparent bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text">
                Tradição
              </span>
              <span class="block">se Encontram</span>
            </h1>
            
            <p class="text-xl lg:text-2xl text-neutral-300 font-body leading-relaxed max-w-xl">
              Mais que um corte de cabelo, oferecemos uma experiência única onde 
              <span class="text-primary-400 font-semibold">tradição</span> e 
              <span class="text-primary-400 font-semibold">modernidade</span> 
              se unem para criar seu estilo perfeito.
            </p>
          </div>

          <!-- Call-to-action buttons -->
          <div class="flex flex-col sm:flex-row gap-4">
            <PrimaryButton 
              :text="props.ctaText"
              @click="handlePrimaryClick"
            />
            
            <SecondaryButton 
              :text="props.secondaryCtaText"
              @click="handleSecondaryClick"
            />
          </div>

          <!-- Features/Benefits -->
          <div class="grid grid-cols-3 gap-6 pt-8">
            <div class="text-center">
              <div class="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl mx-auto mb-3 flex items-center justify-center">
                <span class="text-neutral-900 text-xl font-bold">✂️</span>
              </div>
              <p class="text-neutral-400 text-sm font-body">Cortes Profissionais</p>
            </div>
            
            <div class="text-center">
              <div class="w-12 h-12 bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-xl mx-auto mb-3 flex items-center justify-center">
                <span class="text-neutral-50 text-xl font-bold">🧔</span>
              </div>
              <p class="text-neutral-400 text-sm font-body">Barba & Bigode</p>
            </div>
            
            <div class="text-center">
              <div class="w-12 h-12 bg-gradient-to-br from-brand-brass to-primary-600 rounded-xl mx-auto mb-3 flex items-center justify-center">
                <span class="text-neutral-900 text-xl font-bold">⭐</span>
              </div>
              <p class="text-neutral-400 text-sm font-body">Experiência Premium</p>
            </div>
          </div>
        </div>

        <!-- Right side - Image container (accepts imageSrc/imageAlt props) -->
        <div class="relative">
          <!-- Image container with decorative frame -->
          <div class="relative">
            <!-- Decorative border/frame -->
            <div class="absolute -inset-4 bg-gradient-to-r from-primary-500/20 via-secondary-500/20 to-primary-500/20 rounded-3xl blur-lg"></div>

            <!-- Main image area: render provided image or fallback placeholder -->
            <div class="relative bg-gradient-to-br from-neutral-800 to-neutral-900 rounded-2xl border border-neutral-700 overflow-hidden aspect-square">
              <template v-if="props.imageSrc">
                <img
                  :src="props.imageSrc"
                  :alt="props.imageAlt"
                  loading="lazy"
                  decoding="async"
                  :class="['w-full', 'h-full', props.imageFit === 'cover' ? 'object-cover' : 'object-contain']"
                  :style="{ objectPosition: props.imagePosition }" />
              </template>

              <template v-else>
                <!-- Placeholder content when no imageSrc is provided -->
                <div class="absolute inset-0 flex items-center justify-center">
                  <div class="text-center space-y-4">
                    <div class="w-24 h-24 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full mx-auto flex items-center justify-center">
                      <span class="text-3xl">💈</span>
                    </div>
                    <div class="space-y-2">
                      <p class="text-neutral-400 font-body text-lg">Espaço reservado</p>
                      <p class="text-neutral-500 font-body text-sm">para imagem do barbeiro</p>
                      <p class="text-neutral-600 font-body text-xs">adicione a prop <code>imageSrc</code></p>
                    </div>
                  </div>
                </div>
                
                  <!-- Optional overlay for when image is added (non-blocking on touch devices) -->
                  <div class="absolute inset-0 bg-gradient-to-t from-neutral-900/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none hover:pointer-events-auto"></div>
              </template>
            </div>

            <!-- Floating stats/badges -->
            <div class="absolute -bottom-6 -left-6 bg-neutral-900/90 backdrop-blur-sm border border-neutral-700 rounded-2xl p-4">
              <div class="flex items-center space-x-3">
                <div class="w-3 h-3 bg-barbershop-success rounded-full animate-pulse"></div>
                <div>
                  <p class="text-neutral-300 text-sm font-body">+500 clientes</p>
                  <p class="text-neutral-500 text-xs">satisfeitos</p>
                </div>
              </div>
            </div>
            
            <div class="absolute -top-6 -right-6 bg-primary-500/10 backdrop-blur-sm border border-primary-500/30 rounded-2xl p-4">
              <div class="text-center">
                <p class="text-primary-400 text-lg font-display font-bold">15+</p>
                <p class="text-primary-500 text-xs font-body">anos de experiência</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom wave/divider -->
    <div class="absolute bottom-0 left-0 right-0">
      <svg viewBox="0 0 1200 120" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto">
        <path d="M0 120L50 105C100 90 200 60 300 45C400 30 500 30 600 37.5C700 45 800 60 900 67.5C1000 75 1100 75 1150 75L1200 75V120H1150C1100 120 1000 120 900 120C800 120 700 120 600 120C500 120 400 120 300 120C200 120 100 120 50 120H0Z" fill="currentColor" class="text-neutral-50"/>
      </svg>
    </div>
  </section>
</template>

<script setup lang="ts">
// Imports explícitos dos componentes
import PrimaryButton from './PrimaryButton.vue'
import SecondaryButton from './SecondaryButton.vue'

// Props que podem ser passadas para customizar o componente
interface Props {
  title?: string
  subtitle?: string
  ctaText?: string
  secondaryCtaText?: string
  imageSrc?: string
  imageAlt?: string
  imageFit?: 'cover' | 'contain'
  imagePosition?: string
}

const props = withDefaults(defineProps<Props>(), {
  title: 'Estilo e Tradição se Encontram',
  subtitle: 'Mais que um corte de cabelo, oferecemos uma experiência única onde tradição e modernidade se unem para criar seu estilo perfeito.',
  ctaText: 'Agendar Horário',
  secondaryCtaText: 'Ver Serviços'
  , imageSrc: undefined
  , imageAlt: 'Imagem do barbeiro'
  , imageFit: 'contain'
  , imagePosition: 'center'
})

// Handlers dos botões
const handlePrimaryClick = () => {
  console.log('Botão primário clicado - Agendar Horário')
  // Aqui você pode adicionar a lógica para redirecionar ou abrir modal de agendamento
}

const handleSecondaryClick = () => {
  console.log('Botão secundário clicado - Ver Serviços')
  // Aqui você pode adicionar a lógica para redirecionar para página de serviços
}
</script>