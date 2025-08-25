<template>
  <section id="depoimentos" class="py-20 bg-white">
    <div class="container mx-auto px-6">
      <h2 class="text-4xl font-bold text-center text-stone-800 mb-12">O que dizem meus clientes</h2>
      
      <div v-if="depoimentos.length > 0" class="relative max-w-2xl mx-auto">
        <!-- Container do Carrossel com altura mínima e conteúdo centralizado -->
        <div class="relative min-h-[10rem] flex items-center justify-center overflow-hidden text-center">
          <transition name="slide-fade">
            <div :key="currentIndex" class="absolute w-full px-4">
              <div class="flex flex-col items-center">
                <!-- Estrelas de Avaliação -->
                <div class="flex text-yellow-400 mb-4">
                  <i v-for="star in 5" :key="star" class="fa-solid fa-star" :class="{ 'text-gray-300': star > depoimentos[currentIndex].estrelas }"></i>
                </div>
                <!-- Texto do Depoimento -->
                <p class="italic text-lg text-stone-600">"{{ depoimentos[currentIndex].texto }}"</p>
                <!-- Nome do Cliente -->
                <p class="font-bold mt-4 text-emerald-700">- {{ depoimentos[currentIndex].nome }}</p>
              </div>
            </div>
          </transition>
        </div>

        <!-- Botões de Navegação -->
        <button @click="prev" class="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-12 bg-white/50 hover:bg-white rounded-full p-2 shadow-md transition">
          <i data-lucide="chevron-left" class="text-stone-600"></i>
        </button>
        <button @click="next" class="absolute top-1/2 right-0 -translate-y-1/2 translate-x-12 bg-white/50 hover:bg-white rounded-full p-2 shadow-md transition">
          <i data-lucide="chevron-right" class="text-stone-600"></i>
        </button>
      </div>
       <div v-else class="text-center text-stone-500">
        <p>Nenhum depoimento para exibir no momento.</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
// import axios from 'axios'; // Descomente quando a API estiver pronta

// Dados de exemplo. No futuro, isso virá da sua API.
const depoimentos = ref([
  { id: 1, nome: 'Ana Paula Franciulli', texto: 'Fui atendida pela Yumi com suas mãos mágicas. Ela foi me explicando cada processo com muita sutileza e discrição. Sempre atenta ao meu máximo de conforto', estrelas: 5 },
  { id: 2, nome: 'Aron H', texto: 'Eu fui atendido pela Yumi. Sem dúvidas um excelente profissional com muito conhecimento e dedicação! Agradeço!!', estrelas: 5 },
  { id: 3, nome: 'Samara Santos', texto: 'Eu AMEI! Fiz a massagem ayurvédica com a Yumi e foi um presente pro meu dia!', estrelas: 5 },
  { id: 4, nome: 'Susanne Melo', texto: 'Que experiência incrível foi receber a massagem da Yumi!', estrelas: 5 },
  { id: 5, nome: 'Kauana dos Anjos', texto: 'Experiência incrível no evento o Novo despertar! A Yumi é maravilhosa', estrelas: 5 },
  { id: 6, nome: 'Eduardo Brazzale Fernandes Dario', texto: 'Estive em um evento no bairro da Liberdade e fui muito bem atendido pela Yumi. Teve aromaterapia, música relaxante e uma excelente massagem.', estrelas: 5 },
  { id: 7, nome: 'Fernanda Pontual', texto: 'Yumi fez massagens incríveis na gente em um evento! Desfez nódulos e relaxou! Amei demais!', estrelas: 5 },
  { id: 8, nome: 'Thalita Maffei', texto: 'A melhor experiência que tive! Fui atendida pela Yumi, maravilhosa.', estrelas: 5 },
  { id: 9, nome: 'Michelle Torrecilho', texto: 'Yumi é maravilhosa e muito atenciosa, amei a experiência', estrelas: 5 },
  { id: 10, nome: 'Silvia', texto: 'Adorei!!! Super relaxante. A música, o óleo A Yumi muito boa como massagista!!!', estrelas: 5 },
  { id: 11, nome: 'Shirley Brandao', texto: 'Que massagem deliciosa pelas mãos da Yumi. Sensacional!', estrelas: 5 },
  { id: 12, nome: 'Ayoub E.', texto: 'Minha terapeuta, Yumi, foi absolutamente incrível; suas habilidades eram excepcionais e saí me sentindo completamente rejuvenescido.', estrelas: 5 },
  { id: 13, nome: 'Beatriz Cordeiro', texto: 'Ameii 🥰 fui muito bem cuidada pela Yumi', estrelas: 5 },
  { id: 14, nome: 'Tom Almeida', texto: 'Acabei de receber uma quick massagem com a Yumi e foi maravilhoso!', estrelas: 5 },
  { id: 15, nome: 'Cindy Martins', texto: 'Incrível 🤩 Recomendo a profissional Yumi, uma fofa e muito boa …', estrelas: 5 },
  { id: 16, nome: 'Carolline de Cássia Lima', texto: 'Tive uma experiência incrível com a massagem de descompressão no tatame. A Yumi foi extremamente atenciosa e possui mãos incríveis para massagem.', estrelas: 5 },
  { id: 17, nome: 'Thainan Cardoso', texto: 'Você entrar tensa e sai com gosto de quero mais! A reflexologia foi maravilhoso, ainda recebi um agrado a mais pra minha ansiedade. Sai com dicas maravilhosa Obrigada demais Yumi s2', estrelas: 5 },
  { id: 18, nome: 'Lincoln Ferreira', texto: 'Fui muito bem cuidado pela Yumi !!! Estou encantado !!!! Vale muito a pena !!!! Incrível', estrelas: 5 },
  { id: 19, nome: 'Fabiana Farto', texto: 'Minha experiência com a Yumi é sempre maravilhosa. Recomendo demais!', estrelas: 5 },
]);

const currentIndex = ref(0);
let intervalId = null;

// Função para avançar para o próximo depoimento
function next() {
  currentIndex.value = (currentIndex.value + 1) % depoimentos.value.length;
}

// Função para voltar para o depoimento anterior
function prev() {
  currentIndex.value = (currentIndex.value - 1 + depoimentos.value.length) % depoimentos.value.length;
}

// Inicia a troca automática de slides
function startAutoPlay() {
    intervalId = setInterval(() => {
        next();
    }, 7000); // Troca a cada 5 segundos
}

// Para a troca automática (quando o componente é destruído)
function stopAutoPlay() {
    clearInterval(intervalId);
}

// Função para buscar os dados da API (a ser usada no futuro)
/*
async function fetchDepoimentos() {
  try {
    const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/depoimentos/ativas`);
    if (response.data && response.data.length > 0) {
      depoimentos.value = response.data;
    }
  } catch (error) {
    console.error("Erro ao buscar depoimentos:", error);
  }
}
*/

onMounted(() => {
  // fetchDepoimentos(); // Chame esta função quando a API estiver pronta
  if (window.lucide) {
    window.lucide.createIcons();
  }
  startAutoPlay();
});

onUnmounted(() => {
    stopAutoPlay();
});
</script>

<style scoped>
/* Efeito de transição para o slide */
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.5s ease-in-out;
}

.slide-fade-enter-from {
  opacity: 0;
  transform: translateX(30px);
}

.slide-fade-leave-to {
  opacity: 0;
  transform: translateX(-30px);
}
</style>
