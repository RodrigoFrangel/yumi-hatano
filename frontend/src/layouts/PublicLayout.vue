<template>
  <!-- Este layout agrupa todos os componentes do site público -->
  <PromotionBanner />
  <Header />
  
  <main>
    <!-- As páginas públicas, como a Home, serão renderizadas aqui -->
    <router-view />
  </main>
  
  <Footer />
  <WhatsAppButton />
</template>

<script setup>
import PromotionBanner from '../components/PromotionBanner.vue';
import Header from '../components/Header.vue';
import Footer from '../components/Footer.vue';
import WhatsAppButton from '../components/WhatsAppButton.vue';
</script>
