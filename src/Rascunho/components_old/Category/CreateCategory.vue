<template>
  <n-form @submit.prevent="handleSubmit">
    <div class="form-control">
      <n-form-item label="Nome da Categoria">
        <n-input placeholder="Digite o nome da categoria" v-model:value="categoryName" />
      </n-form-item>
    </div>

    <div class="form-control">
      <n-form-item label="Categoria Pai">
        <n-tree-select
          v-model:value="parentCategory"
          :options="parentOptions"
          key-field="key"
          placeholder="Selecione a categoria pai"
        />
      </n-form-item>
    </div>

    <n-button type="primary" size="large" block :loading="isLoading">
      Criar Categoria
    </n-button>
  </n-form>
</template>

<script>
import { ref } from 'vue'
export default {
  setup() {
    const categoryName = ref('')
    const parentCategory = ref(null)
    const parentOptions = ref([
      { label: 'Root', key: 0 },
      { label: 'Categoria A', key: 1 },
      { label: 'Categoria B', key: 2 },
    ])
    const isLoading = ref(false)

    function handleSubmit() {
      isLoading.value = true
      // Simula envio de formulário
      setTimeout(() => {
        alert(`Categoria criada: ${categoryName.value}`)
        isLoading.value = false
      }, 1000)
    }

    return { categoryName, parentCategory, parentOptions, isLoading, handleSubmit }
  },
}
</script>
