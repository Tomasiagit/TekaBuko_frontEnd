<!-- <script setup lang='ts'>
import {
  Edit32Regular as EditIcon,
  Add20Regular as PlusIcon,
} from '@vicons/fluent'
import { useMessage } from 'naive-ui'
import { type DataTableColumns, NButton, NIcon } from 'naive-ui/es/components'
import type { RowData } from 'naive-ui/es/data-table/src/interface'
// import { storeToRefs } from 'pinia'

const { renderDeleteActionButton, renderActionButton } = useRender()
const layout = useLayoutStore()
//const { dialogPlacement } = storeToRefs(layout)
const { t } = useI18n()
const collapsed = ref(useWindowSize().width.value < 600)
const store = useCategoryStore()
const message = useMessage()

onMounted(getItems)

const columns: DataTableColumns<RowData> = [
  {
    title: t('category.name'),
    key: 'name',
    fixed: 'left',
  },
  // {
  //   title: t('category.productsCount'),
  //   key: 'productsCount',
  // },
  {
    title: t('common.actions'),
    key: 'actions',
    width: 60,
    render: (row) => [
      renderActionButton(EditIcon, () => {}),
      renderDeleteActionButton(t('common.deleteConfirm'), () =>
        handleDeleteItem(row),
      ),
    ],
  },
]
const { options } = useOptions()
const showAddDialog = ref(false)

function handleDeleteItem(row: RowData) {
  store.deleteCategory(row.id)
  useNotifyStore().success(t('common.deletedMessage'))
}

function rowKey(row: RowData) {
  return row.id
}
function getItems() {
  store.getCategories(options.value)
}

function handlePageChange(page: number) {
  options.value.page = page
  getItems()
}

function handleSorterChange() {
  getItems()
}

function handleFiltersChange() {
  getItems()
}

function createCategory() {
  showAddDialog.value = true
}
</script>

<template>
  <n-layout has-sider sider-placement="right">
    <n-layout-content>
      <div class="px-3">
        <n-space justify="space-between" class="mb-3">
          <SearchInput v-model="options.query" @search="getItems" />
          <NButton type="primary" @click="createCategory">
            <template #icon>
              <NIcon>
                <PlusIcon />
              </NIcon>
            </template>
            {{ t('common.new') }}
          </NButton>
        </n-space>
        <SkeletonTable v-if="store.isLoading" :columns="columns" />
        <n-data-table v-else remote :columns="columns" :data="store.categories"
          :pagination="options" :scroll-x="1000" :row-key="rowKey" @update:sorter="handleSorterChange"
          @update:filters="handleFiltersChange" @update:page="handlePageChange" />
      </div>
    </n-layout-content>
    <n-layout-sider bordered collapse-mode="width" :collapsed-width="0" :width="300" :collapsed="collapsed"
      @collapse="collapsed = true" @expand="collapsed = false">
      <CategoryStatics />
    </n-layout-sider>

    <n-drawer v-model:show="showAddDialog" :width="380" :placement="dialogPlacement">
      <n-drawer-content class="rtl" closable :title="t('categories.create.title')">
        <CreateCategory @close="showAddDialog = false" />
      </n-drawer-content>
    </n-drawer>
  </n-layout>
</template>

<style scoped lang='scss'>
</style> -->


<script setup lang="ts">
import axios from 'axios'
//import { ref, onMounted } from 'vue'
import { NButton, NDataTable, NIcon, useMessage } from 'naive-ui'
import { Add20Regular as PlusIcon, Edit32Regular as EditIcon } from '@vicons/fluent'

const message = useMessage()

// base URL da tua API Laravel
const baseURL = 'http://localhost:8000/api/categorias'

// estado local do componente
const categories = ref<any[]>([])
const isLoading = ref(false)
const showAddDialog = ref(false)

// dados do formulário de criação
const newCategory = ref({
  name: '',
})

// colunas da tabela
const columns = [
  {
    title: 'Nome',
    key: 'name',
  },
  {
    title: 'Ações',
    key: 'actions',
    width: 100,
    render(row: any) {
      return h(NButton, {
        quaternary: true,
        type: 'error',
        size: 'small',
        onClick: () => deleteCategory(row.id)
      }, { default: () => 'Apagar' })
    },
  },
]

// carregar categorias
async function getCategories() {
  isLoading.value = true
  try {
    const res = await axios.get(baseURL)
    // ajusta de acordo com o formato retornado
    categories.value = res.data.data || res.data || []
  } catch (error) {
    console.error(error)
    message.error('Erro ao carregar categorias')
  } finally {
    isLoading.value = false
  }
}

// criar nova categoria
async function createCategory() {
  if (!newCategory.value.name) {
    message.warning('Informe o nome da categoria')
    return
  }

  try {
    const res = await axios.post(baseURL, newCategory.value)
    categories.value.push(res.data)
    message.success('Categoria criada com sucesso!')
    showAddDialog.value = false
    newCategory.value.name = ''
  } catch (error) {
    console.error(error)
    message.error('Erro ao criar categoria')
  }
}

// deletar categoria
async function deleteCategory(id: number) {
  if (!confirm('Tem certeza que deseja apagar?')) return
  try {
    await axios.delete(`${baseURL}/${id}`)
    categories.value = categories.value.filter((c: { id: number }) => c.id !== id)
    message.success('Categoria apagada')
  } catch (error) {
    console.error(error)
    message.error('Erro ao apagar categoria')
  }
}

onMounted(() => {
  getCategories()
})
</script>

<template>
  <div class="p-4">
    <div class="flex justify-between mb-3">
      <h2 class="text-lg font-semibold">Categorias</h2>
      <NButton type="primary" @click="showAddDialog = true">
        <template #icon>
          <NIcon><PlusIcon /></NIcon>
        </template>
        Nova Categoria
      </NButton>
    </div>

    <n-data-table
      :loading="isLoading"
      :columns="columns"
      :data="categories"
      :scroll-x="800"
    />

    <!-- Drawer simples para criar nova categoria -->
    <n-drawer v-model:show="showAddDialog" width="350">
      <n-drawer-content title="Nova Categoria">
        <n-input
          v-model:value="newCategory.name"
          placeholder="Nome da categoria"
          class="mb-3"
        />
        <n-button type="primary" block @click="createCategory">Salvar</n-button>
      </n-drawer-content>
    </n-drawer>
  </div>
</template>
