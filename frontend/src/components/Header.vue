<template>
  <header class="bg-white/80 backdrop-blur-lg sticky top-0 z-40 shadow-sm">
    <div class="container mx-auto px-6 py-4 flex justify-between items-center">
      <a href="#" @click.prevent="scrollToSection('home')">
        <img src="../../public/logo-b.png" class="w-40" alt="Logo da Yumi Massoterapeuta">
      </a>
      <nav class="hidden md:flex space-x-8">
        <a href="#" @click.prevent="scrollToSection('sobre')" class="text-stone-600 hover:text-sinopia-700 transition">Sobre</a>
        <a href="#" @click.prevent="scrollToSection('servicos')" class="text-stone-600 hover:text-sinopia-700 transition">Serviços</a>
        <a href="#" @click.prevent="scrollToSection('depoimentos')" class="text-stone-600 hover:text-sinopia-700 transition">Depoimentos</a>
        <a href="#" @click.prevent="scrollToSection('contato')" class="text-stone-600 hover:text-sinopia-700 transition">Contato</a>
      </nav>
      <button @click="toggleMobileMenu" class="md:hidden">
        <i data-lucide="menu"></i>
      </button>
    </div>
    <!-- Menu Mobile -->
    <div v-show="isMobileMenuOpen" class="md:hidden bg-white p-4">
      <a href="#" @click.prevent="scrollToSection('sobre')" class="block py-2 text-stone-600 hover:text-sinopia-700">Sobre</a>
      <a href="#" @click.prevent="scrollToSection('servicos')" class="block py-2 text-stone-600 hover:text-sinopia-700">Serviços</a>
      <a href="#" @click.prevent="scrollToSection('depoimentos')" class="block py-2 text-stone-600 hover:text-sinopia-700">Depoimentos</a>
      <a href="#" @click.prevent="scrollToSection('contato')" class="block py-2 text-stone-600 hover:text-sinopia-700">Contato</a>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue';
import { useRouter, useRoute } from 'vue-router';

const isMobileMenuOpen = ref(false);
const router = useRouter();
const route = useRoute();

function toggleMobileMenu() {
  isMobileMenuOpen.value = !isMobileMenuOpen.value;
}

function closeMobileMenu() {
  isMobileMenuOpen.value = false;
}

async function scrollToSection(sectionId) {
  closeMobileMenu();

  // Se já estiver na página inicial, apenas role a página
  if (route.path === '/') {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  } else {
    // Se não, navegue para a página inicial primeiro
    await router.push('/');
    // Aguarde o Vue renderizar a página inicial
    await nextTick();
    // Agora role para a seção
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
}


// Garante que os ícones sejam renderizados após o componente montar
onMounted(() => {
    if (window.lucide) {
        window.lucide.createIcons();
    }
});
</script>
