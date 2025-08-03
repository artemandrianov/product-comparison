<script setup lang="ts">
import { useProductStore } from '@/stores/productsStore';

const props = defineProps<{
  name: string
  image: string
  index: number
}>()

const store = useProductStore()

function openModal(event: MouseEvent) {
  const rect = (event.currentTarget as HTMLElement).getBoundingClientRect()
  store.openModal(props.index, {
    top: rect.top + window.scrollY - 80,
    left: rect.left + window.scrollX - 190
  })
}
</script>

<template>
  <article class="product">
    <figure>
      <img 
        :src="`/src/assets/img/${props.image}`" 
        :alt="props.name" 
        class="product-image" 
      />
      <figcaption><h3 class="product-name">{{ props.name }}</h3></figcaption>
    </figure>
    <figure>
      <img 
        src="@/assets/svg/chevron_small.svg" 
        class="chevron-icon" 
        alt=""
        aria-hidden="true"
        @click="openModal"
      />
    </figure>
  </article>
</template>



<style scoped>
.product {
  position: relative;
  display: flex;
  align-items: center;
}

figure {
  display: flex;
  flex-direction: column;
  max-width: min-content;
  margin-inline: auto;
  gap: var(--space-2xs-xs);
  text-align: center;
}

.product-image {
  width: 90px;
  height: 120px;
  object-fit: contain;
}

figcaption {
  font-size: var(--font-size--1);
  color: var(--clr-nav-text);
  line-height: 1.2;
}

.product-name {
  margin: 0;
  font-size: var(--font-size--1);
  color: var(--clr-nav-text);
  line-height: 1.2;
}

.chevron-icon {
  width: 30px;
  height: 27px;
}
</style>