<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-100">
    <div class="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-lg">
      <div>
        <h1 class="text-3xl font-bold text-center font-serif text-stone-800">Redefinir Senha</h1>
        <p class="mt-2 text-center text-stone-600">Digite seu e-mail e enviaremos um link para você voltar a acessar sua conta.</p>
      </div>
      <form class="mt-8 space-y-6" @submit.prevent="handleForgotPassword">
        <!-- Mensagem de Sucesso/Info -->
        <div v-if="successMessage" class="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative" role="alert">
          <span class="block sm:inline">{{ successMessage }}</span>
        </div>

        <div>
          <label for="email-address" class="sr-only">Email</label>
          <input id="email-address" name="email" type="email" v-model="email" required class="appearance-none rounded-md relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm" placeholder="Seu e-mail">
        </div>

        <div>
          <button type="submit" :disabled="isLoading" class="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:bg-emerald-400">
            <span v-if="isLoading">Enviando...</span>
            <span v-else>Enviar Link de Redefinição</span>
          </button>
        </div>
        
        <div class="text-sm text-center">
          <router-link to="/login" class="font-medium text-emerald-600 hover:text-emerald-500">
            Voltar para o Login
          </router-link>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import axios from 'axios';

const email = ref('');
const successMessage = ref('');
const isLoading = ref(false);

async function handleForgotPassword() {
  isLoading.value = true;
  successMessage.value = '';
  try {
    const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/forgot-password`, {
      email: email.value
    });
    successMessage.value = response.data.message;
  } catch (error) {
    // Mesmo em caso de erro, mostramos a mensagem de sucesso por segurança
    successMessage.value = "Se um usuário com este e-mail existir, um link de redefinição foi enviado.";
  } finally {
    isLoading.value = false;
  }
}
</script>
