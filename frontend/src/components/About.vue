<template>
  <section id="sobre" class="py-20 bg-white">
    <div class="container mx-auto px-6">
      <div class="flex flex-col md:flex-row items-center gap-12">
        <div class="md:w-1/3">
          <img src="../../public/profile-pic.png" alt="Foto profissional de Yumi" class="rounded-lg shadow-xl w-full">
        </div>
        <div class="md:w-2/3">
          <h2 class="text-4xl font-bold text-stone-800 mb-4">Prazer, sou a Yumi</h2>
          <p class="text-lg mb-6 leading-relaxed">Com quatro anos de experiência como massoterapeuta, sou apaixonada por promover o bem-estar e a saúde integral. Meu objetivo é aliviar tensões e revitalizar o corpo, oferecendo uma abordagem holística que transforma e restaura o equilíbrio.</p>
          <h3 class="text-2xl font-semibold text-stone-700 mb-4">Minhas especialidades</h3>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-4 text-center">
            <div class="bg-stone-100 p-4 rounded-lg flex flex-col items-center justify-center glass-card">
              <Hand class="text-sinopia-600 mb-2" />
              <span>Shiatsu</span>
            </div>
            <div class="bg-stone-100 p-4 rounded-lg flex flex-col items-center justify-center glass-card">
              <Wind class="text-sinopia-600 mb-2" />
              <span>Ventosaterapia</span>
            </div>
            <div class="bg-stone-100 p-4 rounded-lg flex flex-col items-center justify-center glass-card">
              <Footprints class="text-sinopia-600 mb-2" />
              <span>Reflexologia</span>
            </div>
            <div class="bg-stone-100 p-4 rounded-lg flex flex-col items-center justify-center glass-card">
              <Target class="text-sinopia-600 mb-2" />
              <span>Deep Tissue</span>
            </div>
            <div class="bg-stone-100 p-4 rounded-lg flex flex-col items-center justify-center glass-card">
              <Leaf class="text-sinopia-600 mb-2" />
              <span>Ayurvédica</span>
            </div>
            <div class="bg-stone-100 p-4 rounded-lg flex flex-col items-center justify-center glass-card">
              <PersonStanding class="text-sinopia-600 mb-2" />
              <span>Thai Massage</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Hand, Wind, Footprints, Target, Leaf, PersonStanding } from 'lucide-vue-next';
</script>
