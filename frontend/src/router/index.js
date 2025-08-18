import { createRouter, createWebHistory } from 'vue-router';

// Layouts
import PublicLayout from '../layouts/PublicLayout.vue';
import PainelLayout from '../layouts/PainelLayout.vue';

// Views
import Home from '../views/Home.vue';
import Login from '../views/Login.vue';
import ForgotPassword from '../views/ForgotPassword.vue';
import Painel from '../views/Painel.vue';
import PainelPromocoes from '../views/PainelPromocoes.vue';
import PainelConfiguracoes from '../views/PainelConfiguracoes.vue';
import UnderConstruction from '../views/UnderConstruction.vue'; // 1. Importa a nova página

const routes = [
  { path: '/login', name: 'Login', component: Login },
  { path: '/forgot-password', name: 'ForgotPassword', component: ForgotPassword },
  
  {
    path: '/',
    component: PublicLayout,
    children: [
      { path: '', name: 'Home', component: Home }
    ]
  },

  {
    path: '/painel',
    component: PainelLayout,
    meta: { requiresAuth: true },
    children: [
      { path: '', name: 'Painel', component: Painel },
      { path: 'promocoes', name: 'PainelPromocoes', component: PainelPromocoes },
      { path: 'configuracoes', name: 'PainelConfiguracoes', component: PainelConfiguracoes },
      // 2. Rotas que usarão a página "Em Construção"
      { path: 'depoimentos', name: 'PainelDepoimentos', component: UnderConstruction },
      { path: 'agenda', name: 'PainelAgenda', component: UnderConstruction },
      { path: 'perfil', name: 'PainelPerfil', component: UnderConstruction },
    ]
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    return { top: 0 }
  },
});

router.beforeEach((to, from, next) => {
  const isAuthenticated = !!localStorage.getItem('user-token');
  if (to.meta.requiresAuth && !isAuthenticated) {
    next({ name: 'Login' });
  } else {
    next();
  }
});

export default router;
