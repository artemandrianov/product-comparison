<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useProductStore } from '@/stores/productsStore'
import ProductCard from '@/components/ProductCard.vue'
import ProductPickerModal from '@/components/ProductPickerModal.vue'
import productsData from '@/data/products.json'
import { Product } from '@/types/product'

interface SpecRow {
  label: string
  key: keyof Product
  type: 'string' | 'number' | 'boolean'
}

const store = useProductStore()
const productsList = ref<HTMLElement | null>(null)
const products = computed(() => store.visibleProducts)

const rows: SpecRow[] = [
  { label: 'Производитель', key: 'manufacturer', type: 'string' },
  { label: 'Год релиза', key: 'releaseYear', type: 'number' },
  { label: 'Диагональ экрана (дюйм)', key: 'screenSize', type: 'number' },
  { label: 'Страна-производитель', key: 'country', type: 'string' },
  { label: 'Объем памяти', key: 'memory', type: 'string' },
  { label: 'Частота обновления экрана', key: 'refreshRate', type: 'number' },
  { label: 'NFC', key: 'nfc', type: 'boolean' },
  { label: 'Поддержка eSIM', key: 'esim', type: 'boolean' },
  { label: 'Поддержка беспроводной зарядки', key: 'wirelessCharging', type: 'boolean' },
  { label: 'Стоимость', key: 'price', type: 'number' },
]

const filteredRows = computed(() => {
  if (!store.showDifferences) return rows

  return rows.filter(row => {
    const values = products.value.map(p => p[row.key])
    return new Set(values).size > 1
  })
})

function closeModal() {
  store.closeModal()
}


onMounted(() => {
  if (!store.products.length) {
    store.setProducts(productsData)
  }
})
</script>

<template>
  <div class="products full-width">
    <article class="comparison-table">
      <div class="comparison-list-header">
        <h1 class="comparison-title">Смартфоны</h1>
        <span class="pagination-wrapper">
          <span>Отобразить товары:</span>
          <div class="pagination">
            <template v-for="(_, index) in Math.min(6, store.products.length)" :key="index">
              <a v-if="index + 1 >= 2" @click="store.changePerPage(index + 1)"
                :class="{ active: store.productsPerPage === index + 1 }" class="pagination-link">
                {{ index + 1 }}
              </a>
            </template>
          </div>
        </span>
      </div>
      <div class="comparison-table-header" :max-col-count="store.productsPerPage" :grid-gap="`var(--space-m)`">
        <span class="difference-toggle">
          <input type="checkbox" id="showDifferences" v-model="store.showDifferences" />
          <label for="showDifferences">Показать различия</label>
        </span>
        
        <span></span>
        <span ref="productsList" class="grid-auto-fit-max-column-count overflow-auto"
          :style="{ '--max-col-count': store.productsPerPage, '--grid-gap': 'var(--space-m)' }">
          <ProductCard v-for="(phone, i) in store.visibleProducts" :key="phone.name" :name="phone.name"
            :image="phone.image" :index="i + (store.currentPage - 1) * store.productsPerPage" />
          <ProductPickerModal v-if="store.modalProductIndex !== null" @close="closeModal"
            :selected-index="store.modalProductIndex" />
        </span>
      </div>
      <div v-if="store.showDifferences" class="differences-wrapper">
  <div v-for="(row, index) in filteredRows" :key="index" class="comparison-table-header">
    <span class="spec-label">{{ row.label }}</span>
    <ul
      class="spec-values grid-auto-fit-max-column-count overflow-auto"
      :style="{ '--max-col-count': store.productsPerPage, '--grid-gap': 'var(--space-m)' }"
    >
      <li v-for="product in products" :key="product.id" class="spec-value">
        <template v-if="row.type === 'boolean'">
          <img src="@/assets/svg/tick.svg" v-if="product[row.key]" />
          <img src="@/assets/svg/cross.svg" v-else />
        </template>
        <template v-else>
          {{ product[row.key] }}
        </template>
      </li>
    </ul>
  </div>
</div>

    </article>
  </div>
</template>

<style scoped>

/* Settings for grid */

.comparison-table-header {
  display: grid;
  grid-template-columns: 1fr auto;
  grid-template-rows: auto 1fr;
  gap: 0 var(--space-xs);
  grid-template-columns: 250px 1fr;
}

.comparison-table-grid {
  --grid-max-col-count: attr(max-col-count type(<number>), 3);
  --grid-min-col-size: var(--column-inlize-size, 500px);
  --grid-gap: var(--space-s, 1rem);

  /* calculations, do not touch */
  --grid-col-size-calc: calc((100% - var(--grid-gap) * var(--grid-max-col-count)) / var(--grid-max-col-count));
  --grid-col-min-size-calc: min(100%,
      max(var(--grid-min-col-size), var(--grid-col-size-calc)));

  display: grid;
  gap: var(--grid-gap);
  grid-template-columns: 250px repeat(auto-fit,
      minmax(var(--grid-col-min-size-calc), 1fr));
}

.pagination-wrapper {
  display: flex;
  gap: var(--space-m);
  flex-wrap: wrap;
  flex-flow: row;
  justify-content: end;
  grid-column: 2 / -1;
}

.overflow-auto {
  overflow-x: auto;
  overflow-y: hidden;
}

.difference-toggle {
  grid-column: 1 / 2;
  grid-row: 3 / 3;
  align-self: end;
}


/* -----  */
.products {
  padding-block: var(--space-xl);
}

.product-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: var(--space-m);
}

.products-list {
  display: flex;
  justify-content: space-between;
  gap: var(--space-m);
  align-items: end;
}

.pagination-link {
  cursor: pointer;
  color: var(--clr-accent-blue);
}

.pagination-link.active {
  font-weight: bold;
  text-decoration: underline;
}

.comparison-table {
  display: flex;
  flex-direction: column;
  gap: var(--space-m);
}

.comparison-title {
  color: var(--clr-main-text);
  font-size: var(--font-size-3);
  font-weight: 700;
}

.comparison-list-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.pagination {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-xs);
  color: var(--clr-accent-blue);
}

label {
  color: var(--clr-accent-blue);
}


.specs-grid {
  inline-size: 100%;
  background-color: #f5f7fa;
  font-family: 'Roboto', sans-serif;
  font-size: 14px;
  color: #1e1e1e;
}

.specs-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 0;
}

.spec-row {
  display: grid;
  grid-template-columns: 200px 1fr;
  border-bottom: 1px solid #e0e0e0;
}

.spec-label {
  padding: 16px 12px;
  font-weight: 500;
  text-transform: uppercase;
  color: #A4A9B9;
}

.spec-values {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-auto-flow: column;
  grid-template-columns: repeat(var(--max-col-count, 1), 140px);
  gap: var(--grid-gap);
  min-width: fit-content;
}

.grid-auto-fit-max-column-count {
  display: grid;
  grid-auto-flow: column;
  grid-template-columns: repeat(var(--max-col-count, 1), 140px);
  gap: var(--grid-gap);
  min-width: fit-content;
}

.spec-value {
  padding: var(--space-xs-s) var(--space-2xs-xs);
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 140px;
}

.differences-wrapper {
  background-color: #F4F9FC;
}

.differences-wrapper > .comparison-table-header {
  border-bottom: 1px solid #e0e0e0;
}
</style>