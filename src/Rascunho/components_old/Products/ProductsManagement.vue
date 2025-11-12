<!-- <script setup lang='ts'>
import { NButton, NIcon, NSpace, NSwitch, NText } from 'naive-ui/es/components'
import type { DataTableColumns, DataTableRowKey } from 'naive-ui/es/components'

import {
  Delete20Regular as DeleteIcon,
  Add24Filled as PlusIcon,
} from '@vicons/fluent'
import { useMessage } from 'naive-ui'
import type { RowData } from 'naive-ui/es/data-table/src/interface'
import { ProductStatus } from '~/models/Product'

const { t } = useI18n()
const store = useProductStore()
const message = useMessage()
const router = useRouter()
const { renderDeleteActionButton } = useRender()
const { options } = useOptions()

const { renderPrice, renderRate, renderTag, renderProductImage } = useRender()

onMounted(getItems)

const columns: DataTableColumns<RowData> = [
  {
    type: 'selection',
    fixed: 'left',
  },
  {
    title: t('products.name'),
    key: 'name',
    render: (row) => renderProductImage(row.image, row.name),
  },
  {
    title: t('products.category'),
    key: 'category',
    render(row) {
      return h(
        NText,
        {},
        {
          default: () => row.category.name,
        },
      )
    },
  },
  {
    title: t('products.rate'),
    key: 'rate',
    render: (row) => renderRate(row.rate),
  },
  {
    title: t('common.price'),
    key: 'price',
    render: (row) => renderPrice(row.price, t('currencySign')),
  },
  {
    title: t('common.status'),
    key: 'status',
    render: (row) =>
      renderTag(
        row.status,
        getStatusColor(row.status),
        ProductStatus,
        'ProductStatus',
      ),
  },
  {
    title: t('products.stoke'),
    key: 'stock',
    render: (row) => h(NSwitch, { value: row.stock, size: 'small' }, {}),
  },
  {
    title: t('common.actions'),
    key: 'actions',
    width: 110,
    render: (row) => [
      renderDeleteActionButton(t('common.deleteConfirm'), () =>
        handleDeleteItem(row),
      ),
    ],
  },
]
function getStatusColor(status: ProductStatus) {
  switch (status) {
    case ProductStatus.Draft:
      return 'info'
    case ProductStatus.Active:
      return 'success'
    case ProductStatus.NotActive:
      return 'warning'
  }
}

async function handleDeleteItem(row: RowData) {
  await store.deleteProduct(row.id)
  message.success('Product was deleted!')
}

