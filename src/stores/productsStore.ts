import { defineStore } from 'pinia'
import type { Product } from '@/types/product'

export const useProductStore = defineStore('productStore', {
  state: () => ({
    products: [] as Product[],
    showDifferences: false,
    productsPerPage: 3,
    currentPage: 1,
    modalProductIndex: null as number | null,
    modalPosition: { top: 0, left: 0 } as { top: number, left: number }
  }),
  getters: {
    pages: (state) => Math.ceil(state.products.length / state.productsPerPage),
    visibleProducts: (state) => {
      const start = (state.currentPage - 1) * state.productsPerPage
      const end = start + state.productsPerPage
      return state.products.slice(start, end)
    },
    visibleProductsCount: (state) => {
      const start = (state.currentPage - 1) * state.productsPerPage
      const end = start + state.productsPerPage
      return state.products.slice(start, end).length
    },
    hiddenProducts: (state) => {
      const start = (state.currentPage - 1) * state.productsPerPage
      const end = start + state.productsPerPage
      return state.products.filter((_, index) => index < start || index >= end)
    }

  },
  actions: {
    setProducts(data: Product[]) {
      this.products = data
    },
    toggleDifferences() {
      this.showDifferences = !this.showDifferences
    },
    changePerPage(num: number) {
      this.productsPerPage = num
      this.currentPage = 1
    },
    updateCSSVariable() {
      document.documentElement.style.setProperty('--product-count', this.visibleProductsCount.toString())
    },
    openModal(index: number, position: { top: number, left: number }) {
      this.modalProductIndex = index
      this.modalPosition = position
    },
    closeModal() {
      this.modalProductIndex = null
      this.modalPosition = { top: 0, left: 0 }
    },
    swapProducts(i: number, j: number) {
      const tmp = this.products[i]
      this.products[i] = this.products[j]
      this.products[j] = tmp
    }
  }
})
