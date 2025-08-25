<template>
  <h1 class="text-3xl font-bold text-stone-800 mb-8">Painel de Gerenciamento de Promoções</h1>

  <!-- Formulário para Criar/Editar Promoção -->
  <div class="bg-white p-6 rounded-lg shadow-lg mb-10">
    <h2 class="text-2xl font-semibold mb-6 text-stone-700">{{ isEditing ? 'Editar Promoção' : 'Criar Nova Promoção' }}</h2>
    <form @submit.prevent="handleSubmit">
      <!-- Título -->
      <div class="mb-4">
        <label for="titulo" class="block text-stone-600 mb-2 font-semibold">Título</label>
        <input type="text" v-model="form.titulo" id="titulo" class="w-full p-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-sinopia-500" required>
      </div>

      <!-- Mensagem -->
      <div class="mb-4">
        <label for="mensagem" class="block text-stone-600 mb-2 font-semibold">Mensagem (o que aparece no banner)</label>
        <textarea v-model="form.mensagem" id="mensagem" rows="3" class="w-full p-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-sinopia-500" required></textarea>
      </div>

      <!-- Período -->
      <div class="grid md:grid-cols-2 gap-6 mb-4">
        <div>
          <label for="data_inicio" class="block text-stone-600 mb-2 font-semibold">Data de Início</label>
          <input type="date" v-model="form.data_inicio" id="data_inicio" class="w-full p-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-sinopia-500">
        </div>
        <div>
          <label for="data_fim" class="block text-stone-600 mb-2 font-semibold">Data de Fim</label>
          <input type="date" v-model="form.data_fim" id="data_fim" class="w-full p-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-sinopia-500">
        </div>
      </div>
      
      <!-- Tipo e Valor do Desconto -->
      <div class="grid md:grid-cols-3 gap-6 mb-4 items-end">
          <div>
              <label for="tipo_desconto" class="block text-stone-600 mb-2 font-semibold">Tipo de Desconto</label>
              <select v-model="form.tipo_desconto" id="tipo_desconto" class="w-full p-3 border border-stone-300 rounded-lg bg-white focus:ring-2 focus:ring-sinopia-500">
                  <option value="%">% (Porcentagem)</option>
                  <option value="R$">R$ (Valor Fixo)</option>
                  <option value="cupom">Cupom</option>
              </select>
          </div>
          <div v-if="form.tipo_desconto !== 'cupom'">
              <label for="valor_desconto" class="block text-stone-600 mb-2 font-semibold">Valor</label>
              <input type="number" step="0.01" v-model="form.valor_desconto" id="valor_desconto" placeholder="Ex: 20" class="w-full p-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-sinopia-500">
          </div>
          <div v-if="form.tipo_desconto === 'cupom'">
              <label for="cupom" class="block text-stone-600 mb-2 font-semibold">Código do Cupom</label>
              <input type="text" v-model="form.cupom" id="cupom" placeholder="Ex: RELAX20" class="w-full p-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-sinopia-500">
          </div>
      </div>

      <!-- Ativar/Desativar -->
      <div class="mb-6">
          <label class="flex items-center cursor-pointer w-fit">
              <input type="checkbox" v-model="form.ativa" class="h-5 w-5 text-sinopia-600 rounded border-stone-300 focus:ring-sinopia-500">
              <span class="ml-3 text-stone-700 font-semibold">Ativar promoção no site</span>
          </label>
      </div>

      <!-- Botões -->
      <div class="flex gap-4">
        <button type="submit" class="bg-sinopia-600 hover:bg-sinopia-700 text-white font-bold py-3 px-6 rounded-lg transition-transform transform hover:scale-105">
          {{ isEditing ? 'Salvar Alterações' : 'Criar Promoção' }}
        </button>
        <button v-if="isEditing" @click="cancelEdit" type="button" class="bg-stone-500 hover:bg-stone-600 text-white font-bold py-3 px-6 rounded-lg transition-transform transform hover:scale-105">
          Cancelar
        </button>
      </div>
    </form>
  </div>

  <!-- Listagem de Promoções -->
  <div>
    <h2 class="text-2xl font-semibold mb-6 text-stone-700">Promoções Cadastradas</h2>
    <div class="space-y-4">
      <p v-if="promocoes.length === 0" class="text-stone-500">Nenhuma promoção cadastrada ainda.</p>
      <div v-for="promocao in promocoes" :key="promocao.id" class="bg-white p-4 rounded-lg shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <p class="font-bold text-lg" :class="{'text-stone-400 line-through': !promocao.ativa}">{{ promocao.titulo }} <span class="text-xs font-medium text-white rounded-full px-2 py-1 ml-2" :class="promocao.ativa ? 'bg-green-500' : 'bg-gray-400'">{{ promocao.ativa ? 'Ativa' : 'Inativa' }}</span></p>
          <p class="text-stone-600">{{ promocao.mensagem }}</p>
          <p class="text-sm text-stone-500 mt-1">Período: {{ formatDate(promocao.data_inicio) }} até {{ formatDate(promocao.data_fim) }}</p>
        </div>
        <div class="flex gap-2 flex-shrink-0">
          <button @click="editPromocao(promocao)" class="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg text-sm">Editar</button>
          <button @click="deletePromocao(promocao.id)" class="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg text-sm">Excluir</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

