<!-- <script setup lang='ts'>
import { Add24Filled as PlusIcon } from '@vicons/fluent'
import type { TreeSelectOption } from 'naive-ui/es/tree-select/src/interface'
import type { UploadFileInfo } from 'naive-ui/es/upload'
import { storeToRefs } from 'pinia'
import type { Brand } from '~/models/Brand'
import type { Category } from '~/models/Category'
import type { ProductCreateModel } from '~/models/Product'

const { t } = useI18n()
const previewImageUrl = ref('')
const showModal = ref(false)
const showModalRef = ref(false)
const previewImageUrlRef = ref('')
const productItem = ref<ProductCreateModel>({} as ProductCreateModel)
const categoryStore = useCategoryStore()
const brandStore = useBrandStore()
const { categories } = storeToRefs(categoryStore)
const { brands } = storeToRefs(brandStore)
const categoryOptions = ref<any[]>([])
const brandOptions = ref<any[]>([])

onMounted(async () => {
  await categoryStore.getCategories()
  await brandStore.getBrands()
  categoryOptions.value = categories.value.map(mapCategoryToOptions)
  brandOptions.value = brands.value.map(mapBrandToOptions)
})

function mapCategoryToOptions(item: Category): TreeSelectOption {
  return {
    key: item.id,
    label: item.name,
    children: item.children?.map(mapCategoryToOptions),
  }
}

function mapBrandToOptions(item: Brand) {
  return {
    value: item.id,
    label: item.name,
  }
}

function handlePreview(file: UploadFileInfo) {
  const { url } = file
  previewImageUrlRef.value = url as string
  showModalRef.value = true
}

function parseCurrency(input: string) {
  const nums = input.replace(/(,|\$|¥|₺|€|ریال|\s)/g, '').trim()
  if (/^\d+(\.(\d+)?)?$/.test(nums)) return Number(nums)
  return nums === '' ? null : Number.NaN
}

function formatCurrency(value: number | null) {
  if (value === null) return ''
  return value.toLocaleString(t('common.locale'), {
    style: 'currency',
    currency: t('common.currency'),
  })
}
</script>

<template>
  <n-form>
    <n-flex>
      <div class="w-full lg:w-3/4">
        <Card size="small" :title="t('products.create.productInformation')" class="mb-3">
          <n-form-item path="name" :label="t('products.create.name')">
            <n-input :placeholder="t('products.create.name')" label="Name" size="large" />
          </n-form-item>
          <n-space justify="start">
            <n-form-item path="name" :label="t('products.create.sku')">
              <n-input :placeholder="t('products.create.sku')" :label="t('products.create.sku')" size="large" />
            </n-form-item>

            <n-form-item path="name" :label="t('products.create.barcode')">
              <n-input :placeholder="t('products.create.barcode')" :label="t('products.create.barcode')" size="large" />
            </n-form-item>
          </n-space>

          <div path="description">
            <Editor v-model="productItem.description" :placeholder="t('products.create.productInformation')" />
          </div>
        </Card>
        <Card size="small" :title="t('products.create.media')">
          <div class="form-control">
            <n-form-item class="mb-5" path="image" :label="t('brands.create.image')">
              <n-upload list-type="image-card" accept="image/png, image/jpeg" :max="20" @preview="handlePreview" />
              <n-modal v-model:show="showModal" preset="card" style="width: 600px"
                :title="t('products.create.imageName')">
                <img :src="previewImageUrl" style="width: 100%">
              </n-modal>
            </n-form-item>
          </div>
        </Card>
      </div>

      <div class="w-full lg:flex-1">
        <Card size="small" :title="t('products.create.pricing')" class="mb-2">
          <n-space vertical>
            <n-form-item path="price" :label="t('products.create.price')">
              <n-input-number :placeholder="t('products.create.price')" class="flex-1" :default-value="0"
                v-model="productItem.price" :parse="parseCurrency" :show-button="false" :format="formatCurrency" />
            </n-form-item>
            <n-form-item path="name" :label="t('products.create.discountedPrice')">
              <n-input-number :placeholder="t('products.create.discountedPrice')" class="flex-1" :default-value="0"
                v-model="productItem.discountedPrice" :show-button="false" :parse="parseCurrency" :format="formatCurrency" />
            </n-form-item>
            <hr>
            <n-space p-1 justify="space-between">
              {{ t('products.create.inStock') }}
              <n-switch />
            </n-space>
          </n-space>
        </Card>

        <Card size="small" :title="t('products.create.category')">
          <n-space vertical>
            <n-form-item path="category" :label="t('products.create.category')">
              <n-tree-select v-model="productItem.categoryId" key-field="key" :options="categoryOptions"
                :placeholder="t('products.create.category')" />
            </n-form-item>
            <n-form-item path="brand" :label="t('products.create.brand')">
              <n-select v-model="productItem.brandId" :options="brandOptions"
                :placeholder="t('products.create.brand')" />
            </n-form-item>
            <n-form-item path="keywords" :label="t('products.create.keywords')">
              <n-dynamic-tags v-model:value="productItem.tags" :max="10">
                <template #trigger="{ activate, disabled }">
                  <n-button size="small" type="primary" dashed :disabled="disabled" @click="activate()">
                    <template #icon>
                      <n-icon>
                        <PlusIcon />
                      </n-icon>
                    </template>
                    {{ t('products.create.newKeyword') }}
                  </n-button>
                </template>
              </n-dynamic-tags>
            </n-form-item>
          </n-space>
        </Card>
      </div>
    </n-flex>
  </n-form>
