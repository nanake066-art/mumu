<template>
  <div v-if="product" class="card" style="display: flex; gap: 40px; align-items: flex-start; flex-wrap: wrap;">
    <!-- Блок с фото -->
    <div style="width: 300px; height: 300px; background: #f0f0f0; border-radius: 16px; overflow: hidden;">
      <img v-if="product.image" :src="product.image" :alt="product.name" style="width: 100%; height: 100%; object-fit: contain;" />
      <div v-else style="display: flex; align-items: center; justify-content: center; height: 100%; color: #aaa;">Нет фото</div>
    </div>
    
    <div style="flex: 1; min-width: 300px;">
      <h1 style="color: var(--primary-hover); margin-bottom: 10px;">{{ product.name }}</h1>
      <p style="color: var(--text-light); margin-bottom: 20px;">Категория: {{ product.category }}</p>
      <p style="font-size: 16px; line-height: 1.6; margin-bottom: 30px;">{{ product.description }}</p>
      <p style="font-size: 28px; font-weight: bold; margin-bottom: 20px;">{{ product.price }} ₽</p>
      <button @click="store.addToCart(product)" style="font-size: 18px; padding: 15px 30px;">
        Добавить в корзину
      </button>
    </div>
  </div>
  <div v-else class="card">Товар не найден...</div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useStore } from '../store'

const route = useRoute()
const store = useStore()

const product = computed(() => {
  return store.products.find(p => p.id === Number(route.params.id))
})
</script>