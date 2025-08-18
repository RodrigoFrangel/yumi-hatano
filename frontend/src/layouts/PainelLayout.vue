<template>
  <div class="flex min-h-screen bg-gray-100 font-sans">
    <!-- Sidebar (Menu Lateral) -->
    <aside 
      class="flex flex-col text-white transition-all duration-300 ease-in-out"
      :class="{ 'w-64': !isSidebarCollapsed, 'w-20': isSidebarCollapsed }"
      style="background-color: #2D5F5D;"
    >
      <!-- Logo -->
      <div class="flex items-center justify-center p-4 h-16 border-b border-white/10 flex-shrink-0">
        <!-- Logo Completa -->
        <!-- <router-link to="/painel"> -->
          <img src="../../public/logo-w.png" class="w-40" :class="{ 'opacity-0 w-0': isSidebarCollapsed, 'opacity-100': !isSidebarCollapsed }" alt="Logo de Yumi Massoterapeuta">
        <!-- </router-link> -->
        <!-- Logo Simplificada -->
        <!-- <router-link to="/painel"> -->
          <img src="../../public/logo-sm-w.png" class="w-10" :class="{ 'opacity-100': isSidebarCollapsed, 'opacity-0 w-0': !isSidebarCollapsed }" alt="Logo simplificada de Yumi Massoterapeuta">
        <!-- </router-link> -->
      </div>

      <!-- Navegação -->
      <nav class="flex-1 p-4 space-y-2">
        <router-link to="/painel" class="nav-link" :class="{ 'justify-center': isSidebarCollapsed }" title="Início">
          <i data-lucide="home" class="flex-shrink-0"></i>
          <span class="nav-text" :hidden="isSidebarCollapsed">Início</span>
        </router-link>
        <router-link to="/painel/promocoes" class="nav-link" :class="{ 'justify-center': isSidebarCollapsed }" title="Promoções">
          <i data-lucide="ticket" class="flex-shrink-0"></i>
          <span class="nav-text" :hidden="isSidebarCollapsed">Promoções</span>
        </router-link>
        <router-link to="/painel/depoimentos" class="nav-link-disabled" :class="{ 'justify-center': isSidebarCollapsed }" title="Depoimentos">
          <i data-lucide="star" class="flex-shrink-0"></i>
          <span class="nav-text" :hidden="isSidebarCollapsed">Depoimentos</span>
        </router-link>
        <router-link to="/painel/agenda" class="nav-link-disabled" :class="{ 'justify-center': isSidebarCollapsed }" title="Agenda">
          <i data-lucide="calendar" class="flex-shrink-0"></i>
          <span class="nav-text" :hidden="isSidebarCollapsed">Agenda</span>
        </router-link>
      </nav>

      <!-- Link de Voltar -->
      <div class="p-4 border-t border-white/10 flex-shrink-0">
         <a href="/" class="nav-link" :class="{ 'justify-center': isSidebarCollapsed }" title="Voltar para o Site">
          <i data-lucide="arrow-left-circle" class="flex-shrink-0"></i>
          <span class="nav-text" :hidden="isSidebarCollapsed">Voltar para o Site</span>
        </a>
      </div>
    </aside>

    <!-- Conteúdo Principal -->
    <div class="flex-1 flex flex-col">
        <!-- Header -->
        <header class="h-16 bg-white shadow-md flex items-center justify-between px-6 flex-shrink-0 z-10">
            <div class="flex items-center gap-4">
                <!-- Botão de Minimizar (agora no header) -->
                <button @click="toggleSidebar" class="p-2 rounded-full text-stone-600 hover:bg-gray-100">
                  <i data-lucide="menu"></i>
                </button>
                <div class="text-lg font-semibold text-stone-700">
                    Painel
                </div>
            </div>
            <div class="relative">
                <button ref="profileButton" @click="toggleProfileMenu" class="w-10 h-10 bg-gray-300 rounded-full overflow-hidden">
                    <img src="../../public/profile-pic.png" alt="Foto do perfil" class="w-full h-full object-cover">
                </button>
                <!-- Dropdown Menu -->
                <transition name="fade">
                    <div ref="profileMenu" v-if="isProfileMenuOpen" class="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-xl z-20 py-1">
                        <router-link to="/painel/perfil" class="profile-dropdown-link">Editar Perfil</router-link>
                        <router-link to="/painel/configuracoes" class="profile-dropdown-link">Configurações</router-link>
                        <div class="border-t border-gray-100 my-1"></div>
                        <a @click="handleLogout" href="#" class="block px-4 py-2 text-sm text-red-600 hover:bg-gray-100">Sair</a>
                    </div>
                </transition>
            </div>
        </header>
        
        <!-- Área de Conteúdo da Página -->
        <main class="flex-1 p-6 md:p-10 overflow-y-auto">
            <router-view></router-view>
        </main>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';

const isSidebarCollapsed = ref(false);
const isProfileMenuOpen = ref(false);
const router = useRouter();

// Refs para os elementos do dropdown
const profileButton = ref(null);
const profileMenu = ref(null);

function toggleSidebar() {
  isSidebarCollapsed.value = !isSidebarCollapsed.value;
}

function toggleProfileMenu() {
  isProfileMenuOpen.value = !isProfileMenuOpen.value;
}

function handleLogout() {
  console.log('Usuário deslogado.');
  localStorage.removeItem('user-token');
  router.push('/login');
}

// Função para fechar o menu ao clicar fora
const closeProfileMenuOnClickOutside = (event) => {
  if (
    profileMenu.value &&
    !profileMenu.value.contains(event.target) &&
    profileButton.value &&
    !profileButton.value.contains(event.target)
  ) {
    isProfileMenuOpen.value = false;
  }
};

// Adiciona ou remove o event listener conforme o menu abre ou fecha
watch(isProfileMenuOpen, (isOpen) => {
  if (isOpen) {
    document.addEventListener('click', closeProfileMenuOnClickOutside);
  } else {
    document.removeEventListener('click', closeProfileMenuOnClickOutside);
  }
});

onMounted(() => {
    if (window.lucide) {
        window.lucide.createIcons();
    }
});

// Limpa o event listener quando o componente é destruído para evitar memory leaks
onUnmounted(() => {
    document.removeEventListener('click', closeProfileMenuOnClickOutside);
});
</script>

<style scoped>
.nav-link {
  @apply flex items-center p-3 rounded-lg text-emerald-100 hover:bg-white/10 transition-colors duration-200 gap-4;
}
.nav-link-disabled {
  @apply flex items-center p-3 rounded-lg text-emerald-100/50 cursor-not-allowed gap-4;
}
.router-link-exact-active {
  background-color: rgba(255, 255, 255, 0.1);
  color: white;
}
.nav-text {
  @apply whitespace-nowrap overflow-hidden;
}

/* Estilo para os links do dropdown de perfil */
.profile-dropdown-link {
  @apply block px-4 py-2 text-sm text-stone-700 hover:bg-gray-100;
}
/* Estilo para o link ATIVO no dropdown de perfil */
.profile-dropdown-link.router-link-exact-active {
  @apply bg-emerald-50 text-emerald-700 font-semibold;
}


/* Animação do Dropdown */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.2s, transform 0.2s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