</template>

<style lang='scss'>
.n-card>.n-card-header .n-card-header__main {
  font-weight: bold;
}
</style> -->


<script setup lang="ts">
//import { ref, onMounted } from 'vue'
import axios from 'axios'
import { useMessage, NIcon } from 'naive-ui'
import { Add24Filled as PlusIcon } from '@vicons/fluent'

const message = useMessage()

// URL base da tua API Laravel
const API_URL = 'http://localhost:8000/api/livros'

// Estado do formulário
const livro = ref({
  title: '',
  author: '',
  category:'',
  price: 0,
  description: '',
  file: null,
  cover: null,
})

// Opções de categorias
const categorias = ref<{ value: number; label: string }[]>([])

// Uploads
const fileList = ref([])
const coverList = ref([])

// Buscar categorias da API Laravel
async function getCategorias() {
  try {
    const { data } = await axios.get('http://localhost:8000/api/categorias')
    categorias.value = data.map((cat: any) => ({
      value: cat.name,
      label: cat.name,
    }))
  } catch (e) {
    console.error(e)
    message.error('Erro ao carregar categorias')
  }
}

// Função para enviar o formulário
async function submitForm() {
  try {
    const formData = new FormData()
    formData.append('title', livro.value.title)
    formData.append('author', livro.value.author)
    formData.append('category', livro.value.category)
    formData.append('price', livro.value.price)
    formData.append('description', livro.value.description)

    if (livro.value.file) formData.append('file', livro.value.file)
    if (livro.value.cover) formData.append('cover', livro.value.cover)

    await axios.post(API_URL, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })

    message.success('Livro criado com sucesso!')
    resetForm()
  } catch (error) {
    console.error(error)
    message.error('Erro ao criar livro')
  }
}

// Função para resetar o formulário
function resetForm() {
  livro.value = {
    title: '',
    author: '',
    category: '',
    price: 0,
    description: '',
    file: null,
    cover: null,
  }
  fileList.value = []
  coverList.value = []
}

// Ao selecionar ficheiro PDF
function handleFileChange({ file }: any) {
  livro.value.file = file.file
}

// Ao selecionar capa
function handleCoverChange({ file }: any) {
  livro.value.cover = file.file
}

onMounted(() => {
  getCategorias()
})
</script>

<template>
  <n-form label-placement="top" class="p-4">
    <Card size="small" title="Informações do Livro" class="mb-4">
      <n-form-item label="Título do Livro" path="titulo">
        <n-input v-model:value="livro.title" placeholder="Digite o título" />
      </n-form-item>

      <n-form-item label="Autor" path="autor">
        <n-input v-model:value="livro.author" placeholder="Digite o autor" />
      </n-form-item>

      <n-form-item label="Categoria" path="categoria_id">
        <n-select
          v-model:value="livro.category"
          :options="categorias"
          placeholder="Selecione a categoria"
        />
      </n-form-item>

      <n-form-item label="Preço" path="preco">
        <n-input-number v-model:value="livro.price" :min="0" :precision="2" placeholder="Preço do livro" />
      </n-form-item>

      <n-form-item label="Descrição" path="descricao">
        <n-input
          v-model:value="livro.description"
          type="textarea"
          placeholder="Escreva a descrição do livro"
          rows="5"
        />
      </n-form-item>
    </Card>

    <!-- 📘 Card para Capa do Livro -->
<Card size="small" title="Capa do Livro" class="mb-4">
  <n-form-item label="Capa do Livro" path="cover">
    <n-upload
      accept="image/*"
      list-type="image-card"
      v-model:file-list="coverList"
      :max="1"
      @change="handleCoverChange"
    />
  </n-form-item>
</Card>

<!-- 📄 Card para Ficheiro PDF -->
<Card size="small" title="Ficheiro do Livro (PDF)" class="mb-4">
  <n-form-item label="Ficheiro do Livro (PDF)" path="file">
    <n-upload
      accept="application/pdf"
      list-type="image-card"
      :max="1"
      v-model:file-list="fileList"
      @change="handleFileChange"
    />
  </n-form-item>
</Card>


    <!-- <Card size="small" title="Uploads">
      <n-form-item label="Capa do Livro" path="cover">
        <n-upload
          accept="image/*"
          list-type="image-card"
          v-model:file-list="coverList"
          :max="1"
          @change="handleCoverChange"
        />
      </n-form-item>

      <n-form-item label="Ficheiro do Livro (PDF)" path="file">
        <n-upload
          accept="application/pdf"
          :max="1"
          v-model:file-list="fileList"

          @change="handleFileChange"
        />
      </n-form-item>
    </Card> -->

    <div class="mt-4 flex justify-end">
      <n-button type="primary" size="large" @click="submitForm">
        <template #icon>
          <n-icon>
            <PlusIcon />
          </n-icon>
        </template>
        Criar Livro
      </n-button>
    </div>
  </n-form>
</template>

<style scoped>
.p-4 {
  padding: 1.5rem;
}
</style>
