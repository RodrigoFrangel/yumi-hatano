<template>
  <footer class="bg-stone-800 text-white pt-12 pb-8">
    <div class="container mx-auto px-6">
      
      <!-- Top Row: Logo, Social, and Payment Methods -->
      <div class="flex flex-col md:flex-row justify-between items-center mb-8 gap-8">
        
        <!-- 1. Logo -->
        <div class="md:w-1/3 flex justify-center md:justify-start">
          <img src="../../public/logo-w.png" class="w-60" alt="Logo da Yumi Massoterapeuta">
        </div>

        <!-- 2. Social Icons -->
        <div class="md:w-1/3 flex justify-center">
          <div class="flex space-x-6">
            <a href="https://www.instagram.com/yumi_hatano/" target="_blank" class="text-stone-400 hover:text-white transition" aria-label="Instagram">
              <i class="fa-brands fa-instagram text-2xl"></i>
            </a>
            <a href="#" class="text-stone-400 hover:text-white transition" aria-label="Facebook">
              <i class="fa-brands fa-facebook-f text-2xl"></i>
            </a>
          </div>
        </div>

        <!-- 3. Payment Methods -->
        <div class="md:w-1/3 flex justify-center md:justify-end">
          <div class="text-center md:text-right">
            <h4 class="text-stone-300 font-semibold mb-2 text-sm">Formas de Pagamento</h4>
            <div class="flex justify-center md:justify-end items-center space-x-4 text-3xl text-stone-400">
              <i class="fa-brands fa-pix" title="Pix"></i>
              <i class="fa-brands fa-cc-mastercard" title="Mastercard"></i>
              <i class="fa-brands fa-cc-visa" title="Visa"></i>
            </div>
          </div>
        </div>
      </div>

      <!-- Copyright and Admin Link -->
      <div class="border-t border-stone-700 pt-6 mt-8 text-center">
        <p class="text-sm">&copy; 2024 Yumi Massoterapia. Todos os direitos reservados.</p>
        <div class="mt-4 text-xs text-stone-500">
          <router-link to="/painel" class="hover:text-stone-300 transition">Acesso Restrito</router-link>
        </div>
      </div>

    </div>
  </footer>
</template>

<script setup>
// Nenhuma lógica de script necessária para este componente.
// Font Awesome é carregado globalmente a partir do index.html
</script>
