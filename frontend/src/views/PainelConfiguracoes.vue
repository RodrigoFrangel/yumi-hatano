<template>
  <div>
    <h1 class="text-3xl font-bold text-stone-800 mb-8">Configurações da Conta</h1>

    <!-- Mensagem de Sucesso -->
    <div v-if="successMessage" class="mb-6 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative" role="alert">
      {{ successMessage }}
    </div>

    <!-- Alterar E-mail -->
    <div class="bg-white p-6 rounded-lg shadow-lg mb-10">
      <h2 class="text-2xl font-semibold mb-6 text-stone-700">Alterar E-mail</h2>
      <form @submit.prevent="updateEmail">
        <div class="mb-4">
          <label for="current-email" class="block text-stone-600 mb-2 font-semibold">E-mail Atual</label>
          <input type="email" id="current-email" :value="currentUser.email" class="w-full p-3 border bg-gray-100 border-stone-300 rounded-lg" disabled>
        </div>
        <div class="mb-4">
          <label for="new-email" class="block text-stone-600 mb-2 font-semibold">Novo E-mail</label>
          <input type="email" v-model="newEmail" id="new-email" class="w-full p-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500" required>
        </div>
        <button type="submit" class="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-6 rounded-lg transition">Salvar Novo E-mail</button>
      </form>
    </div>

    <!-- Redefinir Senha -->
    <div class="bg-white p-6 rounded-lg shadow-lg">
      <h2 class="text-2xl font-semibold mb-6 text-stone-700">Redefinir Senha</h2>
      <form @submit.prevent="updatePassword">
        <div class="mb-4">
          <label for="new-password" class="block text-stone-600 mb-2 font-semibold">Nova Senha</label>
          <input type="password" v-model="newPassword" id="new-password" class="w-full p-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500" required>
        </div>
        <div class="mb-4">
          <label for="confirm-password" class="block text-stone-600 mb-2 font-semibold">Confirmar Nova Senha</label>
          <input type="password" v-model="confirmPassword" id="confirm-password" class="w-full p-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500" required>
        </div>
        <p v-if="passwordError" class="text-red-500 text-sm mb-4">{{ passwordError }}</p>
        <button type="submit" class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition">Redefinir Senha</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

const currentUser = ref({});
const newEmail = ref('');
const newPassword = ref('');
const confirmPassword = ref('');
const passwordError = ref('');
const successMessage = ref('');

onMounted(() => {
  const userInfo = localStorage.getItem('user-info');
  if (userInfo) {
    currentUser.value = JSON.parse(userInfo);
  }
});

async function updateEmail() {
  successMessage.value = '';
  try {
    await axios.put(`${import.meta.env.VITE_API_URL}/api/users/${currentUser.value.id}/email`, {
      newEmail: newEmail.value
    });
    // Atualiza o e-mail localmente
    currentUser.value.email = newEmail.value;
    localStorage.setItem('user-info', JSON.stringify(currentUser.value));
    newEmail.value = '';
    successMessage.value = 'E-mail atualizado com sucesso!';
  } catch (error) {
    console.error("Erro ao atualizar e-mail:", error);
  }
}

async function updatePassword() {
  passwordError.value = '';
  successMessage.value = '';
  if (newPassword.value !== confirmPassword.value) {
    passwordError.value = 'As senhas não coincidem.';
    return;
  }
  if (newPassword.value.length < 6) {
    passwordError.value = 'A senha deve ter pelo menos 6 caracteres.';
    return;
  }

  try {
    await axios.put(`${import.meta.env.VITE_API_URL}/api/users/${currentUser.value.id}/password`, {
      newPassword: newPassword.value
    });
    newPassword.value = '';
    confirmPassword.value = '';
    successMessage.value = 'Senha redefinida com sucesso!';
  } catch (error) {
    console.error("Erro ao redefinir senha:", error);
  }
}
</script>
