<template>
  <div>
    <h1 class="text-3xl font-bold text-stone-800 mb-4">Bem-vinda, Yumi!</h1>
    <p class="text-stone-600 mb-10">Este é o seu painel de controle. Aqui você pode gerenciar as promoções, depoimentos e sua agenda.</p>

    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      <!-- Card de Atalho: Promoções -->
      <router-link to="/painel/promocoes" class="block bg-white p-6 rounded-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">
        <div class="flex items-center text-sinopia-600 mb-3">
          <i data-lucide="ticket" class="h-8 w-8"></i>
          <h2 class="text-2xl font-semibold ml-4 text-stone-700">Promoções</h2>
        </div>
        <p class="text-stone-500">Crie e gerencie cupons, banners e descontos para o site.</p>
      </router-link>

      <!-- Card de Atalho: Depoimentos (desabilitado por enquanto) -->
      <div class="bg-white p-6 rounded-lg shadow-lg relative opacity-50">
         <div class="absolute inset-0 bg-gray-200/50 flex items-center justify-center rounded-lg">
            <span class="text-gray-500 font-bold">Em breve</span>
        </div>
        <div class="flex items-center text-stone-400 mb-3">
          <i data-lucide="star" class="h-8 w-8"></i>
          <h2 class="text-2xl font-semibold ml-4 text-stone-500">Depoimentos</h2>
        </div>
        <p class="text-stone-400">Escolha quais depoimentos de clientes aparecerão no site.</p>
      </div>

      <!-- Card de Atalho: Agenda (desabilitado por enquanto) -->
       <div class="bg-white p-6 rounded-lg shadow-lg relative opacity-50">
         <div class="absolute inset-0 bg-gray-200/50 flex items-center justify-center rounded-lg">
            <span class="text-gray-500 font-bold">Em breve</span>
        </div>
        <div class="flex items-center text-stone-400 mb-3">
          <i data-lucide="calendar" class="h-8 w-8"></i>
          <h2 class="text-2xl font-semibold ml-4 text-stone-500">Agenda</h2>
        </div>
        <p class="text-stone-400">Visualize e gerencie seus agendamentos.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';

// Garante que os ícones do Lucide sejam renderizados
onMounted(() => {
    if (window.lucide) {
        window.lucide.createIcons();
    }
});
</script>
