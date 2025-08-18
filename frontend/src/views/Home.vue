<template>
  <!-- Esta view apenas organiza os componentes da página principal -->
  <Hero />
  <About />
  <Services />
  <Testimonials />
  <Contact />
</template>

<script setup>
import Hero from '../components/Hero.vue';
import About from '../components/About.vue';
import Services from '../components/Services.vue';
import Testimonials from '../components/Testimonials.vue';
import Contact from '../components/Contact.vue';
</script>
