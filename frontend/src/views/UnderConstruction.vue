<template>
  <div class="flex flex-col items-center justify-center h-full text-center bg-white p-6 rounded-lg shadow-lg">
    <i data-lucide="construction" class="w-24 h-24 text-yellow-500 mb-6"></i>
    <h1 class="text-3xl font-bold text-stone-800 mb-2">Página em Construção</h1>
    <p class="text-stone-600 max-w-md">
      Estamos trabalhando duro para trazer esta funcionalidade para você. Volte em breve para conferir as novidades!
    </p>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';

// Garante que o ícone do Lucide seja renderizado
onMounted(() => {
    if (window.lucide) {
        window.lucide.createIcons();
    }
});
</script>
