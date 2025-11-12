
<script setup>
  import { ref } from 'vue'
  import { useRouter } from 'vue-router'
  import logo from '@/assets/icons/logo.svg'
  import '@mdi/font/css/materialdesignicons.css'
  import FooterView from '@/components/FooterView.vue'
  import api from '@/config/api';
  
  const drawer = ref(true)
  const mini = ref(false)
  const router = useRouter()
  

const user = ref(JSON.parse(localStorage.getItem('user') || 'null'))
const isLoggedIn = ref(!!localStorage.getItem('token') && !!user.value)

  const handleAuthAction = () => {
  if (isLoggedIn.value) {
    logout().then(() => {
      router.push('/login') // redireciona para login
    })
  } else {
    router.push('/login') // se não estiver logado, vai para login
  }
}
  
 
  const logout = async () => {
  try {
    await api.post("logout"); 
    
  } catch (err) {
    console.error("Erro ao fazer logout:", err);
  } finally {
  
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    router.push("login");
  }
};
   
  
  </script>


<template>
  <v-app>
    <v-app-bar app color="drawer">
      <!-- Ícone do menu (hamburger) preto -->
     <v-app-bar-nav-icon 
  icon="mdi-menu" dart
  @click="drawer = !drawer" class="menu-icon"/>

      <v-app-bar-title>
      <img :src="logo" alt="Logo" class="logo" width="100px" height="80px" />
      </v-app-bar-title>
      <v-spacer />
    <!-- languages-->
        <v-menu>
        <template #activator="{ props }">
          <v-btn icon v-bind="props">
            <v-icon color="black">mdi-translate</v-icon>
          </v-btn>
        </template>

        <v-list>
          <v-list-item @click="setLanguage('en')">
            <v-list-item-title>English</v-list-item-title>
          </v-list-item>
          <v-list-item @click="setLanguage('pt')">
            <v-list-item-title>Português</v-list-item-title>
          </v-list-item>
        </v-list>
      </v-menu>
      <!-- Menu de usuário -->
   
      <!-- Menu de usuário -->
      <v-menu>
        <template #activator="{ props }">
          <v-btn icon v-bind="props">
            <v-avatar size="32">
              <!-- Ícone de perfil preto -->
              <v-icon color="black">mdi-account</v-icon>
            </v-avatar>
          </v-btn>
        </template>

        <v-list>
    <v-list-item v-if="user">
      <v-list-item-title>{{ user.name }}</v-list-item-title>
    </v-list-item>

    <v-divider v-if="user" />

    <v-list-item @click="handleAuthAction">
      <v-list-item-title>{{ isLoggedIn ? 'Logout' : 'Login' }}</v-list-item-title>
    </v-list-item>
  </v-list>
      </v-menu>
    </v-app-bar>

    <v-navigation-drawer
      app
      v-model="drawer"
      :rail="mini"
      permanent
      color="drawer"
      dark
    >
      <v-list>
        <v-divider />
        <v-list-item to="/home" prepend-icon="mdi-home" title="Home" />
        <v-list-item to="/pagamentos" prepend-icon="mdi-cash-multiple" title="Pagamentos" />
        <v-list-item to="/livros" prepend-icon="mdi-book" title="Livros" />
        <v-list-item to="/pacotes" prepend-icon="mdi-package-variant" title="Pacotes" />
        <v-list-item to="/utilizadores" prepend-icon="mdi-account" title="Utilizadores" />
      </v-list>
    </v-navigation-drawer>

    <v-main>
      <v-container fluid>
        <router-view />
      </v-container>
    </v-main>

    
      <FooterView />
   
  </v-app>
</template>


  
  
  <style scoped>
.v-list-item:hover {
  background-color: #fb8a0055 !important; /* custom hover color */
  color: white !important; /* text/icon color on hover */
}

.v-list-item:hover .v-icon {
  color: white !important;
}

.menu-icon .v-icon {
  color: black !important;
}
</style>
  