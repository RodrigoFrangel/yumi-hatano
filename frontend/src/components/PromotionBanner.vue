<template>
  <!-- Este div só aparece se houver uma promoção ativa encontrada -->
  <div v-if="promocaoAtiva" class="bg-sinopia-600 text-white shadow-md py-3">
  <div class="marquee-wrapper">
    <div class="marquee-content">
      <span class="mx-8 flex items-center gap-2">
        <i data-lucide="tag" class="w-5 h-5 mr-2"></i>
        <span><strong>{{ promocaoAtiva.titulo }}</strong></span>
        <span class="mx-2">|</span>
        <span>{{ promocaoAtiva.mensagem }}</span>
        <span v-if="descontoFormatado" class="bg-white text-sinopia-700 font-bold text-sm rounded-full px-3 py-1 ml-3">
          {{ descontoFormatado }}
        </span>
      </span>
    </div>
  </div>
</div>

</template>

<script setup>
import { ref, onMounted, computed, nextTick } from 'vue';
import axios from 'axios';

const promocaoAtiva = ref(null);

const descontoFormatado = computed(() => {
  if (!promocaoAtiva.value) return '';

  const { tipo_desconto, valor_desconto, cupom } = promocaoAtiva.value;

  if (tipo_desconto === '%' && valor_desconto) {
    return `${parseInt(valor_desconto)}% OFF`;
  }
  if (tipo_desconto === 'R$' && valor_desconto) {
    return `R$ ${parseFloat(valor_desconto).toFixed(2).replace('.', ',')} OFF`;
  }
  if (tipo_desconto === 'cupom' && cupom) {
    return `CUPOM: ${cupom}`;
  }
  return '';
});

async function fetchActivePromotion() {
  try {
    const apiUrl = `${import.meta.env.VITE_API_URL}/api/promocoes/ativas`;
    const response = await axios.get(apiUrl);
    
    if (response.data && response.data.length > 0) {
      promocaoAtiva.value = response.data[0];
      await nextTick();
      if (window.lucide) {
        window.lucide.createIcons();
      }
    }
  } catch (error) {
    console.error("Erro ao buscar promoção ativa:", error);
  }
}

onMounted(() => {
  fetchActivePromotion();
});
</script>

<style scoped>
.marquee-wrapper {
  overflow: hidden;
  white-space: nowrap;
}

.marquee-content {
  display: inline-block;
  padding-left: 100%; /* começa fora da tela */
  animation: marquee 15s linear infinite;
}

@keyframes marquee {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-100%);
  }
}

</style>
