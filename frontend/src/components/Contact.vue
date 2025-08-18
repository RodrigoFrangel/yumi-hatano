<template>
  <section id="contato" class="py-20">
    <div class="container mx-auto px-6">
      <h2 class="text-4xl font-bold text-center text-stone-800 mb-12">Agende sua sessão</h2>
      <div class="flex flex-col lg:flex-row gap-12">
        <!-- Formulário -->
        <div class="lg:w-1/2 bg-white p-8 rounded-lg shadow-lg">
          <h3 class="text-2xl font-semibold mb-6 text-stone-700">Envie uma mensagem</h3>
          <form action="#" method="POST">
            <div class="mb-4">
              <label for="name" class="block text-stone-600 mb-2">Nome</label>
              <input type="text" id="name" name="name" class="w-full p-3 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sinopia-500" required>
            </div>
            <div class="mb-4">
              <label for="email" class="block text-stone-600 mb-2">E-mail</label>
              <input type="email" id="email" name="email" class="w-full p-3 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sinopia-500" required>
            </div>
            <div class="mb-4">
              <label class="block text-stone-600 mb-2">Local de Atendimento</label>
              <div class="flex gap-4">
                <label class="flex items-center">
                  <input type="radio" name="location" value="spa" class="mr-2 text-sinopia-600 focus:ring-sinopia-500"> No Spa
                </label>
                <label class="flex items-center">
                  <input type="radio" name="location" value="homecare" class="mr-2 text-sinopia-600 focus:ring-sinopia-500"> Home-care
                </label>
              </div>
            </div>
            <div class="mb-4">
              <label for="message" class="block text-stone-600 mb-2">Mensagem</label>
              <textarea id="message" name="message" rows="4" class="w-full p-3 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sinopia-500"></textarea>
            </div>
            <button type="submit" class="w-full bg-sinopia-600 hover:bg-sinopia-700 text-white font-bold py-3 px-6 rounded-lg transition">Enviar</button>
          </form>
        </div>
        <!-- Informações e Mapa -->
        <div class="lg:w-1/2">
          <div class="bg-white p-8 rounded-lg shadow-lg mb-8">
            <h3 class="text-2xl font-semibold mb-4 text-stone-700">Informações de Contato</h3>
            <p class="flex items-center mb-3"><i data-lucide="phone" class="mr-3 text-sinopia-600"></i> (15) 99777-1557</p>
            <p class="flex items-center mb-3"><i data-lucide="mail" class="mr-3 text-sinopia-600"></i> hellyhatano@gmail.com</p>
            <p class="flex items-center"><i data-lucide="map-pin" class="mr-3 text-sinopia-600"></i> Sorocaba e região</p>
            <!-- Ícones de redes sociais removidos daqui -->
          </div>
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3660.185655787654!2d-47.44289802467365!3d-23.45330837887251!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94c58a9e2a8d7a8d%3A0x1e3f8a3469f3d33!2sR.%20Prof.%20Daniel%20Paulo%20Verano%20Pontes%2C%20220%20-%20Jardim%20Santa%20Ros%C3%A1lia%2C%20Sorocaba%20-%20SP%2C%2018095-540!5e0!3m2!1spt-BR!2sbr!4v1723143899123!5m2!1spt-BR!2sbr" width="100%" height="250" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade" class="rounded-lg shadow-lg"></iframe>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
// Nenhuma lógica de script necessária para este componente.
</script>