function rowKey(row: RowData) {
  return row.id
}
function getItems() {
  store.getProducts(options.value)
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

let searchTimerId: any = null
function searchInListDebounced(value: string) {
  clearTimeout(searchTimerId)
  options.value.query = value
  searchTimerId = setTimeout(() => {
    getItems()
  }, 500) /* 500ms throttle */
}

const checkedRows = ref<DataTableRowKey[]>([])
function handleCheck(checkedRowKeys: DataTableRowKey[]) {
  checkedRows.value = checkedRowKeys
}
</script>

<template>
  <n-layout>
    <n-layout-content>
      <div class="px-3">
        <NSpace justify="space-between" class="mb-3">
          <SearchInput v-model="options.query" @search="getItems" />
          <div>
            <n-tooltip v-if="checkedRows.length" trigger="hover">
              <template #trigger>
                <NButton mx-2 quaternary circle>
                  <template #icon>
                    <NIcon>
                      <DeleteIcon />
                    </NIcon>
                  </template>
                </NButton>
              </template>
              <span>{{ t('common.delete') }}</span>
            </n-tooltip>
            <NButton type="primary" @click="router.push('/Products/Create')">
              <template #icon>
                <NIcon>
                  <PlusIcon />
                </NIcon>
              </template>
              {{ t('common.new') }}
            </NButton>
          </div>
        </NSpace>
        <SkeletonTable v-if="store.isLoading" :columns="columns" />
        <n-data-table v-else remote :columns="columns" :data="store.products" :pagination="options" selectable
          :row-key="rowKey" :scroll-x="1000" @update:sorter="handleSorterChange" @update:filters="handleFiltersChange"
          @update:checked-row-keys="handleCheck" @update:page="handlePageChange" />
      </div>
    </n-layout-content>
  </n-layout>
</template>

<style scoped lang='scss'></style> -->

<!-- <script setup lang="ts">
import axios from 'axios'
//import { ref, onMounted } from 'vue'
import { NButton, NDataTable, NIcon, useMessage } from 'naive-ui'
import { Add20Regular as PlusIcon, Edit32Regular as EditIcon } from '@vicons/fluent'
import categoryService from '~/services/category.service'
import { update } from 'lodash'
import { el } from '@faker-js/faker'

const message = useMessage()

// base URL da tua API Laravel
const baseURL = 'http://localhost:8000/api/livros'

// estado local do componente
const livros= ref<any[]>([])
const isLoading = ref(false)
const showAddDialog = ref(false)

// dados do formulário de criação
const newCategory = ref({
  title: '',
  description: '',
  price: 0,
  categoria: '',
  author: '',
  file: null,
  cover: null,
  created_at: '',
  updated_at: '',
})

// colunas da tabela
const columns = [
  {
    title: 'title',
    key: 'titulo',
  },
   {
    title: 'category',
    key: 'categoria'
  },
   {
    title: 'author',
    key: 'author'
  },
   {
    title: 'preço',
    key: 'preço',
  },
  //  {
  //   title: 'title',
  //   key: 'titulo',
  // },
  {
    title: 'Ações',
    key: 'actions',
    width: 100,
    render(row: any) {
      return h(NButton, {
        quaternary: true,
        type: 'error',
        size: 'small',
        onClick: () => deletelivro(row.id)
      }, { default: () => 'Apagar' })
    },
  },
]

// carregar categorias
async function getbooks() {
  isLoading.value = true
  try {
    const res = await axios.get(baseURL)
    // ajusta de acordo com o formato retornado
    livros.value = res.data.data || res.data || []
  } catch (error) {
    console.error(error)
    message.error('Erro ao carregar livros')
  } finally {
    isLoading.value = false
  }
}

// criar nova categoria
async function create() {
  if (!newCategory.value.title){
    message.warning('Informe o titulo do livro')
   
  }else if (!newCategory.value.author) {
    message.warning('Informe o autor do livro')}
    else if (!newCategory.value.categoria) {
      message.warning('Informe a categoria do livro')}
      else if (!newCategory.value.price) {
        message.warning('Informe o preço do livro')}  
        else if (!newCategory.value.file) {
          message.warning('Carregue o livro')}
          else (newCategory.value.cover){
            message.warning('Carregue a capa do livro')
          
          }
           
  try {
    const res = await axios.post(baseURL, newCategory.value)
    livros.value.push(res.data)
    message.success('Livro criada com sucesso!')
    showAddDialog.value = false
    newCategory.value.name = ''
  } catch (error) {
    console.error(error)
    message.error('Erro ao criar Livro')
  }
}

// deletar categoria
async function deletelivro(id: number) {
  if (!confirm('Tem certeza que deseja apagar?')) return
  try {
    await axios.delete(`${baseURL}/${id}`)
    livros.value = livros.value.filter((c: { id: number }) => c.id !== id)
    message.success('Livro Removido com sucesso')
  } catch (error) {
    console.error(error)
    message.error('Erro ao apagar Registo')
  }
}

onMounted(() => {
  getbooks()
})
</script>

<template>
  <n-layout>
    <n-layout-content>
      <div class="px-3">
        <NSpace justify="space-between" class="mb-3">
          <SearchInput v-model="options.query" @search="getItems" />
          <div>
            <n-tooltip v-if="checkedRows.length" trigger="hover">
              <template #trigger>
                <NButton mx-2 quaternary circle>
                  <template #icon>
                    <NIcon>
                      <DeleteIcon />
                    </NIcon>
                  </template>
                </NButton>
              </template>
              <span>{{ t('common.delete') }}</span>
            </n-tooltip>
            <NButton type="primary" @click="router.push('/Products/Create')">
              <template #icon>
                <NIcon>
                  <PlusIcon />
                </NIcon>
              </template>
              {{ t('common.new') }}
            </NButton>
          </div>
        </NSpace>
        <SkeletonTable v-if="store.isLoading" :columns="columns" />
        <n-data-table v-else remote :columns="columns" :data="store.products" :pagination="options" selectable
          :row-key="rowKey" :scroll-x="1000" @update:sorter="handleSorterChange" @update:filters="handleFiltersChange"
          @update:checked-row-keys="handleCheck" @update:page="handlePageChange" />
      </div>
    </n-layout-content>
  </n-layout>
</template>

<style scoped lang='scss'></style>  -->

<script setup lang="ts">
//import { ref, onMounted, h } from 'vue'
import axios from 'axios'
import {
  NButton,
  NIcon,
  NSpace,
 // NTooltip,
  NSwitch,
  NText,
  useMessage,
} from 'naive-ui'
import { DataTableColumns, DataTableRowKey } from 'naive-ui'
import {
  Delete20Regular as DeleteIcon,
  Add24Filled as PlusIcon,
} from '@vicons/fluent'
import { useRouter } from 'vue-router'

const message = useMessage()
const router = useRouter()

// ✅ URL base da tua API Laravel
const API_URL = 'http://localhost:8000/api/livros'

// 🔹 Estado local
const livros = ref<any[]>([])
const isLoading = ref(false)
const checkedRows = ref<DataTableRowKey[]>([])
const options = ref({
  page: 1,
  pageSize: 10,
  query: '',
})

// 🔹 Carrega livros da API
async function getItems() {
  try {
    isLoading.value = true
    const { data } = await axios.get(`${API_URL}?page=${options.value.page}`)
    livros.value = data.data || data // dependendo do formato da tua resposta
  } catch (error) {
    console.error(error)
    message.error('Erro ao carregar livros')
  } finally {
    isLoading.value = false
  }
}

// 🔹 Apaga um livro
async function handleDeleteItem(row: any) {
  if (!confirm('Tens certeza que queres apagar este livro?')) return

  try {
    await axios.delete(`${API_URL}/${row.id}`)
    message.success('Livro apagado com sucesso!')
    getItems()
  } catch (error) {
    console.error(error)
    message.error('Erro ao apagar livro')
  }
}

// 🔹 Ir para página de criação
function createBook() {
  router.push('/products/create')
}

// 🔹 Configuração das colunas
const columns: DataTableColumns<any> = [
  { type: 'selection', fixed: 'left' },
  {
    title: 'Título',
    key: 'name',
    render: (row) =>
      h(NText, {}, { default: () => row.title || '—' }),
  },
  {
    title: 'Categoria',
    key: 'categoria',
    render: (row) =>
      h(NText, {}, { default: () => row.category || '—' }),
  },
  {
    title: 'Author',
    key: 'author',
    render: (row) =>
      h(NText, {}, { default: () => row.author || '—' }),
    
   // render: (row) => h(NText, { value: row.author || '—' }),
  },
  {
    title: 'Price',
    key: 'price',
    render: (row) =>
      h(NText, {}, { default: () => row.price || '—' }),
    
   // render: (row) => h(NText, { value: row.author || '—' }),
  },
  {
    title: 'Created At',
    key: 'created_at',
    render: (row) =>
      h(NText, {}, { default: () => row.created_at || '—' }),
    
   // render: (row) => h(NText, { value: row.author || '—' }),
  },
  {
    title: 'Ações',
    key: 'actions',
    width: 100,
    render: (row) => [
      h(
        NButton,
        {
          quaternary: true,
          circle: true,
          onClick: () => handleDeleteItem(row),
        },
        {
          icon: () => h(NIcon, null, { default: () => h(DeleteIcon) }),
        },
      ),
    ],
  },
]

// 🔹 Paginação
function handlePageChange(page: number) {
  options.value.page = page
  getItems()
}

// 🔹 Pesquisar (opcional)
let searchTimerId: any = null
function searchInListDebounced(value: string) {
  clearTimeout(searchTimerId)
  options.value.query = value
  searchTimerId = setTimeout(() => {
    getItems()
  }, 500)
}

// 🔹 Seleção de linhas
function handleCheck(checkedRowKeys: DataTableRowKey[]) {
  checkedRows.value = checkedRowKeys
}

// 🔹 Inicializa dados ao montar
onMounted(() => {
  getItems()
})
</script>

<template>
  <n-layout>
    <n-layout-content>
      <div class="px-3">
        <NSpace justify="space-between" class="mb-3">
          <!-- Input de pesquisa -->
          <input
            v-model="options.query"
            class="border p-2 rounded"
            placeholder="Pesquisar livro..."
            @input="searchInListDebounced(($event.target as HTMLInputElement)?.value || '')"
          />
          <div>
            <NButton type="primary" @click="createBook">
              <template #icon>
                <NIcon>
                  <PlusIcon />
                </NIcon>
              </template>
              Novo Livro
            </NButton>
          </div>
        </NSpace>

        <!-- Tabela -->
        <n-data-table
          v-if="!isLoading"
          remote
          :columns="columns"
          :data="livros"
          :pagination="options"
          selectable
          :row-key="(row: { id: any }) => row.id"
          :scroll-x="1000"
          @update:page="handlePageChange"
          @update:checked-row-keys="handleCheck"
        />
        <div v-else class="text-center p-5">A carregar...</div>
      </div>
    </n-layout-content>
  </n-layout>
</template>

<style scoped lang="scss">
.px-3 {
  padding: 1rem;
}
</style>



