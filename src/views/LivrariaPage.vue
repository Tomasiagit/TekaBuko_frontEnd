
<template>
  <v-container fluid>
    <!-- Título da página -->
    <v-row>
      <v-col cols="12" class="text-center mb-6">
        <h2 class="font-weight-bold">📚 Catálogo de Livros</h2>
        <p>Escolha e compre o seu livro preferido</p>
      </v-col>
    </v-row>

    <!-- Grid de livros -->
    <v-row>
      <v-col
        v-for="livro in livros"
        :key="livro.id"
        cols="12"
        sm="6"
        md="4"
        lg="3"
      >
        <v-card class="hover:shadow-lg transition-all duration-300">
          <v-img
            :src="livro.imagem || '/default-book.jpg'"
            height="200px"
            cover
          ></v-img>

          <v-card-title class="text-truncate">
            {{ livro.titulo }}
          </v-card-title>

          <v-card-subtitle>
            Autor: {{ livro.autor }}
          </v-card-subtitle>

          <v-card-text>
            <div class="text-h6 font-weight-bold text-green-darken-2">
              {{ formatarPreco(livro.preco) }}
            </div>
            <div class="text-caption text-grey">
              {{ livro.descricao?.substring(0, 60) }}...
            </div>
          </v-card-text>

          <v-card-actions>
            <v-btn
              color="primary"
              variant="flat"
              @click="comprarLivro(livro)"
            >
              Comprar
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <!-- Loading -->
    <v-row v-if="loading">
      <v-col cols="12" class="text-center my-6">
        <v-progress-circular indeterminate color="primary" size="48" />
        <p>Carregando livros...</p>
      </v-col>
    </v-row>

    <!-- Sem livros -->
    <v-row v-if="!loading && livros.length === 0">
      <v-col cols="12" class="text-center">
        <v-icon size="64" color="grey-lighten-1">mdi-book-off</v-icon>
        <p class="mt-2">Nenhum livro disponível no momento.</p>
      </v-col>
    </v-row>
  </v-container>
</template>

---

<script setup>
import { ref, onMounted } from "vue";
import api from "@/config/api"; // Usa o teu Axios configurado

const livros = ref([]);
const loading = ref(true);

const fetchLivros = async () => {
  try {
    const token = localStorage.getItem("token");
    const response = await api.get("/livros", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    livros.value = response.data.livros || [];
  } catch (error) {
    console.error("Erro ao carregar livros:", error);
  } finally {
    loading.value = false;
  }
};

const comprarLivro = (livro) => {
  alert(`Você escolheu comprar: ${livro.titulo}`);
  // Aqui podes redirecionar para uma rota de pagamento:
  // router.push(`/checkout/${livro.id}`)
};

const formatarPreco = (valor) => {
  return new Intl.NumberFormat("pt-MZ", {
    style: "currency",
    currency: "MZN",
  }).format(valor);
};

onMounted(() => {
  fetchLivros();
});
</script>

---

<style scoped>
.hover\:shadow-lg:hover {
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}
.transition-all {
  transition: all 0.3s ease-in-out;
}
</style>
