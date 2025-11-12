

<template>
  
  
   <v-container fluid>
        <v-card
      class="mx-auto my-6 pa-6"
      max-width="600"
      elevation="10"
      color="primary"
      dark
    >
      <v-row align="center" no-gutters>
        <v-col cols="3" class="text-center">
          <v-avatar size="80" color="white">
            <v-icon color="primary" size="48">mdi-account-circle</v-icon>
          </v-avatar>
        </v-col>

        <v-col cols="9">
          <v-card-title class="text-h6">
            👋 Bem-vindo(a), <strong>{{ user.name }}</strong>!
          </v-card-title>
          <v-card-subtitle>
            O seu cargo é <strong>{{ user.role }}</strong>.
          </v-card-subtitle>
          <v-card-text>
            Esperamos que tenha um excelente dia de trabalho e aproveite o painel para
            gerir o sistema com eficiência.
          </v-card-text>
        </v-col>
        

      </v-row>
    </v-card>
     
      

    <DashboardStats />
    <v-row>
      <v-col cols="12" md="6">
        <BarChart />
      </v-col>
      <v-col cols="12" md="6">
        <ScatterChart />
      </v-col>
    </v-row>
  </v-container>

   <div v-if="!user.name">
    <v-alert type="warning" class="ma-4">
      Nenhum usuário logado. Por favor, faça login novamente.
    </v-alert>
  </div>
  <div v-else>
    <!-- o restante da dashboard -->
  </div>
  
  </template>

<script setup>
import DashboardStats from "@/components/DashboardStats.vue";
import BarChart from "@/components/BarChart.vue";
import ScatterChart from "@/components/ScatterChart.vue";

import { ref, onMounted } from "vue";

// Dados do utilizador (podes substituir pelos dados da tua API)
// const user = ref({
//   name: "Tomasia Guambe",
//   role: "Administrador",
// });


// // onMounted(() => {
// //   {
// //   fetch("http://127.0.0.1:8000/api/dashboard-stats")
// //     .then(res => res.json())
// //     .then(data => this.stats = data)
// //     .catch(err => console.error("Error loading stats:", err))
// // }
// // })

const user = ref({ name: "", role: "" });

onMounted(() => {
  const storedUser = localStorage.getItem("user");
  if (storedUser) {
    user.value = JSON.parse(storedUser);
  } else {
    console.warn("Nenhum usuário encontrado no localStorage");
  }
});

</script>