const apiUrl = `${import.meta.env.VITE_API_URL}/api/promocoes`;

const promocoes = ref([]);
const isEditing = ref(false);
const form = ref({
  id: null,
  titulo: '',
  mensagem: '',
  data_inicio: '',
  data_fim: '',
  tipo_desconto: '%',
  valor_desconto: null,
  cupom: '',
  ativa: true
});

// Buscar todas as promoções
async function fetchAllPromocoes() {
  try {
    const response = await axios.get(apiUrl);
    promocoes.value = response.data;
  } catch (error) {
    console.error("Erro ao buscar promoções:", error);
  }
}

// Limpar o formulário para o estado inicial
function resetForm() {
  isEditing.value = false;
  form.value = {
    id: null,
    titulo: '',
    mensagem: '',
    data_inicio: '',
    data_fim: '',
    tipo_desconto: '%',
    valor_desconto: null,
    cupom: '',
    ativa: true
  };
}

// Lidar com o envio do formulário (chama a função de criar ou atualizar)
async function handleSubmit() {
  // Limpa campos que não são relevantes para o tipo de desconto
  const dataToSend = { ...form.value };
  if (dataToSend.tipo_desconto === 'cupom') {
      dataToSend.valor_desconto = null;
  } else {
      dataToSend.cupom = null;
  }

  if (isEditing.value) {
    await updatePromocao(dataToSend);
  } else {
    await createPromocao(dataToSend);
  }
}

// Função para CRIAR uma promoção
async function createPromocao(data) {
    try {
      await axios.post(apiUrl, data);
      await fetchAllPromocoes();
      resetForm();
    } catch (error) {
      console.error("Erro ao criar promoção:", error);
    }
}

// Função para ATUALIZAR uma promoção
async function updatePromocao(data) {
    try {
      await axios.put(`${apiUrl}/${data.id}`, data);
      await fetchAllPromocoes();
      resetForm();
    } catch (error) {
      console.error("Erro ao atualizar promoção:", error);
    }
}

// Preenche o formulário para edição
function editPromocao(promocao) {
  isEditing.value = true;
  form.value = {
      ...promocao,
      // Garante que as datas sejam formatadas corretamente para o input type="date"
      data_inicio: promocao.data_inicio ? promocao.data_inicio.split('T')[0] : '',
      data_fim: promocao.data_fim ? promocao.data_fim.split('T')[0] : ''
  };
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Cancela a edição e limpa o formulário
function cancelEdit() {
  resetForm();
}

// Deleta uma promoção
async function deletePromocao(id) {
  if (confirm("Tem certeza que deseja excluir esta promoção? A ação não pode ser desfeita.")) {
    try {
      await axios.delete(`${apiUrl}/${id}`);
      await fetchAllPromocoes();
    } catch (error) {
      console.error("Erro ao deletar promoção:", error);
    }
  }
}

// Formata a data para um formato mais legível
function formatDate(dateString) {
    if (!dateString) return 'Indefinida';
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', { timeZone: 'UTC' });
}

onMounted(fetchAllPromocoes);
</script>
