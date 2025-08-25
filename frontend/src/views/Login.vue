<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-100">
    <div class="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-lg">
      <div>
        <h1 class="text-3xl font-bold text-center font-serif text-stone-800">Yumi Massoterapia</h1>
        <h2 class="mt-2 text-xl text-center text-stone-600">Acesso ao Painel</h2>
      </div>
      <form class="mt-8 space-y-6" @submit.prevent="handleLogin">
        <!-- Mensagem de Erro -->
        <div v-if="errorMessage" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
          <span class="block sm:inline">{{ errorMessage }}</span>
        </div>

        <div class="rounded-md shadow-sm -space-y-px">
          <div>
            <label for="email-address" class="sr-only">Email</label>
            <input id="email-address" name="email" type="email" v-model="email" required class="appearance-none rounded-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 focus:z-10 sm:text-sm" placeholder="Seu e-mail">
          </div>
          <div>
            <label for="password" class="sr-only">Senha</label>
            <input id="password" name="password" type="password" v-model="password" required class="appearance-none rounded-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 focus:z-10 sm:text-sm" placeholder="Sua senha">
          </div>
        </div>

        <div class="flex items-center justify-end">
          <div class="text-sm">
            <router-link to="/forgot-password" class="font-medium text-emerald-600 hover:text-emerald-500">
              Esqueceu sua senha?
            </router-link>
          </div>
        </div>

        <div>
          <button type="submit" :disabled="isLoading" class="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:bg-emerald-400">
            <span v-if="isLoading">Entrando...</span>
            <span v-else>Entrar</span>
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import axios from 'axios';

const email = ref('soumuitorodrigo@gmail.com');
const password = ref('123456');
const errorMessage = ref('');
const isLoading = ref(false);
const router = useRouter();

async function handleLogin() {
  isLoading.value = true;
  errorMessage.value = '';
  try {
    const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/login`, {
      email: email.value,
      password: password.value,
    });

    const token = response.data.token;
    localStorage.setItem('user-token', token);
    localStorage.setItem('user-info', JSON.stringify(response.data.user));

    router.push('/painel');
  } catch (error) {
    if (error.response) {
      errorMessage.value = error.response.data.message || "Ocorreu um erro. Tente novamente.";
    } else {
      errorMessage.value = "Não foi possível conectar ao servidor.";
    }
  } finally {
    isLoading.value = false;
  }
}
</script>
