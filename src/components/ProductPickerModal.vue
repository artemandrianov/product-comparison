<script setup lang="ts">
import { useProductStore } from '@/stores/productsStore'

const props = defineProps<{
  selectedIndex: number
}>()

const emit = defineEmits(['close'])

const store = useProductStore()

function swapWith(hiddenProductName: string) {
  const hiddenIndex = store.products.findIndex(p => p.name === hiddenProductName)
  if (hiddenIndex === -1) return

  store.swapProducts(props.selectedIndex, hiddenIndex)
  emit('close')
}
</script>

<template>
  <div class="modal-overlay" @click.self="emit('close')">
    <div
      class="modal"
      :style="{
        top: store.modalPosition.top + 'px',
        left: store.modalPosition.left + 'px'
      }"
      @click.self="emit('close')"
    >
      <div class="modal-content custom-scrollbar">
        <input class="modal-search" placeholder="Поиск" />
        <ul>
          <li
            v-for="(product) in store.hiddenProducts"
            :key="product.name"
            class="product-item"
            @click="swapWith(product.name)"
          >
            <img
              src="../assets/svg/arrows.svg"
              class="icon"
            />
            <img
              :src="`/src/assets/img/${product.image}`"
              class="product-image"
            />
            <span class="product-name">{{ product.name }}</span>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 999;
}
.modal {
  position: absolute;
  display: flex;
  background: white;
  border-radius: var(--space-2xs);
  overflow-y: auto;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border: 1px solid #E3E3E3;
}

.modal-content {
  padding: var(--space-xs-s);
  border-radius: var(--space-3xs-2xs);
  inline-size: fit-content;
  block-size: fit-content;
  opacity: 1;
  border: 1px solid #E3E3E3;
  overflow-y: scroll;
  display: flex;
  flex-direction: column;
  gap: var(--space-3xs);
}

.modal-search {
  inline-size: 100%;
  border: 1px solid #C1C1C1;
  font-size: var(--font-size--1);
  padding: var(--space-2xs-xs) var(--space-3xs-2xs);
  border-radius: var(--space-3xs-2xs);
  outline: none;
  max-height: var(--space-m-l);
}

.product-item {
  display: flex;
  align-items: center;
  gap: var(--space-2xs);
  margin-bottom: var(--space-xs);
}

ul {
  list-style: none;
  padding: var(--space-xs-s) 0px;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-s-m);
  max-height: calc((40px + 12px) * 3);
}

.icon {
  width: var(--space-s);
  height: var(--space-s);
  flex-shrink: 0;
}

.product-image {
  width: 40px;
  height: 40px;
  object-fit: contain;
  border-radius: 4px;
  flex-shrink: 0;
}

.product-name {
  font-size: var(--font-size--1);
  color: #333;
}

/* Custom Scrollbar  */

.custom-scrollbar {
  scrollbar-width: thin; /* Firefox */
  scrollbar-color: #E3E3E3 transparent; /* Firefox */
}

/* WebKit (Chrome, Safari, Edge) */
.custom-scrollbar::-webkit-scrollbar {
  width: 5.13px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background-color: #E3E3E3;
  border-radius: var(--space-2xs);
  opacity: 1;
}


</style>
